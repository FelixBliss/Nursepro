import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Activity, ArrowLeft, ArrowRight, Bandage, BookOpen, Bookmark, Check, ChevronDown, ChevronRight, CircleHelp, Clock3, FileText, HeartPulse, Info, Menu, Play, Search, Send, Settings, ShieldCheck, Sparkles, Syringe, Video, X, LockKeyhole, ExternalLink, RotateCcw, CheckCircle2 } from 'lucide-react';
import { filterProcedures } from './catalogue';
import { getLearningAnswer } from './offline-assistant.js';
import { videoResourceCandidates } from './content/video-resources.js';
import { learningProcedures, learningQuestions } from './content/learning-content.js';
import { getQuizTrackStats, normalizeQuizProgress, recordQuizLevelResult, resetQuizTrack } from './quiz-progress.js';
import { normalizePreferences, normalizeSavedProcedures } from './learner-storage.js';
import { flattenContentItems, formatContentItem, splitProcedureSteps } from './procedure-presentation.js';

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
const embeddableVideos = videoResourceCandidates.filter(video => video.embedVerified === true && video.embedUrl).map(video => ({ ...video, category: video.track }));
const readCatalogue = learningProcedures;

function Brand() {
  return <div className="brand"><div className="brand-mark"><Activity size={19}/></div><span>Nurse<span className="brand-accent">pro</span></span></div>;
}
function StatusPill({ children = 'Learning guide' }) { return <span className="status-pill"><span/>{children}</span>; }

const SECTION_LABELS = { 'Purpose and indications': 'Purpose', 'Equipment required': 'Equipment', 'Step-by-step procedure': 'Steps', 'Safety precautions': 'Precautions' };
function categoryIcon(category = '') {
  const key = category.toLowerCase();
  if (/infect|hygiene|steril|glov/.test(key)) return ShieldCheck;
  if (/wound|dress|bandage/.test(key)) return Bandage;
  if (/\biv\b|inject|medic|venip|cannul|drug/.test(key)) return Syringe;
  if (/vital|cardi|ecg|monitor|emergenc/.test(key)) return HeartPulse;
  return Activity;
}
function SectionPanel({ heading, values }) {
  const isSteps = heading === 'Step-by-step procedure';
  const items = isSteps ? splitProcedureSteps(values) : flattenContentItems(values);
  const List = isSteps ? 'ol' : 'ul';
  return <section className="content-panel detail-section-panel" aria-label={heading}><h2>{heading}</h2><List>{items.map((value, index) => <li key={index}>{formatContentItem(value)}</li>)}</List></section>;
}
function ProcedureCard({ item, onOpen, saved, onSave }) {
  const Icon = categoryIcon(item.category);
  return <article className="procedure-card">
    <button className="card-main" onClick={() => onOpen(item)}><span className="card-thumb" aria-hidden="true"><Icon size={22}/></span><div className="card-copy"><h3>{item.title}</h3><div className="card-meta"><span>{item.category}</span><span>{item.level}</span></div></div><ChevronRight className="card-chevron" size={19}/></button>
    <button className={saved ? 'save-btn saved' : 'save-btn'} aria-label={saved ? 'Remove bookmark' : 'Bookmark procedure'} onClick={() => onSave(item.id)}><Bookmark size={17} fill={saved ? 'currentColor' : 'none'}/></button>
  </article>;
}

function DetailView({ item, onBack, saved, onSave, approvedProceduresForLocation, video, onWatchVideo, onStartQuiz }) {
  const [activeSection, setActiveSection] = useState(0);
  const approved = approvedProceduresForLocation.find(procedure => procedure.id === item.id);
  const content = approved?.content;
  const sections = content ? [
    ['Purpose and indications', [content.purpose, content.indications]],
    ['Equipment required', content.equipment],
    ['Step-by-step procedure', content.steps],
    ['Safety precautions', content.safetyPrecautions]
  ] : [];
  const DetailIcon = categoryIcon(item.category);
  const activeIndex = Math.min(activeSection, Math.max(sections.length - 1, 0));
  return <div className="detail-view">
    <header className="screen-header detail-header"><button className="back-link header-back" onClick={onBack}><ArrowLeft size={18}/> Learning Procedures</button><div className="detail-title-row"><h1>{item.title}</h1><button className={saved ? 'icon-btn saved' : 'icon-btn'} onClick={() => onSave(item.id)} aria-label={saved ? 'Remove bookmark' : 'Bookmark procedure'}><Bookmark size={20} fill={saved ? 'currentColor' : 'none'}/></button></div></header>
    <section className="detail-hero"><div className="detail-media"><span className="card-thumb large" aria-hidden="true"><DetailIcon size={30}/></span>{video && <button className="play-overlay" onClick={() => onWatchVideo(video)} aria-label="Watch procedure video"><Play size={20}/></button>}</div><div className="detail-meta"><span>{item.category}</span><span>{item.level}</span>{saved && <span className="meta-chip">Bookmarked</span>}</div></section>
    {approved?.contentReady && sections.length ? <>
      <div className="segmented" role="tablist" aria-label="Procedure sections">{sections.map(([heading], index) => <button key={heading} role="tab" aria-selected={activeIndex === index} className={activeIndex === index ? 'active' : ''} onClick={() => setActiveSection(index)}>{SECTION_LABELS[heading] || heading}</button>)}</div>
      <SectionPanel heading={sections[activeIndex][0]} values={sections[activeIndex][1]}/>
    </> : <section className="content-panel"><h2>Procedure guide unavailable</h2></section>}
    <div className="detail-cta">{video && <button className="primary-btn" onClick={() => onWatchVideo(video)}><Play size={16}/> Watch procedure video</button>}<button className={video ? 'secondary-btn' : 'primary-btn'} onClick={onStartQuiz}><CircleHelp size={16}/> Take practice quiz</button></div>
  </div>;
}

function ExternalVideoCard({ item, procedure, onOpenProcedure }) {
  const videoId = item.url.match(/[?&]v=([^&]+)/)?.[1] || item.url.match(/youtu\.be\/([^?&/]+)/)?.[1] || '';
  const thumbnail = item.thumbnailUrl || item.thumbnail || (videoId ? 'https://i.ytimg.com/vi/' + videoId + '/hqdefault.jpg' : '');
  return <article className="external-video-card">
    <a className="external-video-thumb" href={item.url} target="_blank" rel="noreferrer" aria-label={'Open external video for ' + procedure.title}>
      {thumbnail ? <img src={thumbnail} alt="" loading="lazy" onError={event => { event.currentTarget.style.visibility = 'hidden'; }}/> : <span className="external-thumb-fallback"><Play size={26}/></span>}
      <span className="external-play"><Play size={22} fill="currentColor"/></span>
    </a>
    <div className="external-video-title"><div><strong>{procedure.title}</strong><small>{procedure.level} procedure</small></div><button onClick={() => onOpenProcedure(procedure)} aria-label={'Open ' + procedure.title + ' procedure'}><BookOpen size={16}/></button></div>
  </article>;
}

function VideoScreen({ level, setLevel, onOpenProcedure, onSearch, embeddableVideosForLocation, approvedProceduresForLocation, completedVideos, onVideoComplete, onVideoProgress, videoRequestId, onVideoRequestConsumed, resumePositions }) {
  const embedded = embeddableVideosForLocation.filter(video => video.track === level && video.embedUrl && video.embedVerified === true);
  const [mode, setMode] = useState('embedded');
  const [active, setActive] = useState(0);
  const [descriptionOpen, setDescriptionOpen] = useState(false);
  const [replayVideoId, setReplayVideoId] = useState(null);
  const [showSwipeHint, setShowSwipeHint] = useState(() => !readStorage('nursepro:video-swipe-hint-seen', false));
  const touchStart = useRef(null);
  const handlers = useRef({});
  handlers.current = { onVideoComplete, onVideoProgress };
  const feed = embedded.filter(video => !completedVideos[video.id] || video.id === replayVideoId);
  useEffect(() => { setActive(0); setDescriptionOpen(false); setReplayVideoId(null); }, [level]);
  useEffect(() => {
    if (!videoRequestId) return;
    const index = embedded.filter(video => !completedVideos[video.id] || video.id === videoRequestId).findIndex(video => video.id === videoRequestId);
    if (index >= 0) {
      setReplayVideoId(videoRequestId);
      setActive(index);
      setMode('embedded');
    }
    onVideoRequestConsumed?.();
  }, [videoRequestId, level]);
  const dismissSwipeHint = () => {
    setShowSwipeHint(false);
    writeStorage('nursepro:video-swipe-hint-seen', true);
  };
  const move = direction => {
    setReplayVideoId(null);
    setActive(index => Math.max(0, Math.min(feed.length - 1, index + direction)));
  };
  const handleTouchStart = event => { touchStart.current = event.touches?.[0]?.clientX ?? null; };
  const handleTouchEnd = event => {
    if (touchStart.current === null) return;
    const delta = touchStart.current - (event.changedTouches?.[0]?.clientX ?? touchStart.current);
    if (Math.abs(delta) > 48) {
      dismissSwipeHint();
      move(delta > 0 ? 1 : -1);
    }
    touchStart.current = null;
  };
  const current = feed[active];
  const currentProcedure = current?.procedureId ? approvedProceduresForLocation.find(item => item.id === current.procedureId) : null;
  const description = currentProcedure?.content ? flattenContentItems([currentProcedure.content.purpose, currentProcedure.content.indications]).map(formatContentItem).join(' ') : 'No procedure description is available.';
  useEffect(() => {
    if (!current) return;
    let disposed = false;
    let player = null;
    const connectPlayer = () => {
      if (disposed || !window.YT?.Player) return;
      const frame = document.getElementById('nursepro-youtube-player');
      if (!frame) return;
      try {
        player = new window.YT.Player(frame, {
          events: {
            onStateChange: event => {
              if (event.data === 0) {
                handlers.current.onVideoComplete?.(current.id);
                setReplayVideoId(null);
              } else if (event.data === 2) {
                const seconds = event.target?.getCurrentTime?.() || 0;
                handlers.current.onVideoProgress?.(current.id, seconds);
              }
            }
          }
        });
      } catch { /* The video remains playable even if the API cannot attach. */ }
    };
    if (window.YT?.Player) connectPlayer();
    else {
      const previousReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previousReady?.();
        connectPlayer();
      };
      if (!document.querySelector('script[data-nursepro-youtube-api]')) {
        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        script.dataset.nurseproYoutubeApi = 'true';
        document.head.appendChild(script);
      }
    }
    return () => {
      disposed = true;
      try { player?.destroy?.(); } catch { /* Ignore player teardown failures. */ }
    };
  }, [current?.id]);
  const external = videoResourceCandidates.reduce((items, resource) => {
    if (!resource.url || resource.embedVerified === true) return items;
    const ids = resource.procedureIds || [resource.procedureId];
    ids.forEach(procedureId => {
      if (!procedureId || items.some(item => item.procedureId === procedureId)) return;
      const procedure = approvedProceduresForLocation.find(candidate => candidate.id === procedureId);
      if (procedure) items.push({ procedureId, procedure, resource });
    });
    return items;
  }, []);
  return <div className="video-screen video-library">
    <div className="video-library-controls" role="tablist" aria-label="Video categories">
      <button role="tab" aria-selected={mode === 'embedded' && level === 'Basic'} className={mode === 'embedded' && level === 'Basic' ? 'active' : ''} onClick={() => { setLevel('Basic'); setMode('embedded'); setReplayVideoId(null); setActive(0); }}>Basic</button>
      <button role="tab" aria-selected={mode === 'embedded' && level === 'Advanced'} className={mode === 'embedded' && level === 'Advanced' ? 'active' : ''} onClick={() => { setLevel('Advanced'); setMode('embedded'); setReplayVideoId(null); setActive(0); }}>Advanced</button>
      <button role="tab" aria-selected={mode === 'external'} className={mode === 'external' ? 'active' : ''} onClick={() => { setMode('external'); setReplayVideoId(null); setActive(0); }}>External</button>
      <button type="button" className="video-search-tab" onClick={onSearch} aria-label="Search videos" title="Search videos"><Search size={19}/><span>Search</span></button>
    </div>
    {mode === 'embedded' ? current ? <section className="embedded-video-feed" aria-label={level + ' procedure videos'}>
      <div className="embedded-video-stage" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <iframe id="nursepro-youtube-player" key={current.id} src={current.embedUrl + (current.embedUrl.includes('?') ? '&' : '?') + 'autoplay=1&playsinline=1&enablejsapi=1&origin=' + encodeURIComponent(window.location.origin) + (resumePositions[current.id] ? '&start=' + Math.floor(resumePositions[current.id]) : '')} title={current.title || 'Nursing procedure video'} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen/>
        <div className="video-action-rail">
          <button className="video-description-button" onClick={() => setDescriptionOpen(true)} aria-label="Show video description"><Info size={19}/></button>
          {currentProcedure && <button className="video-procedure-button" onClick={() => onOpenProcedure(currentProcedure)} aria-label="Open procedure guide"><BookOpen size={19}/></button>}
        </div>
        {showSwipeHint && <div className="video-swipe-hint" role="status">
          <div><strong>Navigate nursing videos</strong><span>Swipe left for the next video</span><span>Swipe right for the previous video</span></div>
          <button onClick={dismissSwipeHint}>Got it</button>
        </div>}
      </div>
      <div className="embedded-video-footer"><strong>{currentProcedure?.title || current.title || 'Nursing procedure'}</strong><small>{[currentProcedure?.category, currentProcedure?.level].filter(Boolean).join(' · ')} · {active + 1} of {feed.length}</small></div>
      {descriptionOpen && <div className="video-description-backdrop" role="presentation" onClick={() => setDescriptionOpen(false)}><section className="video-description-dialog" role="dialog" aria-modal="true" aria-label="Video description" onClick={event => event.stopPropagation()}><button className="video-description-close" onClick={() => setDescriptionOpen(false)} aria-label="Close description"><X size={19}/></button><h2>{currentProcedure?.title || current.title || 'Video description'}</h2><p>{description}</p></section></div>}
    </section> : <div className="video-empty-state">You have reached the end of this video sequence. Use Search or History to revisit a video.</div> : <section className="external-video-grid" aria-label="External procedure videos">
      {external.map(({ procedure, resource }) => <ExternalVideoCard key={procedure.id} item={resource} procedure={procedure} onOpenProcedure={onOpenProcedure}/>)} 
      {!external.length && <div className="video-empty-state">No external videos available</div>}
    </section>}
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
function groupByCategory(items) {
  const groups = new Map();
  items.forEach(item => {
    if (!groups.has(item.category)) groups.set(item.category, []);
    groups.get(item.category).push(item);
  });
  return [...groups.entries()];
}

function CategoryGroup({ title, count, open, children }) {
  return <details className="category-group" open={open}>
    <summary><span className="category-group-title">{title}</span><span className="category-group-count">{count}</span><ChevronDown className="category-group-chevron" size={18}/></summary>
    <div className="category-group-body">{children}</div>
  </details>;
}

function ReadScreen({ level, setLevel, onOpenProcedure, saved, onSave }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const catalogue = readCatalogue.filter(item => item.level === level);
  const categories = ['All', ...new Set(catalogue.map(item => item.category))];
  const filtered = useMemo(() => filterProcedures(readCatalogue, { level, category, query }), [level, category, query]);
  return <div><header className="screen-header"><span className="screen-header-kicker">Clinical procedures</span><h1>Learning</h1>
    <div className="search-field"><Search size={18}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search procedures or topics..." aria-label="Search procedures"/>{query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={16}/></button>}</div>
    </header>
    <div className="chip-row" role="group" aria-label="Level">{['Basic', 'Advanced'].map(track => <button key={track} className="chip" aria-pressed={level === track} onClick={() => { setLevel(track); setCategory('All'); }}>{track} Procedures</button>)}</div>
    <div className="category-strip">{categories.map(item => <button key={item} className={category === item ? 'chosen' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div>
    <div className="results-heading"><strong>{filtered.length} learning resources</strong><span>Sorted by topic</span></div>
    <div className="procedure-groups">{groupByCategory(filtered).map(([name, items]) => <CategoryGroup key={name + (query.trim() ? '-search' : '')} title={name} count={items.length} open={!!query.trim()}>{items.map(item => <ProcedureCard key={item.id} item={item} onOpen={onOpenProcedure} saved={saved.includes(item.id)} onSave={onSave}/>)}</CategoryGroup>)}</div>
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
  return <div><header className="screen-header"><span className="screen-header-kicker">Practice quizzes</span><h1>Quiz</h1><div className="screen-stats"><span>{level}</span><span>{completedCount} of 10 levels complete</span><span>{percent}% done</span></div></header>
    <div className="chip-row" role="group" aria-label="Level">{['Basic', 'Advanced'].map(track => <button key={track} className="chip" aria-pressed={level === track} onClick={() => { setLevel(track); setSession(null); setSelected(null); setShowExplanation(false); }}>{track} Procedures</button>)}</div>
    {session ? <section className="quiz-session"><div className="quiz-session-top"><button className="back-link" onClick={() => setSession(null)}><ArrowLeft size={15}/> Exit quiz</button><span>LEVEL {session.level} · QUESTION {session.index + 1}/10</span></div><div className="quiz-progress-track" role="progressbar" aria-label="Quiz question progress" aria-valuemin={1} aria-valuemax={10} aria-valuenow={session.index + 1}><span style={{ width: ((session.index + 1) / 10 * 100) + '%' }}/></div><h2>{session.questions[session.index].stem}</h2><div className="quiz-options">{session.questions[session.index].options.map(option => { const correct = option.id === session.questions[session.index].correctOptionId; const chosen = selected === option.id; return <button key={option.id} disabled={!!selected} className={showExplanation && correct ? 'correct' : showExplanation && chosen ? 'incorrect' : ''} onClick={() => answer(option.id)}><span>{option.id.toUpperCase()}</span>{option.text}{showExplanation && correct && <CheckCircle2 size={18}/>}</button>; })}</div>{showExplanation && <div className="quiz-explanation" role="status" aria-live="polite"><strong>{selected === session.questions[session.index].correctOptionId ? 'Correct answer' : 'Review this answer'}</strong><p>{session.questions[session.index].explanation}</p></div>}<button className="primary-btn" disabled={!selected} onClick={next}>{session.index === 9 ? 'Finish level' : 'Next question'} <ArrowRight size={16}/></button></section> : <><div className="section-heading level-heading"><div><span className="eyebrow">YOUR PROGRESS</span><h2>Choose a level</h2></div><span className="muted">{completedCount} / 10 complete</span></div><div className="level-grid">{Array.from({ length: 10 }, (_, index) => { const number = index + 1; const result = completed[number]; const unlocked = number <= unlockedLevel; const hasQuestions = getLevelQuestions(number).length === 10; return <button key={number} className={'level-card ' + (result ? 'level-complete' : unlocked && hasQuestions ? 'level-open' : 'level-locked')} disabled={!unlocked || !hasQuestions} onClick={() => startLevel(number)}><span className="level-number">{String(number).padStart(2, '0')}</span><span className="level-name">Level {number}</span><span className="level-status">{result ? result.score + '/10 correct' : !unlocked ? 'Locked' : hasQuestions ? 'Ready to begin' : 'Questions not loaded'}</span>{result ? <Check size={16}/> : unlocked && hasQuestions ? <ArrowRight size={16}/> : <LockKeyhole size={15}/>}</button>; })}</div>{completedCount > 0 && <button className="text-btn reset-progress" onClick={resetTrack}><RotateCcw size={14}/> Reset {level.toLowerCase()} progress</button>}</>}
  </div>;
}

function MoreScreen({ saved, onOpenProcedure, completedVideoItems, onOpenVideo, preferences, onPreferenceChange, theme, onThemeChange }) {
  const [expanded, setExpanded] = useState('about');
  const [aboutDetail, setAboutDetail] = useState('');
  const [reportType, setReportType] = useState('App error');
  const [reportDetails, setReportDetails] = useState('');
  const [reportEmail, setReportEmail] = useState('');
  const [reportNotice, setReportNotice] = useState('');
  const privacyText = 'The current preview stores bookmarks, accessibility preferences, quiz progress and video watch history locally on this device. It does not require an account. Support reports are prepared in your email app; nothing is sent until you choose to send the message. Clearing app data may remove locally stored progress.';
  const termsText = 'Use Nursepro for education and revision only. Follow applicable local laws, nursing-regulator requirements, institutional policies and supervision arrangements. Do not use app content as the sole basis for patient care, diagnosis, prescribing or independent performance of a procedure. Always confirm current clinical guidance, local policy, patient-specific orders, device instructions and professional scope before practice.';
  const sections = [
    { id: 'about', icon: Info, title: 'About Nursepro', group: 'About & settings', detail: 'Version 0.1.0 · Preview' },
    { id: 'settings', icon: Settings, title: 'Settings', group: 'About & settings', detail: 'Theme, text size and contrast' },
    { id: 'saved', icon: Bookmark, title: 'Saved procedures', group: 'Learning tools', detail: saved.length + ' saved' },
    { id: 'history', icon: Clock3, title: 'Watch history', group: 'Learning tools', detail: completedVideoItems.length + ' videos watched' },
    { id: 'support', icon: CircleHelp, title: 'Support & app reports', group: 'Support', detail: 'Send feedback or report an issue' }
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
  return <div><header className="screen-header"><span className="screen-header-kicker">Your app</span><h1>More</h1><div className="profile-card"><span className="profile-avatar" aria-hidden="true"><Activity size={22}/></span><div><strong>Nursepro</strong><span>Bliss Innovation · Version 0.1.0 Preview</span></div></div><div className="screen-stats"><span>{saved.length} saved</span><span>{completedVideoItems.length} videos watched</span></div></header>
    {['About & settings', 'Learning tools', 'Support'].map(group => <section className="more-group" key={group}><h2 className="more-group-title">{group}</h2><div className="more-list">{sections.filter(section => section.group === group).map(section => { const Icon = section.icon; const isOpen = section.id === 'privacy' ? expanded === 'about' && aboutDetail === 'privacy' : expanded === section.id; return <div className="more-row" key={section.id}><button onClick={() => section.id === 'privacy' ? (setExpanded('about'), setAboutDetail('privacy')) : toggle(section.id)} aria-expanded={isOpen}><span className="more-icon"><Icon size={19}/></span><span className="more-row-text"><strong>{section.title}</strong><small>{section.detail}</small></span>{isOpen ? <ChevronDown size={17}/> : <ChevronRight size={17}/>}</button></div>; })}</div></section>)}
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
  return <div className="assistant-backdrop" onClick={onClose}><section className="assistant-panel" onClick={event => event.stopPropagation()}><div className="assistant-head"><div className="assistant-avatar"><Sparkles size={18}/></div><div><strong>Nursepro assistant</strong><span>Offline learning-content search</span></div><button onClick={onClose} aria-label="Close assistant"><X size={19}/></button></div><div className="assistant-body"><div className="assistant-welcome"><Sparkles size={21}/><h3>Ask about a nursing topic</h3><p>I search Nursepro’s procedure guides offline and show the matching source sections. No external AI service or model download is used.</p></div>{answer && <><div className="grounding-note"><Info size={17}/><span>{answer.message}</span></div>{answer.found && answer.results.map(result => <article className="assistant-result-card" key={result.procedure.id}><button className="assistant-result" onClick={() => { onOpenProcedure(result.procedure); onClose(); }}><span><strong>{result.procedure.title}</strong><small>{result.procedure.category} · {result.procedure.level}</small></span><ArrowRight size={16}/></button>{result.sections.map(section => <div className="assistant-extract" key={section.title}><strong>{section.title}</strong><p>{section.text}</p></div>)}</article>)}</>}<div className="grounding-note"><ShieldCheck size={17}/><span>Educational support only. Follow current local policy, professional scope and patient-specific orders. This assistant does not provide patient-specific diagnosis or treatment decisions.</span></div></div><form className="assistant-input" onSubmit={submitQuestion}><input value={question} onChange={event => setQuestion(event.target.value)} placeholder="Ask about equipment, steps or safety..." aria-label="Ask Nursepro assistant"/><button disabled={!question.trim()} aria-label="Search Nursepro content"><Send size={17}/></button></form></section></div>;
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
  const [videoSearch, setVideoSearch] = useState(false);
  const [videoRequestId, setVideoRequestId] = useState(null);
  const [videoProgress, setVideoProgress] = useState(() => {
    const stored = readStorage('nursepro:video-progress', {});
    return { completed: stored?.completed && typeof stored.completed === 'object' ? stored.completed : {}, positions: stored?.positions && typeof stored.positions === 'object' ? stored.positions : {} };
  });
  const completedVideoItems = useMemo(() => embeddableVideosForLocation.filter(video => videoProgress.completed[video.id]).map(video => ({
    ...video,
    procedure: approvedProceduresForLocation.find(item => item.id === video.procedureId) || null
  })).sort((a, b) => String(videoProgress.completed[b.id]).localeCompare(String(videoProgress.completed[a.id]))), [videoProgress.completed]);
  const completeVideo = id => setVideoProgress(old => {
    const positions = { ...old.positions };
    delete positions[id];
    return { completed: { ...old.completed, [id]: new Date().toISOString() }, positions };
  });
  const saveVideoPosition = (id, seconds) => setVideoProgress(old => {
    if (old.completed[id] || !Number.isFinite(seconds) || seconds < 1) return old;
    return { ...old, positions: { ...old.positions, [id]: seconds } };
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
    const timer = window.setTimeout(() => setSplash(false), 2400);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => writeStorage('nursepro:saved', saved), [saved]);
  useEffect(() => writeStorage('nursepro:preferences', preferences), [preferences]);
  useEffect(() => writeStorage('nursepro:theme', theme), [theme]);
  const updatePreference = (key, value) => setPreferences(old => ({ ...old, [key]: value }));
  const toggleSave = id => setSaved(old => old.includes(id) ? old.filter(value => value !== id) : [...old, id]);
  const openProcedure = item => { if (item) setDetail(item); };
  const changeTab = nextTab => {
    setTab(nextTab);
    setDetail(null);
    window.scrollTo({ top: 0, behavior: preferences.reduceMotion ? 'auto' : 'smooth' });
  };
  if (splash) return <div className="nursepro-splash" role="img" aria-label="NursePro, master clinical procedures and quizzes"><div className="splash-logo" aria-hidden="true"><span className="splash-cap"><span className="splash-cross"/></span><span className="splash-book"><span className="splash-play"/></span></div><div className="splash-wordmark" aria-hidden="true">Nurse<span>Pro</span></div><p className="splash-tagline" aria-hidden="true">MASTER CLINICAL PROCEDURES &amp; QUIZZES</p><div className="splash-spinner" aria-hidden="true"/><p className="splash-powered" aria-hidden="true">Powered by <strong>Bliss Innovation</strong></p></div>;
  return <div className={'app-shell theme-' + theme + ' ' + (preferences.largeText ? 'large-text ' : '') + (preferences.highContrast ? 'high-contrast ' : '') + (preferences.reduceMotion ? 'reduce-motion' : '')}>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <main className="main-layout">
      <main className="content-area" id="main-content" tabIndex={-1}>
        {videoSearch ? <VideoSearchScreen videos={embeddableVideosForLocation.map(video => ({ ...video, procedure: approvedProceduresForLocation.find(item => item.id === video.procedureId) || null }))} onSelect={openVideo} onBack={() => setVideoSearch(false)}/> :
          detail ? <DetailView item={detail} onBack={() => setDetail(null)} saved={saved.includes(detail.id)} onSave={toggleSave} approvedProceduresForLocation={approvedProceduresForLocation} video={embeddableVideos.find(video => video.procedureId === detail.id)} onWatchVideo={openVideo} onStartQuiz={() => { setLevel(detail.level); changeTab('quiz'); }}/> :
          tab === 'video' ? <VideoScreen level={level} setLevel={setLevel} onOpenProcedure={openProcedure} onSearch={() => setVideoSearch(true)} embeddableVideosForLocation={embeddableVideosForLocation} approvedProceduresForLocation={approvedProceduresForLocation} completedVideos={videoProgress.completed} onVideoComplete={completeVideo} onVideoProgress={saveVideoPosition} videoRequestId={videoRequestId} onVideoRequestConsumed={() => setVideoRequestId(null)} resumePositions={videoProgress.positions}/> :
          tab === 'read' ? <ReadScreen level={level} setLevel={setLevel} onOpenProcedure={openProcedure} saved={saved} onSave={toggleSave}/> :
          tab === 'quiz' ? <QuizScreen level={level} setLevel={setLevel} approvedQuestionsForLocation={approvedQuestionsForLocation} approvedProceduresForLocation={approvedProceduresForLocation}/> :
          <MoreScreen saved={saved} onOpenProcedure={openProcedure} completedVideoItems={completedVideoItems} onOpenVideo={openVideo} preferences={preferences} onPreferenceChange={updatePreference} theme={theme} onThemeChange={setTheme}/>}
      </main>
    </main>
    <nav className="mobile-nav" aria-label="Main navigation">{navItems.map(item => { const Icon = item.icon; return <button key={item.id} className={tab === item.id && !videoSearch ? 'active' : ''} aria-current={tab === item.id && !videoSearch ? 'page' : undefined} onClick={() => { setVideoSearch(false); changeTab(item.id); }}><Icon size={20}/><span>{item.label}</span></button>; })}</nav>
    {tab === 'read' && !detail && <button className="floating-assistant" onClick={() => setAssistant(true)} aria-label="Open AI learning assistant"><Sparkles size={20}/><span>Ask AI</span></button>}
    {assistant && <Assistant onClose={() => setAssistant(false)} onOpenProcedure={openProcedure} approvedProceduresForLocation={approvedProceduresForLocation}/>}
  </div>;
}
