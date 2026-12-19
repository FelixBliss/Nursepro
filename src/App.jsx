import React, { useEffect, useMemo, useState } from 'react';
import { Activity, ArrowLeft, ArrowRight, Bandage, BookOpen, Bookmark, Check, ChevronDown, ChevronRight, CircleHelp, Clock3, FileText, HeartPulse, Info, Menu, Play, Search, Send, Settings, ShieldCheck, Sparkles, Syringe, Video, X, LockKeyhole, ExternalLink, RotateCcw, CheckCircle2 } from 'lucide-react';
import { filterProcedures } from './catalogue';
import { getLearningAnswer } from './offline-assistant.js';
import { videoResourceCandidates } from './content/video-resources.js';
import { learningProcedures, learningQuestions } from './content/learning-content.js';
import { getQuizTrackStats, normalizeQuizProgress, recordQuizLevelResult, resetQuizTrack } from './quiz-progress.js';
import { normalizePreferences, normalizeSavedProcedures } from './learner-storage.js';
import { flattenContentItems, formatContentItem } from './procedure-presentation.js';

const navItems = [
  { id: 'video', label: 'Video', icon: Video },
  { id: 'read', label: 'Learning', icon: BookOpen },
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
const approvedVideos = [];
const readCatalogue = learningProcedures;

function Brand() {
  return <div className="brand"><div className="brand-mark"><Activity size={19}/></div><span>Nurse<span className="brand-accent">pro</span></span></div>;
}
function TrackSwitch({ value, onChange, className = '' }) {
  return <div className={'track-switch ' + className} role="tablist" aria-label="Learning level">{['Basic', 'Advanced'].map(track => <button key={track} role="tab" aria-selected={value === track} className={value === track ? 'active' : ''} onClick={() => onChange(track)}>{track}</button>)}</div>;
}
function StatusPill({ children = 'Learning guide' }) { return <span className="status-pill"><span/>{children}</span>; }

function ProcedureCard({ item, onOpen, saved, onSave }) {
  const Icon = item.icon === 'syringe' ? Syringe : item.icon === 'heart' ? HeartPulse : item.icon === 'activity' ? Activity : item.icon === 'bandage' ? Bandage : FileText;
  return <article className="procedure-card">
    <button className="card-main" onClick={() => onOpen(item)}><div className="procedure-icon"><Icon size={20}/></div><div className="card-copy"><span className="eyebrow">{item.category}</span><h3>{item.title}</h3><p>{item.summary}</p><div className="card-meta"><span><Clock3 size={13}/>{item.duration}</span><span>{item.level}</span></div></div><ChevronRight className="card-chevron" size={19}/></button>
    <button className={saved ? 'save-btn saved' : 'save-btn'} aria-label={saved ? 'Remove bookmark' : 'Bookmark procedure'} onClick={() => onSave(item.id)}><Bookmark size={17} fill={saved ? 'currentColor' : 'none'}/></button>
  </article>;
}

function DetailView({ item, onBack, onVideo, saved, onSave, approvedProceduresForLocation, approvedVideosForLocation }) {
  const approved = approvedProceduresForLocation.find(procedure => procedure.id === item.id);
  const relatedVideo = item.videoResources?.[0] || approvedVideosForLocation.find(video => video.procedureId === item.id);
  const content = approved?.content;
  const sections = content ? [
    ['Purpose and indications', [content.purpose, content.indications]],
    ['Equipment required', content.equipment],
    ['Step-by-step procedure', content.steps],
    ['Safety precautions', content.safetyPrecautions]
  ] : [];
  return <div className="detail-view">
    <button className="back-link" onClick={onBack}><ArrowLeft size={16}/> Back to library</button>
    <div className="detail-hero"><div className="detail-icon"><BookOpen size={25}/></div><span className="eyebrow">{item.category} · {item.level}</span><h1>{item.title}</h1><p>{item.summary}</p><StatusPill>{approved?.contentReady ? 'Guide available' : 'Guide being populated'}</StatusPill><button className={saved ? 'save-detail saved' : 'save-detail'} onClick={() => onSave(item.id)}><Bookmark size={15} fill={saved ? 'currentColor' : 'none'}/>{saved ? 'Saved' : 'Save procedure'}</button></div>
    {approved?.contentReady ? <>
      {sections.map(([heading, values]) => {
        const items = flattenContentItems(values);
        const List = heading === 'Step-by-step procedure' ? 'ol' : 'ul';
        return <section className="content-panel detail-content-section" key={heading}>
          <h2>{heading}</h2>
          <List>{items.map((value, index) => <li key={index}>{formatContentItem(value)}</li>)}</List>
        </section>;
      })}
      <section className="content-panel detail-content-section practical-video-section">
        <h2>Practical video</h2>
        {relatedVideo ? <>
          <h3>{relatedVideo.title}</h3>
          <p>{relatedVideo.note || relatedVideo.description}</p>
          <a href={relatedVideo.url} target="_blank" rel="noreferrer">Open external practical video <ExternalLink size={13}/></a>
        </> : <p>No linked practical video resource is recorded for this procedure yet.</p>}
      </section>
    </> : <section className="content-panel">
      <div className="review-notice"><Info size={19}/><div><strong>Detailed procedure guide not yet populated</strong><p>This procedure is listed in the catalogue. Its purpose, equipment, step-by-step instructions and safety precautions are still being added.</p></div></div>
      {approved?.learningOutcomes?.length > 0 && <><h2>Learning outcomes</h2><ul>{approved.learningOutcomes.map((outcome, index) => <li key={index}>{outcome}</li>)}</ul></>}
    </section>}
  </div>;
}

function VideoScreen({ level, setLevel, onOpenProcedure, approvedVideosForLocation, approvedProceduresForLocation }) {
  const items = approvedVideosForLocation.filter(video => video.track === level);
  const resourceCandidates = videoResourceCandidates
    .filter(resource => resource.track === level)
    .flatMap(resource => (resource.procedureIds || [resource.procedureId]).map(procedureId => ({ ...resource, procedureId })));
  const [videoQuery, setVideoQuery] = useState('');
  const matchingCandidates = resourceCandidates.filter(resource => {
    const procedure = approvedProceduresForLocation.find(item => item.id === resource.procedureId);
    const searchableText = [resource.title, resource.publisher, resource.population, resource.note, procedure?.title, procedure?.category]
      .filter(Boolean).join(' ').toLowerCase();
    return searchableText.includes(videoQuery.trim().toLowerCase());
  });
  const [active, setActive] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [slideDirection, setSlideDirection] = useState('up');
  useEffect(() => setActive(0), [level, videoQuery]);
  const move = direction => {
    const total = items.length || matchingCandidates.length;
    if (!total) return;
    setSlideDirection(direction > 0 ? 'up' : 'down');
    setActive(current => Math.max(0, Math.min(total - 1, current + direction)));
  };
  const onTouchEnd = event => {
    if (touchStart === null) return;
    const delta = touchStart - event.changedTouches[0].clientY;
    if (Math.abs(delta) > 45) move(delta > 0 ? 1 : -1);
    setTouchStart(null);
  };
  const currentCandidate = matchingCandidates[active];
  const candidateProcedure = currentCandidate && approvedProceduresForLocation.find(item => item.id === currentCandidate.procedureId);
  const currentVideo = items[active];
  const videoProcedure = currentVideo && approvedProceduresForLocation.find(item => item.id === currentVideo.procedureId);
  const total = items.length || matchingCandidates.length;
  return <div className="video-screen">
    <div className="page-top video-top"><div><span className="eyebrow">WATCH & LEARN</span><h1>Procedure videos</h1><p>Swipe up for the next resource or down to go back.</p></div><div className="video-top-icon"><Video size={21}/></div></div>
    <TrackSwitch value={level} onChange={value => { setLevel(value); setVideoQuery(''); setActive(0); }} className="video-track-switch"/>
    <div className="search-field video-search-field"><Search size={18}/><input value={videoQuery} onChange={event => setVideoQuery(event.target.value)} placeholder="Search by procedure, video or publisher..." aria-label="Search practical videos"/>{videoQuery && <button onClick={() => setVideoQuery('')} aria-label="Clear video search"><X size={16}/></button>}</div>
    {items.length > 0 ? <section className="swipe-video-stage" aria-label={level + ' video player'} tabIndex={0}
      onTouchStart={event => setTouchStart(event.touches[0].clientY)} onTouchEnd={onTouchEnd}
      onKeyDown={event => { if (event.key === 'ArrowUp') { event.preventDefault(); move(1); } if (event.key === 'ArrowDown') { event.preventDefault(); move(-1); } }}>
      <article className={'video-feed-card swipe-video-card slide-' + slideDirection} key={currentVideo.id}>
        <div className="video-player-wrap"><iframe src={currentVideo.embedUrl} title={currentVideo.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/><span className="video-index">{String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span></div>
        <div className="video-feed-meta"><span className="category-chip">{currentVideo.category || videoProcedure?.category}</span><h2>{currentVideo.title}</h2><p>{currentVideo.description}</p>{videoProcedure && <button className="text-btn" onClick={() => onOpenProcedure(videoProcedure)}>Read related procedure <ArrowRight size={15}/></button>}</div>
      </article>
    </section> : currentCandidate ? <section className="swipe-video-stage candidate-swipe-stage" aria-label={level + ' practical video resources'} tabIndex={0}
      onTouchStart={event => setTouchStart(event.touches[0].clientY)} onTouchEnd={onTouchEnd}
      onKeyDown={event => { if (event.key === 'ArrowUp') { event.preventDefault(); move(1); } if (event.key === 'ArrowDown') { event.preventDefault(); move(-1); } }}>
      <article className={'candidate-video-card swipe-candidate-card slide-' + slideDirection} key={currentCandidate.id + currentCandidate.procedureId}>
        <div className="candidate-video-icon"><Video size={22}/></div>
        <div className="candidate-video-copy"><span className="eyebrow">{currentCandidate.publisher} · {currentCandidate.population}</span><h2>{currentCandidate.title}</h2><p>{currentCandidate.note}</p>
          <div className="candidate-video-actions"><a href={currentCandidate.url} target="_blank" rel="noreferrer">Open original publisher video <ExternalLink size={13}/></a>{candidateProcedure && <button className="text-btn" onClick={() => onOpenProcedure(candidateProcedure)}>Open procedure guide <ArrowRight size={14}/></button>}</div>
        </div><span className="candidate-status">External resource</span>
      </article>
      <p className="candidate-intro">This is a publisher link, not an embedded or approved Nursepro demonstration. Open the original source to watch it.</p>
    </section> : <div className="video-empty"><div className="video-empty-art"><div className="video-empty-play"><Play size={30}/></div><span>YOUR PROCEDURE VIDEO FEED</span></div><div className="video-empty-copy"><span className="eyebrow">{level.toUpperCase()} VIDEO LIBRARY</span><h2>No matching resources</h2><p>Try another search term or switch learning track.</p><div className="video-empty-points"><span><ShieldCheck size={15}/> Source-linked</span><span><Play size={15}/> External video</span><span><Info size={15}/> Check local guidance</span></div></div></div>}
    {total > 0 && <div className="feed-footer"><span>RESOURCE {active + 1} OF {total}</span><div className="feed-controls"><button onClick={() => move(-1)} disabled={active === 0} aria-label="Previous video"><ArrowLeft size={16}/></button><button onClick={() => move(1)} disabled={active >= total - 1} aria-label="Next video"><ArrowRight size={16}/></button></div><span className="swipe-hint">SWIPE UP / DOWN</span></div>}
    <p className="video-governance"><Info size={15}/> External video links open the original publisher. Check the technique against current guidance, local policy and the exact device before applying it.</p>
  </div>;
}
function ReadScreen({ level, setLevel, onOpenProcedure, saved, onSave }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const catalogue = readCatalogue.filter(item => item.level === level);
  const categories = ['All', ...new Set(catalogue.map(item => item.category))];
  const filtered = useMemo(() => filterProcedures(readCatalogue, { level, category, query }), [level, category, query]);
  return <div><div className="page-top"><span className="eyebrow">PROCEDURE LIBRARY</span><h1>Learning</h1><p>Find structured learning guides for everyday nursing practice.</p></div>
    <TrackSwitch value={level} onChange={value => { setLevel(value); setCategory('All'); }}/>
    <div className="search-field"><Search size={18}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search procedures or topics..." aria-label="Search procedures"/>{query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={16}/></button>}</div>
    <div className="category-strip">{categories.map(item => <button key={item} className={category === item ? 'chosen' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div>
    <div className="results-heading"><strong>{filtered.length} learning resources</strong><span>Sorted by topic</span></div>
    <div className="procedure-list">{filtered.map(item => <ProcedureCard key={item.id} item={item} onOpen={onOpenProcedure} saved={saved.includes(item.id)} onSave={onSave}/>)}</div>
    {!filtered.length && <div className="empty-state"><Search size={24}/><h3>No matching procedures</h3><p>Try a different search term or category.</p><button className="text-btn" onClick={() => { setQuery(''); setCategory('All'); }}>Clear filters</button></div>}
    <div className="content-availability"><Info size={17}/><span>All 110 procedure topics have structured guides and linked source/video resources. Review the material against current local policy, patient-specific orders, device instructions and professional scope.</span></div>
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
  return <div><div className="page-top"><span className="eyebrow">TEST YOUR KNOWLEDGE</span><h1>Skills quiz</h1><p>Practical, procedure-focused knowledge checks with explanations.</p></div>
    <TrackSwitch value={level} onChange={value => { setLevel(value); setSession(null); setSelected(null); setShowExplanation(false); }}/>
    <div className="quiz-summary"><div className="quiz-summary-icon"><Activity size={22}/></div><div><span className="eyebrow">{level.toUpperCase()} TRACK</span><h2>Your learning path</h2><p>10 levels · 10 questions per level</p></div><div className="progress-ring"><strong>{percent}%</strong></div></div>
    {session ? <section className="quiz-session"><div className="quiz-session-top"><button className="back-link" onClick={() => setSession(null)}><ArrowLeft size={15}/> Exit quiz</button><span>LEVEL {session.level} · QUESTION {session.index + 1}/10</span></div><div className="quiz-progress-track" role="progressbar" aria-label="Quiz question progress" aria-valuemin={1} aria-valuemax={10} aria-valuenow={session.index + 1}><span style={{ width: ((session.index + 1) / 10 * 100) + '%' }}/></div><h2>{session.questions[session.index].stem}</h2><div className="quiz-options">{session.questions[session.index].options.map(option => { const correct = option.id === session.questions[session.index].correctOptionId; const chosen = selected === option.id; return <button key={option.id} disabled={!!selected} className={showExplanation && correct ? 'correct' : showExplanation && chosen ? 'incorrect' : ''} onClick={() => answer(option.id)}><span>{option.id.toUpperCase()}</span>{option.text}{showExplanation && correct && <CheckCircle2 size={18}/>}</button>; })}</div>{showExplanation && <div className="quiz-explanation" role="status" aria-live="polite"><strong>{selected === session.questions[session.index].correctOptionId ? 'Correct answer' : 'Review this answer'}</strong><p>{session.questions[session.index].explanation}</p></div>}<button className="primary-btn" disabled={!selected} onClick={next}>{session.index === 9 ? 'Finish level' : 'Next question'} <ArrowRight size={16}/></button></section> : <><div className="section-heading level-heading"><div><span className="eyebrow">YOUR PROGRESS</span><h2>Choose a level</h2></div><span className="muted">{completedCount} / 10 complete</span></div><div className="level-grid">{Array.from({ length: 10 }, (_, index) => { const number = index + 1; const result = completed[number]; const unlocked = number <= unlockedLevel; const hasQuestions = getLevelQuestions(number).length === 10; return <button key={number} className={'level-card ' + (result ? 'level-complete' : unlocked && hasQuestions ? 'level-open' : 'level-locked')} disabled={!unlocked || !hasQuestions} onClick={() => startLevel(number)}><span className="level-number">{String(number).padStart(2, '0')}</span><span className="level-name">Level {number}</span><span className="level-status">{result ? result.score + '/10 correct' : !unlocked ? 'Locked' : hasQuestions ? 'Ready to begin' : 'Questions not loaded'}</span>{result ? <Check size={16}/> : unlocked && hasQuestions ? <ArrowRight size={16}/> : <LockKeyhole size={15}/>}</button>; })}</div><div className="quiz-note"><ShieldCheck size={17}/><span>{approvedQuestions.length ? 'Question bank loaded. Use these items for learning and revision; confirm clinical decisions against current guidance, local policy and your scope of practice.' : 'Question bank is being populated.'}</span></div>{completedCount > 0 && <button className="text-btn reset-progress" onClick={resetTrack}><RotateCcw size={14}/> Reset {level.toLowerCase()} progress</button>}</>}
  </div>;
}

function MoreScreen({ saved, onOpenProcedure, preferences, onPreferenceChange }) {
  const [expanded, setExpanded] = useState('about');
  const [aboutDetail, setAboutDetail] = useState('');
  const [reportType, setReportType] = useState('App error');
  const [reportDetails, setReportDetails] = useState('');
  const [reportEmail, setReportEmail] = useState('');
  const [reportNotice, setReportNotice] = useState('');
  const privacyText = 'The current preview stores bookmarks, accessibility preferences and quiz progress locally on this device. It does not require an account. Support reports are prepared in your email app; nothing is sent until you choose to send the message. Clearing app data may remove locally stored progress.';
  const termsText = 'Use Nursepro for education and revision only. Follow applicable local laws, nursing-regulator requirements, institutional policies and supervision arrangements. Do not use app content as the sole basis for patient care, diagnosis, prescribing or independent performance of a procedure. Always confirm current clinical guidance, local policy, patient-specific orders, device instructions and professional scope before practice.';
  const sections = [
    { id: 'about', icon: Info, title: 'About Nursepro' },
    { id: 'settings', icon: Settings, title: 'Settings' },
    { id: 'support', icon: CircleHelp, title: 'Support & app reports' },
    { id: 'saved', icon: Bookmark, title: 'Saved procedures' }
  ];
  const toggle = id => setExpanded(current => current === id ? '' : id);
  const submitReport = event => {
    event.preventDefault();
    const details = reportDetails.trim();
    if (!details) { setReportNotice('Please describe the issue or feedback before continuing.'); return; }
    const subject = encodeURIComponent(`Nursepro ${reportType}`);
    const body = encodeURIComponent(`Report type: ${reportType}\nReply email: ${reportEmail.trim() || 'Not provided'}\nApp version: 0.1.0 Preview\n\nDetails:\n${details}\n\nPlease do not include patient-identifiable or confidential clinical information.`);
    window.location.href = `mailto:felixbliss1@gmail.com?subject=${subject}&body=${body}`;
    setReportNotice('Your email app should open with the report prepared. Review it and press Send to submit it to Bliss Innovation.');
  };
  const savedItems = readCatalogue.filter(item => saved.includes(item.id));
  return <div><div className="page-top"><span className="eyebrow">YOUR APP</span><h1>More</h1><p>App information, preferences and support.</p></div>
    <div className="more-list">{sections.map(section => { const Icon = section.icon; return <section className="more-row" key={section.id}><button onClick={() => toggle(section.id)} aria-expanded={expanded === section.id}><span className="more-icon"><Icon size={19}/></span><strong>{section.title}</strong>{expanded === section.id ? <ChevronDown size={17}/> : <ChevronRight size={17}/>}</button></section>; })}</div>
    {expanded === 'about' && <section className="more-detail-panel about-panel">
      <p>Nursepro is a practical nursing-procedure learning companion designed to support structured revision and skills development. It is an educational resource, not a substitute for supervised practice, clinical judgment or institutional policy.</p>
      <div className="about-meta"><span>Developer</span><strong>Bliss Innovation</strong></div>
      <div className="about-meta"><span>App version</span><strong>0.1.0 · Preview</strong></div>
      <div className="about-legal-links">
        <button type="button" onClick={() => setAboutDetail(current => current === 'privacy' ? '' : 'privacy')} aria-expanded={aboutDetail === 'privacy'}>Privacy & data <ChevronRight size={15}/></button>
        {aboutDetail === 'privacy' && <p>{privacyText}</p>}
        <button type="button" onClick={() => setAboutDetail(current => current === 'terms' ? '' : 'terms')} aria-expanded={aboutDetail === 'terms'}>Terms of use <ChevronRight size={15}/></button>
        {aboutDetail === 'terms' && <p>{termsText}</p>}
      </div>
    </section>}
    {expanded === 'settings' && <div className="settings-panel"><label className="setting-row"><span><strong>Large text</strong><small>Increase reading size across the app</small></span><input type="checkbox" checked={preferences.largeText} onChange={event => onPreferenceChange('largeText', event.target.checked)}/></label><label className="setting-row"><span><strong>Reduce motion</strong><small>Limit non-essential interface movement</small></span><input type="checkbox" checked={preferences.reduceMotion} onChange={event => onPreferenceChange('reduceMotion', event.target.checked)}/></label><label className="setting-row"><span><strong>High contrast</strong><small>Strengthen text and interface contrast</small></span><input type="checkbox" checked={preferences.highContrast} onChange={event => onPreferenceChange('highContrast', event.target.checked)}/></label></div>}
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
    <div className="footer-brand"><Brand/><span>Learn with purpose. Practise with confidence.</span><small>Developed by Bliss Innovation</small></div>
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
  return <div className="assistant-backdrop" onClick={onClose}><section className="assistant-panel" onClick={event => event.stopPropagation()}><div className="assistant-head"><div className="assistant-avatar"><Sparkles size={18}/></div><div><strong>Nursepro assistant</strong><span>Offline learning-content search</span></div><button onClick={onClose} aria-label="Close assistant"><X size={19}/></button></div><div className="assistant-body"><div className="assistant-welcome"><Sparkles size={21}/><h3>Ask about a nursing topic</h3><p>I search Nursepro’s procedure guides offline and show the matching source sections. No external AI service or model download is used.</p></div>{answer && <><div className="grounding-note"><Info size={17}/><span>{answer.message}</span></div>{answer.found && answer.results.map(result => <article className="assistant-result-card" key={result.procedure.id}><button className="assistant-result" onClick={() => { onOpenProcedure(result.procedure); onClose(); }}><span><strong>{result.procedure.title}</strong><small>{result.procedure.category} · {result.procedure.level}</small></span><ArrowRight size={16}/></button>{result.sections.map(section => <div className="assistant-extract" key={section.title}><strong>{section.title}</strong><p>{section.text}</p></div>)}</article>)}</>}<div className="grounding-note"><ShieldCheck size={17}/><span>Educational support only. Follow current local policy, professional scope and patient-specific orders. This assistant does not provide patient-specific diagnosis or treatment decisions.</span></div></div><form className="assistant-input" onSubmit={submitQuestion}><input value={question} onChange={event => setQuestion(event.target.value)} placeholder="Ask about equipment, steps or safety..." aria-label="Ask Nursepro assistant"/><button disabled={!question.trim()} aria-label="Search Nursepro content"><Send size={17}/></button></form></section></div>;
}

export default function App() {
  const [tab, setTab] = useState('video');
  const [level, setLevel] = useState('Basic');
  const approvedProceduresForLocation = approvedProcedures;
  const approvedQuestionsForLocation = approvedQuestions;
  const approvedVideosForLocation = approvedVideos;
  const [detail, setDetail] = useState(null);
  const [saved, setSaved] = useState(() => normalizeSavedProcedures(readStorage('nursepro:saved', []), new Set(readCatalogue.map(item => item.id))));
  const [preferences, setPreferences] = useState(() => normalizePreferences(readStorage('nursepro:preferences', {}), defaults));
  const [assistant, setAssistant] = useState(false);
  useEffect(() => writeStorage('nursepro:saved', saved), [saved]);
  useEffect(() => writeStorage('nursepro:preferences', preferences), [preferences]);
  const updatePreference = (key, value) => setPreferences(old => ({ ...old, [key]: value }));
  const toggleSave = id => setSaved(old => old.includes(id) ? old.filter(value => value !== id) : [...old, id]);
  const openProcedure = item => { if (item) setDetail(item); };
  const changeTab = nextTab => { setTab(nextTab); setDetail(null); window.scrollTo({ top: 0, behavior: preferences.reduceMotion ? 'auto' : 'smooth' }); };
  return <div className={'app-shell ' + (preferences.largeText ? 'large-text ' : '') + (preferences.highContrast ? 'high-contrast ' : '') + (preferences.reduceMotion ? 'reduce-motion' : '')}>\n    <a className="skip-link" href="#main-content">Skip to main content</a>
    <header className="topbar"><Brand/><div className="topbar-right"><span className="online-indicator"><i/> Learning hub</span><button className="header-avatar" onClick={() => changeTab('more')} aria-label="Open more"><Menu size={19}/></button></div></header>
    <main className="main-layout"><aside className="side-rail"><div className="rail-label">LEARNING</div>{navItems.map(item => { const Icon = item.icon; return <button key={item.id} className={tab === item.id ? 'rail-item active' : 'rail-item'} aria-current={tab === item.id ? 'page' : undefined} onClick={() => changeTab(item.id)}><Icon size={19}/><span>{item.label}</span></button>; })}<div className="rail-bottom"><div className="rail-tip"><Sparkles size={18}/><strong>Keep learning</strong><p>Small steps build confident practice.</p></div><span>VERSION 0.1.0</span></div></aside>
      <main className="content-area" id="main-content" tabIndex={-1}>{detail ? <DetailView item={detail} onBack={() => setDetail(null)} onVideo={() => changeTab('video')} saved={saved.includes(detail.id)} onSave={toggleSave} approvedProceduresForLocation={approvedProceduresForLocation} approvedVideosForLocation={approvedVideosForLocation}/> : tab === 'video' ? <VideoScreen level={level} setLevel={setLevel} onOpenProcedure={openProcedure} approvedVideosForLocation={approvedVideosForLocation} approvedProceduresForLocation={approvedProceduresForLocation}/> : tab === 'read' ? <ReadScreen level={level} setLevel={setLevel} onOpenProcedure={openProcedure} saved={saved} onSave={toggleSave}/> : tab === 'quiz' ? <QuizScreen level={level} setLevel={setLevel} approvedQuestionsForLocation={approvedQuestionsForLocation} approvedProceduresForLocation={approvedProceduresForLocation}/> : <MoreScreen saved={saved} onOpenProcedure={openProcedure} preferences={preferences} onPreferenceChange={updatePreference}/>}</main>
      <aside className="right-rail"><div className="right-card assistant-card"><div className="assistant-card-icon"><Sparkles size={19}/></div><span className="eyebrow">STUDY COMPANION</span><h3>Need a quick explanation?</h3><p>Search Nursepro learning topics.</p><button className="primary-btn full-btn" onClick={() => setAssistant(true)}>Ask assistant <ArrowRight size={15}/></button></div><div className="right-card saved-card"><div className="saved-head"><Bookmark size={17}/><strong>Saved procedures</strong></div>{saved.length ? readCatalogue.filter(item => saved.includes(item.id)).slice(0, 3).map(item => <button key={item.id} onClick={() => openProcedure(item)}>{item.title}<ChevronRight size={14}/></button>) : <p>Bookmark procedures to find them quickly later.</p>}</div><div className="right-quote"><span>“</span><p>Good practice begins with good preparation.</p><small>NURSEPRO LEARNING</small></div></aside>
    </main>
    <nav className="mobile-nav" aria-label="Main navigation">{navItems.map(item => { const Icon = item.icon; return <button key={item.id} className={tab === item.id ? 'active' : ''} aria-current={tab === item.id ? 'page' : undefined} onClick={() => changeTab(item.id)}><Icon size={20}/><span>{item.label}</span></button>; })}</nav>
    <button className="floating-assistant" onClick={() => setAssistant(true)} aria-label="Open AI learning assistant"><Sparkles size={20}/><span>Ask AI</span></button>
    {assistant && <Assistant onClose={() => setAssistant(false)} onOpenProcedure={openProcedure} approvedProceduresForLocation={approvedProceduresForLocation}/>}
  </div>;
}
