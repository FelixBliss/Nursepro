import React, { useEffect, useMemo, useRef, useState } from 'react';
import './procedures-screen.css';
import SplashScreen from './SplashScreen.jsx';
import { App as NativeApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { openExternalLink } from './platform/open-external-link.js';
import { getVideoEmbedUrl } from './platform/video-links.js';
import VideoScreen from './VideoScreen.jsx';
import { Activity, ArrowLeft, ArrowRight, Bandage, BookOpen, Bookmark, Check, ChevronDown, ChevronRight, CircleHelp, Clock3, FileText, MessageCircle, HeartPulse, Info, Menu, Play, Search, Send, Settings, ShieldCheck, Sparkles, Syringe, Video, X, LockKeyhole, ExternalLink, RotateCcw, CheckCircle2, Bell, SlidersHorizontal } from 'lucide-react';
import { filterProcedures } from './catalogue';
import { getLearningAnswer } from './offline-assistant.js';
import { videoResourceCandidates } from './content/video-resources.js';
import { learningProcedures, learningQuestions } from './content/learning-content.js';
import { getQuizTrackStats, normalizeQuizProgress, recordQuizLevelResult, resetQuizTrack } from './quiz-progress.js';
import { normalizePreferences, normalizeSavedProcedures } from './learner-storage.js';
import { flattenContentItems, formatContentItem, splitProcedureSteps } from './procedure-presentation.js';

const navItems = [
  { id: 'video', label: 'Video', icon: Video },
  { id: 'read', label: 'Procedures', icon: BookOpen },
  { id: 'quiz', label: 'Quiz', icon: CircleHelp },
  { id: 'more', label: 'More', icon: Menu }
];
const defaults = { largeText: false, reduceMotion: false, highContrast: false };
const readStorage = (key, fallback) => {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; } catch { return fallback; }
};
const writeStorage = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Storage may be unavailable in private or restricted contexts. */ } };
const approvedProcedures = learningProcedures;
const approvedQuestions = learningQuestions;
const embeddableVideos = videoResourceCandidates.map(video => ({ ...video, category: video.track }));
const readCatalogue = learningProcedures;

function Brand() {
  return <div className="brand"><div className="brand-mark"><Activity size={19}/></div><span>Nurse<span className="brand-accent">pro</span></span></div>;
}
function TrackSwitch({ value, onChange, className = '' }) {
  return <div className={'track-switch ' + className} role="tablist" aria-label="Learning level">{['Basic', 'Advanced'].map(track => <button key={track} role="tab" aria-selected={value === track} className={value === track ? 'active' : ''} onClick={() => onChange(track)}>{track}</button>)}</div>;
}
function StatusPill({ children = 'Learning guide' }) { return <span className="status-pill"><span/>{children}</span>; }

function ProcedureCard({ item, onOpen, saved, onSave }) {
  return <article className="procedure-card">
    <button className="card-main" onClick={() => onOpen(item)}><div className="card-copy"><h3>{item.title}</h3><div className="card-meta"><span>{item.category}</span><span>{item.level}</span></div></div><ChevronRight className="card-chevron" size={19}/></button>
    <button className={saved ? 'save-btn saved' : 'save-btn'} aria-label={saved ? 'Remove bookmark' : 'Bookmark procedure'} onClick={() => onSave(item.id)}><Bookmark size={17} fill={saved ? 'currentColor' : 'none'}/></button>
  </article>;
}

function DetailView({ item, onBack, saved, onSave, approvedProceduresForLocation }) {
  const approved = approvedProceduresForLocation.find(procedure => procedure.id === item.id);
  const content = approved?.content;
  const sections = content ? [
    ['Purpose and indications', [content.purpose, content.indications]],
    ['Equipment required', content.equipment],
    ['Step-by-step procedure', content.steps],
    ['Safety precautions', content.safetyPrecautions]
  ] : [];
  return <div className="detail-view">
    <button className="back-link" onClick={onBack}><ArrowLeft size={16}/> Learning</button>
    <div className="detail-hero"><span className="eyebrow">{item.category} · {item.level}</span><h1>{item.title}</h1><button className={saved ? 'save-detail saved' : 'save-detail'} onClick={() => onSave(item.id)}><Bookmark size={15} fill={saved ? 'currentColor' : 'none'}/>{saved ? 'Saved' : 'Save'}</button></div>
    {approved?.contentReady ? sections.map(([heading, values]) => {
      const isSteps = heading === 'Step-by-step procedure';
      const items = isSteps ? splitProcedureSteps(values) : flattenContentItems(values);
      const List = isSteps ? 'ol' : 'ul';
      return isSteps
        ? <section className="detail-content-section detail-steps-section" key={heading}>
            <div className="detail-section-heading"><h2>{heading}</h2><span className="category-group-count">{items.length}</span></div>
            <div className="detail-accordion-body"><List>{items.map((value, index) => <li key={index}>{formatContentItem(value)}</li>)}</List></div>
          </section>
        : <details className="detail-accordion detail-content-section" key={heading}>
            <summary><h2>{heading}</h2><span className="category-group-count">{items.length}</span><ChevronDown className="category-group-chevron" size={18}/></summary>
            <div className="detail-accordion-body"><List>{items.map((value, index) => <li key={index}>{formatContentItem(value)}</li>)}</List></div>
          </details>;
    }) : <section className="content-panel"><h2>Procedure guide unavailable</h2></section>}
  </div>;
}

function VideoSearchScreen({ videos, onSelect, onBack }) {
  const [query, setQuery] = useState('');
  const normalized = query.trim().toLowerCase();
  const suggestions = normalized ? videos.filter(video => {
    const haystack = [video.title, video.publisher, video.track, video.category, video.procedure?.title].filter(Boolean).join(' ').toLowerCase();
    return haystack.includes(normalized);
  }).slice(0, 10) : [];
  return <section className="video-search-page">
    <div className="video-search-heading"><button onClick={onBack} aria-label="Back to videos"><ArrowLeft size={20}/></button><h1>Search videos</h1></div>
    <label className="video-search-input"><Search size={19}/><input autoFocus value={query} onChange={event => setQuery(event.target.value)} placeholder="Search nursing videos..." aria-label="Search nursing videos"/>{query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={17}/></button>}</label>
    {normalized && <div className="video-search-results" role="listbox" aria-label="Matching videos">
      {suggestions.map(video => <button key={video.id} role="option" aria-selected="false" onClick={() => onSelect(video)}><span className="video-search-result-icon"><Play size={16}/></span><span><strong>{video.procedure?.title || video.title}</strong><small>{video.track} · {video.title}</small></span><ChevronRight size={17}/></button>)}
      {!suggestions.length && <p className="video-search-empty">No matching videos found.</p>}
    </div>}
  </section>;
}
function ReadScreen({ level, setLevel, onOpenProcedure, onOpenVideo, saved, onSave, videoProgress, onOpenAsk, onOpenAbout }) {
  const [query, setQuery] = useState('');
  const [track, setTrack] = useState('All');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const progressFor = item => { const video = (item.videoResources || []).find(candidate => getVideoEmbedUrl(candidate)); if (!video) return { video: null, percent: 0 }; const state = videoProgress?.[video.id] || {}; return { video, percent: state.completed ? 100 : Math.max(0, Math.min(99, Math.round((state.positions || 0) / Math.max(state.duration || video.durationSeconds || 600, 1) * 100))) }; };
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return readCatalogue.filter(item => {
      const matchesTrack = track === 'All' || item.level === track;
      const matchesQuery = !normalized || [item.title, item.category, item.level, item.id].join(' ').toLowerCase().includes(normalized);
      const matchesSaved = !showSavedOnly || saved.includes(item.id);
      return matchesTrack && matchesQuery && matchesSaved;
    });
  }, [track, query, showSavedOnly, saved]);
  return <div className="procedures-screen">
    <header className="procedures-hero">
      <div className="procedures-greeting"><span>YOUR LEARNING SPACE</span><h1>Welcome to NursePro</h1></div>
      <div className="procedures-header-actions">
        <button className="procedures-header-icon" aria-label="Ask Nursepro" onClick={onOpenAsk}><MessageCircle size={19}/></button>
        <button className="procedures-avatar" aria-label="About Nursepro" onClick={onOpenAbout}>N</button>
      </div>
    </header>
    <div className="procedures-search-row">
      <label className="procedures-search"><Search size={19}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search procedures" aria-label="Search procedures"/>{query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={16}/></button>}</label>
      <button className={'procedures-filter-toggle ' + (showSavedOnly ? 'active' : '')} aria-label={showSavedOnly ? 'Show all procedures' : 'Show saved procedures'} aria-pressed={showSavedOnly} onClick={() => setShowSavedOnly(value => !value)}><SlidersHorizontal size={19}/></button>
    </div>
    <section className="procedures-list-section">
      <div className="procedures-section-heading"><div><span>LEARN & PRACTISE</span><h2>Procedures</h2></div><small>{filtered.length} topics</small></div>
      <div className="procedures-filter-pills" role="tablist" aria-label="Procedure category">
        {['All', 'Basic', 'Advanced'].map(value => <button key={value} role="tab" aria-selected={track === value} className={track === value ? 'active' : ''} onClick={() => { setTrack(value); setLevel(value === 'Advanced' ? 'Advanced' : 'Basic'); }}>{value}</button>)}
      </div>
      <div className="procedures-card-list">
        {filtered.map((item, index) => <article className="procedure-list-card" key={item.id}>
          <button className="procedure-list-main" onClick={() => onOpenProcedure(item)} aria-label={'Open ' + item.title}>
            {(() => { const { video } = progressFor(item); const parsedUrl = video?.url ? new URL(video.url) : null; const id = parsedUrl?.searchParams.get('v') || parsedUrl?.pathname.split('/').filter(Boolean).pop() || ''; const src = video?.thumbnailUrl || video?.thumbnail || (id ? "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg" : ""); return <button className="procedure-video-thumb-button" disabled={!video} onClick={event => { event.stopPropagation(); if (video) onOpenVideo(video); }} aria-label={video ? "Play video for " + item.title : "No video available"}><span className="procedure-video-thumb"><Activity size={22}/></span>{src && <img src={src} alt="" loading="lazy" onError={event => { event.currentTarget.style.display = "none"; }}/>}{video && <span className="procedure-thumb-play"><Play size={14} fill="currentColor"/></span>}</button>; })()}
            <span className="procedure-list-copy">
              <strong><span className="procedure-number">{String(index + 1).padStart(2, '0')}.</span> {item.title}</strong>
              <span className="procedure-list-meta">{item.level} <i/> {item.category}</span>
              <span className="procedure-progress-track"><i className={progressFor(item).percent >= 100 ? 'ready' : '' } style={{width: progressFor(item).percent + '%'}}/></span>
              <span className="procedure-status">{progressFor(item).percent >= 100 ? 'Completed' : progressFor(item).percent > 0 ? 'In Progress' : 'Not Started'}{progressFor(item).percent > 0 ? ' · ' + progressFor(item).percent + '%' : ''}</span>
            </span>
            <span className="procedure-list-state" aria-label={item.contentReady ? 'Guide available' : 'Bookmark procedure'}>{item.contentReady ? <CheckCircle2 size={18}/> : <Bookmark size={18}/>}</span>
            <ChevronRight className="procedure-list-chevron" size={19}/>
          </button>
          <button className={'procedure-card-bookmark ' + (saved.includes(item.id) ? 'saved' : '')} aria-label={saved.includes(item.id) ? 'Remove bookmark' : 'Bookmark procedure'} onClick={() => onSave(item.id)}><Bookmark size={15} fill={saved.includes(item.id) ? 'currentColor' : 'none'}/></button>
        </article>)}
      </div>
      {!filtered.length && <div className="empty-state"><Search size={24}/><h3>No matching procedures</h3><p>Try another search or change the filters.</p><button className="text-btn" onClick={() => { setQuery(''); setTrack('All'); setShowSavedOnly(false); }}>Clear filters</button></div>}
    </section>
  </div>;
}
function QuizScreen({ level, setLevel, approvedQuestionsForLocation, approvedProceduresForLocation }) {
  const [progress, setProgress] = useState(() => normalizeQuizProgress(readStorage('nursepro:quiz-progress', {})));
  const [session, setSession] = useState(null);
  const [selected, setSelected] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const questionsForTrack = approvedQuestionsForLocation.filter(question => question.track === level);
  const completed = progress[level] || {};
  const getLevelQuestions = levelNumber => questionsForTrack.filter(question => question.level === levelNumber).slice(0, 10);
  const { completedCount, percent, unlockedLevel } = getQuizTrackStats(progress, level);
  const startLevel = levelNumber => {
    const questions = getLevelQuestions(levelNumber);
    if (levelNumber > unlockedLevel || questions.length !== 10) return;
    setSession({ level: levelNumber, questions, index: 0, score: 0, answers: [] });
    setSelected(null); setShowExplanation(false);
  };
  const answer = optionId => {
    if (!session || selected) return;
    const question = session.questions[session.index];
    const correct = optionId === question.correctOptionId;
    setSelected(optionId);
    setShowExplanation(true);
    setSession(old => ({ ...old, score: old.score + (correct ? 1 : 0), answers: [...old.answers, { questionId: question.id, optionId, correct }] }));
  };
  const next = () => {
    if (!session) return;
    if (session.index === session.questions.length - 1) {
      const result = { score: session.score, total: session.questions.length, completedAt: new Date().toISOString() };
      const updated = recordQuizLevelResult(progress, level, session.level, result);
      setProgress(updated); writeStorage('nursepro:quiz-progress', updated); setSession(null); setSelected(null); setShowExplanation(false);
    } else { setSession(old => ({ ...old, index: old.index + 1 })); setSelected(null); setShowExplanation(false); }
  };
  const resetTrack = () => { const updated = resetQuizTrack(progress, level); setProgress(updated); writeStorage('nursepro:quiz-progress', updated); };
  return <div><div className="page-top"><h1>Quiz</h1></div>
    <TrackSwitch value={level} onChange={value => { setLevel(value); setSession(null); setSelected(null); setShowExplanation(false); }}/>
    <div className="quiz-summary"><div><h2>{level}</h2><p>{percent}% complete</p></div><div className="progress-ring"><strong>{percent}%</strong></div></div>
    {session ? <section className="quiz-session"><div className="quiz-session-top"><button className="back-link" onClick={() => setSession(null)}><ArrowLeft size={15}/> Exit quiz</button><span>LEVEL {session.level} · QUESTION {session.index + 1}/10</span></div><div className="quiz-progress-track" role="progressbar" aria-label="Quiz question progress" aria-valuemin={1} aria-valuemax={10} aria-valuenow={session.index + 1}><span style={{ width: ((session.index + 1) / 10 * 100) + '%' }}/></div><h2>{session.questions[session.index].stem}</h2><div className="quiz-options">{session.questions[session.index].options.map(option => { const correct = option.id === session.questions[session.index].correctOptionId; const chosen = selected === option.id; return <button key={option.id} disabled={!!selected} className={showExplanation && correct ? 'correct' : showExplanation && chosen ? 'incorrect' : ''} onClick={() => answer(option.id)}><span>{option.id.toUpperCase()}</span>{option.text}{showExplanation && correct && <CheckCircle2 size={18}/>}</button>; })}</div>{showExplanation && <div className="quiz-explanation" role="status" aria-live="polite"><strong>{selected === session.questions[session.index].correctOptionId ? 'Correct answer' : 'Review this answer'}</strong><p>{session.questions[session.index].explanation}</p></div>}<button className="primary-btn" disabled={!selected} onClick={next}>{session.index === 9 ? 'Finish level' : 'Next question'} <ArrowRight size={16}/></button></section> : <><div className="section-heading level-heading"><div><span className="eyebrow">YOUR PROGRESS</span><h2>Choose a level</h2></div><span className="muted">{completedCount} / 10 complete</span></div><div className="level-grid">{Array.from({ length: 10 }, (_, index) => { const number = index + 1; const result = completed[number]; const unlocked = number <= unlockedLevel; const hasQuestions = getLevelQuestions(number).length === 10; return <button key={number} className={'level-card ' + (result ? 'level-complete' : unlocked && hasQuestions ? 'level-open' : 'level-locked')} disabled={!unlocked || !hasQuestions} onClick={() => startLevel(number)}><span className="level-number">{String(number).padStart(2, '0')}</span><span className="level-name">Level {number}</span><span className="level-status">{result ? result.score + '/10 correct' : !unlocked ? 'Locked' : hasQuestions ? 'Ready to begin' : 'Questions not loaded'}</span>{result ? <Check size={16}/> : unlocked && hasQuestions ? <ArrowRight size={16}/> : <LockKeyhole size={15}/>}</button>; })}</div>{completedCount > 0 && <button className="text-btn reset-progress" onClick={resetTrack}><RotateCcw size={14}/> Reset {level.toLowerCase()} progress</button>}</>}
  </div>;
}

function MoreScreen({ saved, onOpenProcedure, completedVideoItems, onOpenVideo, preferences, onPreferenceChange, theme, onThemeChange, initialSection = '' }) {
  const [expanded, setExpanded] = useState(initialSection);
  useEffect(() => { if (initialSection) setExpanded(initialSection); }, [initialSection]);
  const [aboutDetail, setAboutDetail] = useState('');
  const [reportType, setReportType] = useState('App error');
  const [reportDetails, setReportDetails] = useState('');
  const [reportEmail, setReportEmail] = useState('');
  const [reportNotice, setReportNotice] = useState('');
  const privacyText = 'The current preview stores bookmarks, accessibility preferences, quiz progress and video watch history locally on this device. It does not require an account. Support reports are prepared in your email app; nothing is sent until you choose to send the message. Clearing app data may remove locally stored progress.';
  const termsText = 'Use Nursepro for education and revision only. Follow applicable local laws, nursing-regulator requirements, institutional policies and supervision arrangements. Do not use app content as the sole basis for patient care, diagnosis, prescribing or independent performance of a procedure. Always confirm current clinical guidance, local policy, patient-specific orders, device instructions and professional scope before practice.';
  const sections = [
    { id: 'about', icon: Info, title: 'About Nursepro' },
    { id: 'settings', icon: Settings, title: 'Settings' },
    { id: 'support', icon: CircleHelp, title: 'Support & app reports' },
    { id: 'saved', icon: Bookmark, title: 'Saved procedures' },
    { id: 'history', icon: Clock3, title: 'Watch history' }
  ];
  const toggle = id => setExpanded(current => current === id ? '' : id);
  const submitReport = event => {
    event.preventDefault();
    const details = reportDetails.trim();
    if (!details) { setReportNotice('Please describe the issue or feedback before continuing.'); return; }
    const subject = encodeURIComponent(`Nursepro ${reportType}`);
    const body = encodeURIComponent(`Report type: ${reportType}\nReply email: ${reportEmail.trim() || 'Not provided'}\nApp version: 0.1.0 Preview\n\nDetails:\n${details}\n\nPlease do not include patient-identifiable or confidential clinical information.`);
    void openExternalLink(`mailto:felixbliss1@gmail.com?subject=${subject}&body=${body}`);
    setReportNotice('Your email app should open with the report prepared. Review it and press Send to submit it to Bliss Innovation.');
  };
  const savedItems = readCatalogue.filter(item => saved.includes(item.id));
  return <div><div className="page-top"><span className="eyebrow">YOUR APP</span><h1>{expanded ? (sections.find(section => section.id === expanded)?.title || "More") : "More"}</h1><p>{expanded ? "Manage this section." : "App information, preferences and support."}</p></div>
    {expanded && <button className="more-back-button" onClick={() => { setExpanded(""); setAboutDetail(""); }}><ArrowLeft size={17}/> Back to More</button>}
    {!expanded && <div className="more-list">{sections.map(section => { const Icon = section.icon; return <section className="more-row" key={section.id}><button onClick={() => toggle(section.id)} aria-expanded={expanded === section.id}><span className="more-icon"><Icon size={19}/></span><strong>{section.title}</strong>{expanded === section.id ? <ChevronDown size={17}/> : <ChevronRight size={17}/>}</button></section>; })}</div>}
    {expanded === 'about' && <section className="more-detail-panel about-panel">
      <p>Nursepro is a practical nursing-procedure learning companion designed to support structured revision and skills development. It is an educational resource, not a substitute for supervised practice, clinical judgment or institutional policy.</p>
      <div className="about-meta"><span>Developer</span><strong>Bliss Innovation</strong></div>
      <div className="about-meta"><span>App version</span><strong>0.1.0 · Preview</strong></div>
      <div className="about-legal-links">
        <button type="button" onClick={() => setAboutDetail(current => current === 'privacy' ? '' : 'privacy')} aria-expanded={aboutDetail === 'privacy'}>Privacy & data <ChevronRight size={15}/></button>
        {aboutDetail === 'privacy' && <p>{privacyText} <a href="/privacy.html">Read the full privacy policy</a>.</p>}
        <button type="button" onClick={() => setAboutDetail(current => current === 'terms' ? '' : 'terms')} aria-expanded={aboutDetail === 'terms'}>Terms of use <ChevronRight size={15}/></button>
        {aboutDetail === 'terms' && <p>{termsText} <a href="/terms.html">Read the full terms of use</a>.</p>}
      </div>
    </section>}
    {expanded === 'settings' && <div className="settings-panel"><label className="setting-row"><span><strong>Theme</strong><small>Follow device, or choose light/dark mode</small></span><select value={theme} onChange={event => onThemeChange(event.target.value)}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></label><label className="setting-row"><span><strong>Large text</strong><small>Increase reading size across the app</small></span><input type="checkbox" checked={preferences.largeText} onChange={event => onPreferenceChange('largeText', event.target.checked)}/></label><label className="setting-row"><span><strong>Reduce motion</strong><small>Limit non-essential interface movement</small></span><input type="checkbox" checked={preferences.reduceMotion} onChange={event => onPreferenceChange('reduceMotion', event.target.checked)}/></label><label className="setting-row"><span><strong>High contrast</strong><small>Strengthen text and interface contrast</small></span><input type="checkbox" checked={preferences.highContrast} onChange={event => onPreferenceChange('highContrast', event.target.checked)}/></label></div>}
    {expanded === 'support' && <section className="support-panel">
      <div className="section-heading"><div><span className="eyebrow">BLISS INNOVATION</span><h2>Support & app reports</h2></div></div>
      <p>Report an app error, suggest an improvement or ask for help. Your email app will open with the report prepared; it is only sent when you press Send.</p>
      <form className="support-form" onSubmit={submitReport}>
        <label>What would you like to report?<select value={reportType} onChange={event => setReportType(event.target.value)}><option>App error</option><option>Content correction</option><option>Suggestion</option><option>General support</option></select></label>
        <label>Your email (optional)<input type="email" value={reportEmail} onChange={event => setReportEmail(event.target.value)} placeholder="Where we can reply"/></label>
        <label>Describe the issue or feedback<textarea value={reportDetails} onChange={event => { setReportDetails(event.target.value); setReportNotice(''); }} rows={4} required placeholder="Tell us what happened, what you expected, and the steps to reproduce it..."/></label>
        <p className="support-privacy">Do not include patient names, hospital numbers, photographs or other confidential clinical information.</p>
        <button className="primary-btn" type="submit"><Send size={15}/> Prepare email report</button>
        {reportNotice && <p className="support-notice" role="status">{reportNotice}</p>}
      </form>
      <p className="support-email">Email: <a href="mailto:felixbliss1@gmail.com">felixbliss1@gmail.com</a></p>
    </section>}
    {expanded === 'saved' && <section className="saved-library"><div className="section-heading"><div><span className="eyebrow">YOUR LIBRARY</span><h2>Saved procedures</h2></div><span className="muted">{saved.length} saved</span></div>{savedItems.length ? savedItems.map(item => <button key={item.id} onClick={() => onOpenProcedure(item)}>{item.title}<ChevronRight size={15}/></button>) : <p>Use the bookmark icon in Learning to keep procedures here for quick access.</p>}</section>}
    {expanded === 'history' && <section className="saved-library video-history"><div className="section-heading"><div><span className="eyebrow">YOUR LEARNING</span><h2>Completed videos</h2></div><span className="muted">{completedVideoItems.length} watched</span></div>{completedVideoItems.length ? completedVideoItems.map(video => <button key={video.id} onClick={() => onOpenVideo(video)}><span>{video.procedure?.title || video.title}<small>{video.track} · Completed</small></span><ChevronRight size={15}/></button>) : <p>Videos you watch to the end will appear here. You can replay them from History at any time.</p>}</section>}
    <div className="footer-brand"><Brand/><small>Bliss Innovation</small></div>
  </div>;
}

function Assistant({ onClose, onOpenProcedure, approvedProceduresForLocation }) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState(null);
  const submitQuestion = event => {
    event.preventDefault();
    const query = question.trim();
    if (!query) return;
    setAnswer(getLearningAnswer(approvedProceduresForLocation, query));
    setQuestion('');
  };
  return <div className="assistant-backdrop" onClick={onClose}><section className="assistant-panel" onClick={event => event.stopPropagation()}><div className="assistant-head"><div className="assistant-avatar"><MessageCircle size={18}/></div><div><strong>Ask Nursepro</strong><span>Search the learning guides</span></div><button onClick={onClose} aria-label="Close assistant"><X size={19}/></button></div><div className="assistant-body"><div className="assistant-welcome"><MessageCircle size={21}/><h3>Ask about a nursing topic</h3><p>I search Nursepro’s procedure topics and full guide content, then show the relevant sections.</p></div>{answer && <><div className="grounding-note"><Info size={17}/><span>{answer.message}</span></div>{answer.found && answer.results.map(result => <article className="assistant-result-card" key={result.procedure.id}><button className="assistant-result" onClick={() => { onOpenProcedure(result.procedure); onClose(); }}><span><strong>{result.procedure.title}</strong><small>{result.procedure.category} · {result.procedure.level}</small></span><ArrowRight size={16}/></button>{result.sections.map(section => <div className="assistant-extract" key={section.title}><strong>{section.title}</strong><p>{section.text}</p></div>)}</article>)}</>}<div className="grounding-note"><ShieldCheck size={17}/><span>Educational support only. Follow current local policy, professional scope and patient-specific orders. This assistant does not provide patient-specific diagnosis or treatment decisions.</span></div></div><form className="assistant-input" onSubmit={submitQuestion}><input value={question} onChange={event => setQuestion(event.target.value)} placeholder="Ask about equipment, steps or safety..." aria-label="Ask Nursepro assistant"/><button disabled={!question.trim()} aria-label="Search Nursepro content"><Send size={17}/></button></form></section></div>;
}

export default function App() {
  const [tab, setTab] = useState('video');
  const [level, setLevel] = useState('Basic');
  const approvedProceduresForLocation = approvedProcedures;
  const approvedQuestionsForLocation = approvedQuestions;
  const embeddableVideosForLocation = embeddableVideos;
  const [detail, setDetail] = useState(null);
  const [saved, setSaved] = useState(() => normalizeSavedProcedures(readStorage('nursepro:saved', []), new Set(readCatalogue.map(item => item.id))));
  const [preferences, setPreferences] = useState(() => normalizePreferences(readStorage('nursepro:preferences', {}), defaults));
  const [theme, setTheme] = useState(() => {
    const stored = readStorage('nursepro:theme', 'system');
    return ['system', 'light', 'dark'].includes(stored) ? stored : 'system';
  });
  const [splash, setSplash] = useState(true);
  const [assistant, setAssistant] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [videoSearch, setVideoSearch] = useState(false);
  const [videoRequestId, setVideoRequestId] = useState(null);
  const [videoProgress, setVideoProgress] = useState(() => {
    const stored = readStorage('nursepro:video-progress', {});
    return { completed: stored?.completed && typeof stored.completed === 'object' ? stored.completed : {}, positions: stored?.positions && typeof stored.positions === 'object' ? stored.positions : {}, durations: stored?.durations && typeof stored.durations === 'object' ? stored.durations : {} };
  });
  const completedVideoItems = useMemo(() => embeddableVideosForLocation.filter(video => videoProgress.completed[video.id]).map(video => ({
    ...video,
    procedure: approvedProceduresForLocation.find(item => item.id === video.procedureId) || null
  })).sort((a, b) => String(videoProgress.completed[b.id]).localeCompare(String(videoProgress.completed[a.id]))), [videoProgress.completed]);
  const completeVideo = id => setVideoProgress(old => {
    const positions = { ...old.positions };
    delete positions[id];
    const durations = { ...(old.durations || {}) }; delete durations[id];
    return { durations, completed: { ...old.completed, [id]: new Date().toISOString() }, positions };
  });
  const saveVideoPosition = (id, seconds, duration) => setVideoProgress(old => {
    if (old.completed[id] || !Number.isFinite(seconds) || seconds < 1) return old;
    return { ...old, positions: { ...old.positions, [id]: seconds }, durations: { ...(old.durations || {}), ...(Number.isFinite(duration) && duration > 0 ? { [id]: duration } : {}) } };
  });
  const openVideo = video => {
    if (!video) return;
    setLevel(video.track || 'Basic');
    setVideoRequestId(video.id);
    setVideoSearch(false);
    setDetail(null);
    setTab('video');
  };
  useEffect(() => writeStorage('nursepro:video-progress', videoProgress), [videoProgress]);
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return undefined;
    let active = true;
    let subscription;
    NativeApp.addListener('backButton', ({ canGoBack }) => {
      if (assistant) setAssistant(false);
      else if (detail) setDetail(null);
      else if (videoSearch) setVideoSearch(false);
      else if (tab !== 'video') setTab('video');
      else if (canGoBack) window.history.back();
      else void NativeApp.exitApp();
    }).then(handle => {
      if (active) subscription = handle;
      else handle.remove();
    }).catch(() => { /* Native back handling remains platform-default if the listener cannot attach. */ });
    return () => {
      active = false;
      subscription?.remove();
    };
  }, [assistant, detail, videoSearch, tab]);

  useEffect(() => writeStorage('nursepro:saved', saved), [saved]);
  useEffect(() => writeStorage('nursepro:preferences', preferences), [preferences]);
  useEffect(() => writeStorage('nursepro:theme', theme), [theme]);
  const updatePreference = (key, value) => setPreferences(old => ({ ...old, [key]: value }));
  const toggleSave = id => setSaved(old => old.includes(id) ? old.filter(value => value !== id) : [...old, id]);
  const openProcedure = item => { if (item) setDetail(item); };
  const openExternal = url => { void openExternalLink(url); };
  const changeTab = nextTab => {
    setTab(nextTab);
    setDetail(null);
    window.scrollTo({ top: 0, behavior: preferences.reduceMotion ? 'auto' : 'smooth' });
  };
  if (splash) return <SplashScreen onFinish={() => setSplash(false)} durationMs={4000}/>;
  return <div className={'app-shell theme-' + theme + ' ' + (preferences.largeText ? 'large-text ' : '') + (preferences.highContrast ? 'high-contrast ' : '') + (preferences.reduceMotion ? 'reduce-motion' : '')}>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <main className="main-layout">
      <main className="content-area" id="main-content" tabIndex={-1}>
        {videoSearch ? <VideoSearchScreen videos={embeddableVideosForLocation.filter(video => getVideoEmbedUrl(video)).map(video => ({ ...video, procedure: approvedProceduresForLocation.find(item => item.id === (video.procedureIds?.[0] || video.procedureId)) || null }))} onSelect={openVideo} onBack={() => setVideoSearch(false)}/> :
          detail ? <DetailView item={detail} onBack={() => setDetail(null)} saved={saved.includes(detail.id)} onSave={toggleSave} approvedProceduresForLocation={approvedProceduresForLocation}/> :
          tab === 'video' ? <VideoScreen level={level} setLevel={setLevel} onOpenProcedure={openProcedure} onOpenExternal={openExternal} onSearch={() => setVideoSearch(true)} embeddableVideosForLocation={embeddableVideosForLocation} approvedProceduresForLocation={approvedProceduresForLocation} completedVideos={videoProgress.completed} onVideoComplete={completeVideo} onVideoProgress={saveVideoPosition} videoRequestId={videoRequestId} onVideoRequestConsumed={() => setVideoRequestId(null)} resumePositions={videoProgress.positions}/> :
          tab === 'read' ? <ReadScreen level={level} setLevel={setLevel} onOpenProcedure={openProcedure} onOpenVideo={openVideo} saved={saved} onSave={toggleSave} videoProgress={Object.fromEntries(embeddableVideosForLocation.map(video => [video.id, { positions: videoProgress.positions[video.id], duration: videoProgress.durations?.[video.id], completed: videoProgress.completed[video.id] }]))} onOpenAsk={() => setAssistant(true)} onOpenAbout={() => { setAboutOpen(true); changeTab('more'); }}/>
          : tab === 'quiz' ? <QuizScreen level={level} setLevel={setLevel} approvedQuestionsForLocation={approvedQuestionsForLocation} approvedProceduresForLocation={approvedProceduresForLocation}/> :
          <MoreScreen saved={saved} onOpenProcedure={openProcedure} completedVideoItems={completedVideoItems} onOpenVideo={openVideo} preferences={preferences} onPreferenceChange={updatePreference} theme={theme} onThemeChange={setTheme} initialSection={aboutOpen ? 'about' : ''}/>}
      </main>
    </main>
    <nav className="mobile-nav" aria-label="Main navigation">{navItems.map(item => { const Icon = item.icon; return <button key={item.id} className={tab === item.id && !videoSearch ? 'active' : ''} aria-current={tab === item.id && !videoSearch ? 'page' : undefined} onClick={() => { setVideoSearch(false); setAboutOpen(false); changeTab(item.id); }}><Icon size={20}/><span>{item.label}</span></button>; })}</nav>
    {assistant && <Assistant onClose={() => setAssistant(false)} onOpenProcedure={openProcedure} approvedProceduresForLocation={approvedProceduresForLocation}/>}
  </div>;
}
