import React, { useEffect, useMemo, useRef, useState } from 'react';
import './procedures-screen.css';
import SplashScreen from './SplashScreen.jsx';
import { App as NativeApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { openExternalLink } from './platform/open-external-link.js';
import { getVideoEmbedUrl, getDirectVideoUrl } from './platform/video-links.js';
import VideoScreen from './VideoScreen.jsx';
import { Activity, ArrowLeft, ArrowRight, Bandage, BookOpen, Bookmark, Check, CalendarClock, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Clock3, FileText, MessageCircle, HeartPulse, Info, Menu, Play, Search, Send, Settings, Share2, ShieldCheck, Sparkles, Syringe, Video, X, LockKeyhole, ExternalLink, RotateCcw, CheckCircle2, Bell, SlidersHorizontal, Trophy, Award } from 'lucide-react';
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
// Keep reviewed library entries available; playback eligibility depends on a supported in-app player, not the editorial metadata field.
const embeddableVideos = videoResourceCandidates.filter(video => video && (getVideoEmbedUrl(video) || getDirectVideoUrl(video))).map(video => ({ ...video, category: video.track }));
const readCatalogue = learningProcedures;

const sentenceCaseProcedureTitle = value => {
  const title = String(value || '').trim().toLowerCase();
  const sentence = title ? title.charAt(0).toUpperCase() + title.slice(1) : '';
  return sentence.replace(/\b(iv|im|sc|id|ecg|ng|ngt|peg|picc|cvc|cvp|bp|cpr|aed|gcs|avpu|ppe|rgn|who|bls|als|ct|mri|ett|icu|hdu|nicu|pn|tpn|npa|opa|uti|dvt|pe|abg|vbg|spo2|io|pr|pv|csf|evd|icp)\b/gi, token => token.toUpperCase());
};
const procedureVideoFor = item => (item.videoResources || []).find(video => video && (getVideoEmbedUrl(video) || getDirectVideoUrl(video))) || null;
const procedureVideoThumbnail = video => {
  if (!video) return '';
  if (video.thumbnailUrl || video.thumbnail) return video.thumbnailUrl || video.thumbnail;
  try {
    const parsed = new URL(video.embedUrl || video.url || video.externalUrl || video.link);
    const youtubeId = parsed.searchParams.get('v') || parsed.pathname.match(/\/(?:embed|shorts|live)\/([^/?]+)/)?.[1] || (parsed.hostname.includes('youtu.be') ? parsed.pathname.split('/').filter(Boolean)[0] : '');
    return youtubeId ? 'https://i.ytimg.com/vi/' + youtubeId + '/hqdefault.jpg' : '';
  } catch { return ''; }
};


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

function DetailView({ item, onBack, saved, onSave, approvedProceduresForLocation, onOpenVideo, onNavigate }) {
  const [activeSection, setActiveSection] = useState('indications');
  useEffect(() => setActiveSection('indications'), [item.id]);
  const approved = approvedProceduresForLocation.find(procedure => procedure.id === item.id) || item;
  const content = approved?.content;
  const video = procedureVideoFor(approved);
  const thumbnail = procedureVideoThumbnail(video);
  const sections = [
    { id: 'indications', label: 'Indications', heading: 'Purpose and indications', values: content ? [content.purpose, content.indications] : [] },
    { id: 'equipment', label: 'Equipment', heading: 'Equipment required', values: content?.equipment || [] },
    { id: 'steps', label: 'Steps', heading: 'Step-by-step procedure', values: content?.steps || [] },
    { id: 'safety', label: 'Safety', heading: 'Safety precautions', values: content?.safetyPrecautions || [] }
  ];
  const sameLevel = approvedProceduresForLocation.filter(procedure => procedure.level === item.level);
  const levelIndex = sameLevel.findIndex(procedure => procedure.id === item.id);
  const previous = levelIndex > 0 ? sameLevel[levelIndex - 1] : null;
  const next = levelIndex >= 0 && levelIndex < sameLevel.length - 1 ? sameLevel[levelIndex + 1] : null;
  const current = sections.find(section => section.id === activeSection) || sections[0];
  const values = activeSection === 'steps' ? splitProcedureSteps(current.values) : flattenContentItems(current.values);
  const List = activeSection === 'steps' ? 'ol' : 'ul';
  const shareProcedure = async () => {
    const shareData = { title: item.title, text: 'Nursepro procedure: ' + item.title + '\\n' + (item.summary || '') };
    try {
      if (navigator.share) await navigator.share(shareData);
      else if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(shareData.text);
    } catch { /* Sharing may be cancelled or unavailable on the current device. */ }
  };
  return <div className="detail-view procedure-page">
    <header className="procedure-page-header">
      <button className="procedure-page-icon" type="button" aria-label="Back to Learning Procedures" onClick={onBack}><ArrowLeft size={20}/></button>
      <div className="procedure-page-header-actions">
        <button className={saved ? 'procedure-page-icon is-saved' : 'procedure-page-icon'} type="button" aria-label="Bookmark procedure" onClick={() => onSave(item.id)}><Bookmark size={19} fill={saved ? 'currentColor' : 'none'}/></button>
        <button className="procedure-page-icon" type="button" aria-label="Share procedure" onClick={shareProcedure}><Share2 size={19}/></button>
      </div>
    </header>
    <section className="procedure-page-media" aria-label="Procedure media">
      {video ? <button type="button" className="procedure-page-play" aria-label={'Play procedure video for ' + item.title} onClick={() => onOpenVideo?.(video)}>
        {thumbnail ? <img src={thumbnail} alt="" loading="lazy"/> : <span className="procedure-page-media-placeholder"><Play size={32} fill="currentColor"/></span>}
        <span className="procedure-page-play-button"><Play size={22} fill="currentColor"/></span>
      </button> : <div className="procedure-page-no-video"><FileText size={26}/><span>No practical video available for this procedure yet.</span></div>}
    </section>
    <section className="procedure-page-metadata" aria-label="Procedure metadata">
      <span className="procedure-level-chip">{item.level}</span>
      <span>{item.category}</span>
      {item.population && <span>{item.population}</span>}
    </section>
    <div className="procedure-page-title"><h1>{item.title}</h1><p>{item.summary}</p></div>
    <div className="procedure-page-tabs" role="tablist" aria-label="Procedure sections">
      {sections.map(section => <button key={section.id} type="button" role="tab" id={'procedure-tab-' + section.id} aria-controls="procedure-tab-panel" aria-selected={activeSection === section.id} className={activeSection === section.id ? 'active' : ''} onClick={() => setActiveSection(section.id)}>{section.label}</button>)}
    </div>
    <section className="procedure-page-panel" role="tabpanel" id="procedure-tab-panel" aria-labelledby={'procedure-tab-' + activeSection}>
      <div className="procedure-page-panel-heading"><h2>{current.heading}</h2><span>{values.length}</span></div>
      {content ? values.length ? <List>{values.map((value, index) => <li key={index}>{formatContentItem(value)}</li>)}</List> : <p className="procedure-page-empty">No content has been added to this section yet.</p> : <p className="procedure-page-empty">The structured guide is not available for this procedure yet.</p>}
    </section>
    <footer className="procedure-page-footer">
      <button type="button" disabled={!previous} onClick={() => previous && onNavigate?.(previous)}><ChevronLeft size={17}/><span>{previous ? 'Previous procedure' : 'First in ' + item.level}</span></button>
      <button type="button" disabled={!next} onClick={() => next && onNavigate?.(next)}><span>{next ? 'Next procedure' : 'Last in ' + item.level}</span><ChevronRight size={17}/></button>
    </footer>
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
function ReadScreen({ level, setLevel, onOpenProcedure, onOpenVideo, saved, onSave, onOpenAsk }) {
  const [query, setQuery] = useState('');
  const [track, setTrack] = useState('All');
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return readCatalogue.filter(item => {
      const matchesTrack = track === 'All' || item.level === track;
      const matchesQuery = !normalized || [item.title, item.category, item.level, item.id].join(' ').toLowerCase().includes(normalized);
      return matchesTrack && matchesQuery;
    }).sort((a, b) => Number(Boolean(procedureVideoFor(b))) - Number(Boolean(procedureVideoFor(a))));
  }, [track, query]);
  const playProcedureVideo = video => {
    if (!video) return;
    if (getVideoEmbedUrl(video) || getDirectVideoUrl(video)) onOpenVideo(video);
  };
  return <div className="procedures-screen">
    <header className="procedures-hero">
      <div className="procedures-hero-top"><div className="procedures-greeting"><span>Welcome to</span><h1>NursePro</h1></div>
      <button className="procedures-header-icon" aria-label="Ask Nursepro" onClick={onOpenAsk}><MessageCircle size={19}/></button></div>
      <label className="procedures-search"><Search size={19}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search procedures" aria-label="Search procedures"/>{query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={16}/></button>}</label>
    </header>
      <div className="procedures-list-section">
        <div className="procedures-section-heading"><div><h2>Procedures</h2></div><small>{filtered.length} topics</small></div>
        <div className="procedures-filter-pills" role="tablist" aria-label="Procedure category">
          {['All', 'Basic', 'Advanced'].map(value => <button key={value} role="tab" aria-selected={track === value} className={track === value ? 'active' : ''} onClick={() => { setTrack(value); setLevel(value === 'Advanced' ? 'Advanced' : 'Basic'); }}>{value}</button>)}
        </div>
        <div className="procedures-card-list">
          {filtered.map(item => {
            const video = procedureVideoFor(item);
            const thumbnail = procedureVideoThumbnail(video);
            return <article className="procedure-list-card" key={item.id}>
              {video && <button className="procedure-thumb-frame" onClick={() => playProcedureVideo(video)} aria-label={'Play video for ' + item.title}>
                <span className="procedure-thumb-button">
                  {thumbnail ? <img src={thumbnail} alt="" loading="lazy" onError={event => { event.currentTarget.style.display = 'none'; event.currentTarget.nextElementSibling?.classList.remove('is-hidden'); }}/> : null}
                  <span className={'procedure-thumb-placeholder ' + (thumbnail ? 'is-hidden' : '')}><Play size={22} fill="currentColor"/></span>
                  <span className="procedure-thumb-play"><Play size={13} fill="currentColor"/></span>
                </span>
              </button>}
              <button className="procedure-list-main" onClick={() => onOpenProcedure(item)} aria-label={'Open ' + sentenceCaseProcedureTitle(item.title)}>
                <span className="procedure-list-copy">
                  <strong>{sentenceCaseProcedureTitle(item.title)}</strong>
                  <span className="procedure-list-meta">{item.level} <i/> {item.category}</span>
                </span>
              </button>
            </article>;
          })}
        </div>
        {!filtered.length && <div className="empty-state"><Search size={24}/><h3>No matching procedures</h3><p>Try another search or change the filters.</p><button className="text-btn" onClick={() => { setQuery(''); setTrack('All'); }}>Clear filters</button></div>}
      </div>
  </div>;
}
function QuizScreen({ level, setLevel, approvedQuestionsForLocation, approvedProceduresForLocation }) {
  const [progress, setProgress] = useState(() => normalizeQuizProgress(readStorage('nursepro:quiz-progress', {})));
  const [dailyResult, setDailyResult] = useState(() => readStorage('nursepro:daily-challenge', {}));
  const [session, setSession] = useState(null);
  const [selected, setSelected] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState('all');
  const todayKey = new Date().toISOString().slice(0, 10);
  const questionsForTrack = approvedQuestionsForLocation.filter(question => question.track === level);
  const completed = progress[level] || {};
  const getLevelQuestions = levelNumber => questionsForTrack.filter(question => question.level === levelNumber).slice(0, 10);
  const { completedCount, percent, unlockedLevel, score, total } = getQuizTrackStats(progress, level);
  const dailyChallengeQuestions = useMemo(() => {
    const basic = approvedQuestionsForLocation.filter(question => question.track === 'Basic');
    const advanced = approvedQuestionsForLocation.filter(question => question.track === 'Advanced');
    const seed = Number(todayKey.replace(/-/g, ''));
    const takeRotated = (items, count, offset) => {
      if (!items.length) return [];
      const startAt = offset % items.length;
      return Array.from({ length: Math.min(count, items.length) }, (_, index) => items[(startAt + index) % items.length]);
    };
    return [
      ...takeRotated(basic, 5, seed),
      ...takeRotated(advanced, 5, seed * 3)
    ];
  }, [approvedQuestionsForLocation, todayKey]);
  const levels = Array.from({ length: 10 }, (_, index) => {
    const number = index + 1;
    const questions = getLevelQuestions(number);
    const result = completed[number];
    const unlocked = number <= unlockedLevel;
    const linkedTopics = [...new Set(questions.map(question =>
      approvedProceduresForLocation.find(procedure => procedure.id === question.procedureId)?.title
    ).filter(Boolean))];
    return {
      id: number,
      title: 'Level ' + number,
      subtitle: linkedTopics.slice(0, 3).map(sentenceCaseProcedureTitle).join(' · ') || (level === 'Basic' ? 'Core nursing knowledge and practical skills' : 'Advanced nursing practice and clinical decisions'),
      questions: questions.length,
      difficulty: level,
      status: result ? 'completed' : unlocked && questions.length === 10 ? 'current' : 'locked',
      scorePercent: result ? Math.round((result.score / result.total) * 100) : null,
      scoreFraction: result ? result.score + '/' + result.total : ''
    };
  });
  const filteredLevels = levels.filter(item => {
    const haystack = [item.title, item.subtitle, item.difficulty, 'level ' + item.id].join(' ').toLowerCase();
    const matchesQuery = !query.trim() || haystack.includes(query.trim().toLowerCase());
    const matchesFilter = levelFilter === 'all' ||
      (levelFilter === 'completed' && item.status === 'completed') ||
      (levelFilter === 'available' && item.status === 'current') ||
      (levelFilter === 'locked' && item.status === 'locked');
    return matchesQuery && matchesFilter;
  });
  const startLevel = levelNumber => {
    const questions = getLevelQuestions(levelNumber);
    if (levelNumber > unlockedLevel || questions.length !== 10) return;
    setSession({ level: levelNumber, track: level, mode: 'level', questions, index: 0, score: 0, answers: [] });
    setSelected(null); setShowExplanation(false);
  };
  const startDailyChallenge = () => {
    if (dailyChallengeQuestions.length !== 10) return;
    setSession({ level: 'Daily', track: 'Mixed', mode: 'daily', questions: dailyChallengeQuestions, index: 0, score: 0, answers: [] });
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
      if (session.mode === 'daily') {
        const saved = { ...result, date: todayKey };
        setDailyResult(saved); writeStorage('nursepro:daily-challenge', saved);
      } else {
        const updated = recordQuizLevelResult(progress, session.track, session.level, result);
        setProgress(updated); writeStorage('nursepro:quiz-progress', updated);
      }
      setSession(null); setSelected(null); setShowExplanation(false);
    } else { setSession(old => ({ ...old, index: old.index + 1 })); setSelected(null); setShowExplanation(false); }
  };
  const resetTrack = () => {
    const updated = resetQuizTrack(progress, level);
    setProgress(updated); writeStorage('nursepro:quiz-progress', updated);
    setSession(null); setSelected(null); setShowExplanation(false);
  };
  const dailyCompletedToday = dailyResult.date === todayKey;
  return <div className="quiz-home">
    {session ? <section className="quiz-session">
      <div className="quiz-session-top"><button className="back-link" onClick={() => setSession(null)}><ArrowLeft size={15}/> Exit quiz</button><span>{session.mode === 'daily' ? 'DAILY CHALLENGE' : 'LEVEL ' + session.level} · QUESTION {session.index + 1}/{session.questions.length}</span></div>
      <div className="quiz-progress-track" role="progressbar" aria-label="Quiz question progress" aria-valuemin={1} aria-valuemax={session.questions.length} aria-valuenow={session.index + 1}><span style={{ width: ((session.index + 1) / session.questions.length * 100) + '%' }}/></div>
      <h2>{session.questions[session.index].stem}</h2>
      <div className="quiz-options">{session.questions[session.index].options.map(option => {
        const correct = option.id === session.questions[session.index].correctOptionId;
        const chosen = selected === option.id;
        return <button key={option.id} disabled={!!selected} className={showExplanation && correct ? 'correct' : showExplanation && chosen ? 'incorrect' : ''} onClick={() => answer(option.id)}><span>{option.id.toUpperCase()}</span>{option.text}{showExplanation && correct && <CheckCircle2 size={18}/>}</button>;
      })}</div>
      {showExplanation && <div className="quiz-explanation" role="status" aria-live="polite"><strong>{selected === session.questions[session.index].correctOptionId ? 'Correct answer' : 'Review this answer'}</strong><p>{session.questions[session.index].explanation}</p></div>}
      <button className="primary-btn" disabled={!selected} onClick={next}>{session.index === session.questions.length - 1 ? 'Finish challenge' : 'Next question'} <ArrowRight size={16}/></button>
    </section> : <>
      <header className="quiz-reference-header">
        <div className="quiz-reference-inner">
          <div className="quiz-reference-title"><h1>Quizzes</h1></div>
          <div className="quiz-track-switch"><TrackSwitch value={level} onChange={value => { setLevel(value); setSession(null); setSelected(null); setShowExplanation(false); }}/></div>
          <div className="quiz-reference-stats" aria-label="Quiz progress summary">
            <span><Trophy size={14}/> {completedCount}/10 levels</span><i/>
            <span>{score}/{total} correct</span><i/>
            <span>{percent}% accuracy</span>
          </div>
          <div className="quiz-reference-tools">
            <label className="quiz-reference-search"><Search size={16}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search quiz levels, topics..." aria-label="Search quiz levels"/>{query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search"><X size={14}/></button>}</label>
            <label className="quiz-reference-filter" aria-label="Filter levels"><SlidersHorizontal size={17}/><select value={levelFilter} onChange={event => setLevelFilter(event.target.value)} aria-label="Filter levels"><option value="all">All</option><option value="available">Available</option><option value="completed">Completed</option><option value="locked">Locked</option></select></label>
          </div>
        </div>
      </header>
      <section className="quiz-level-browser">
        <article className="quiz-reference-daily">
          <div className="quiz-reference-daily-copy">
            <p className="quiz-reference-kicker">DAILY CHALLENGE</p>
            <h2>Clinical Knowledge Mix</h2>
            <p>10 nursing questions · 5 Basic · 5 Advanced</p>
            <div className="quiz-reference-daily-actions">
              <button type="button" disabled={dailyChallengeQuestions.length !== 10} onClick={startDailyChallenge}>{dailyCompletedToday ? 'Replay challenge' : 'Take Challenge'} <ArrowRight size={14}/></button>
              <small>{dailyCompletedToday ? 'Completed today · ' + dailyResult.score + '/' + dailyResult.total + ' correct' : 'A new mixed set each day'}</small>
            </div>
          </div>
          <div className="quiz-reference-daily-art"><Award size={38}/></div>
        </article>
        <div className="quiz-level-heading"><div><h2>Levels</h2><p>Complete each level to unlock the next.</p></div><span>{completedCount} / 10 completed</span></div>
        <div className="quiz-level-list">
          {filteredLevels.map(item => {
            const isCompleted = item.status === 'completed';
            const isCurrent = item.status === 'current';
            return <article key={item.id} className={'quiz-reference-level ' + (isCompleted ? 'is-completed' : isCurrent ? 'is-current' : 'is-locked')}>
              <div className="quiz-reference-level-main">
                <div className="quiz-level-status-icon">{isCompleted ? <CheckCircle2 size={20}/> : isCurrent ? <Sparkles size={19}/> : <LockKeyhole size={17}/>}</div>
                <div className="quiz-level-copy">
                  <h3>{item.title}</h3><p>{item.subtitle}</p>
                  <small>{item.questions} Questions · {item.difficulty}</small>
                  <span className="quiz-level-state">{isCompleted ? 'Completed' : isCurrent ? 'In Progress' : 'Locked'}</span>
                </div>
              </div>
              <div className="quiz-level-action">
                {isCompleted ? <><small>Score</small><strong>{item.scorePercent}%</strong><small>({item.scoreFraction})</small><button type="button" onClick={() => startLevel(item.id)}><RotateCcw size={13}/> Replay</button></> :
                  isCurrent ? <button type="button" onClick={() => startLevel(item.id)}><Play size={14} fill="currentColor"/> Start</button> :
                  <span className="quiz-locked-label"><LockKeyhole size={13}/> Locked</span>}
              </div>
            </article>;
          })}
          {!filteredLevels.length && <div className="quiz-level-empty"><Search size={22}/><strong>No matching levels</strong><span>Try another search or filter.</span><button type="button" onClick={() => { setQuery(''); setLevelFilter('all'); }}>Clear filters</button></div>}
        </div>
        {completedCount > 0 && <button className="text-btn reset-progress" onClick={resetTrack}><RotateCcw size={14}/> Reset {level.toLowerCase()} progress</button>}
        <p className="quiz-content-note">Each level contains 10 questions. Questions are drawn from the Nursepro nursing learning bank; follow current clinical guidance, local policy and supervised competency requirements.</p>
      </section>
    </>}
  </div>;
}

function MoreScreen({ saved, onOpenProcedure, videoHistoryItems, onOpenVideo, preferences, onPreferenceChange, theme, onThemeChange, initialSection = '' }) {
  const [expanded, setExpanded] = useState(initialSection);
  useEffect(() => { if (initialSection) setExpanded(initialSection); }, [initialSection]);
  const [aboutDetail, setAboutDetail] = useState('');
  const [faqOpen, setFaqOpen] = useState(0);
  const [reportType, setReportType] = useState('App error');
  const [reportDetails, setReportDetails] = useState('');
  const [reportEmail, setReportEmail] = useState('');
  const [reportNotice, setReportNotice] = useState('');
  const [reminder, setReminder] = useState(() => {
    const storedValue = readStorage('nursepro:study-reminder', {});
    const stored = storedValue && typeof storedValue === 'object' && !Array.isArray(storedValue) ? storedValue : {};
    return { enabled: Boolean(stored.enabled), time: /^([01]\\d|2[0-3]):[0-5]\\d$/.test(stored.time || '') ? stored.time : '20:00', lastShown: stored.lastShown || '' };
  });
  const [reminderNotice, setReminderNotice] = useState('');
  const [showCertificate, setShowCertificate] = useState('');
  const privacyText = 'Nursepro stores bookmarks, accessibility preferences, quiz progress, study reminder preferences and video watch history locally on this device. The current app does not require an account. Support reports are prepared in your email app; nothing is sent until you choose to send the message. Clearing app data may remove locally stored progress.';
  const termsText = 'Use Nursepro for education and revision only. Follow applicable local laws, nursing-regulator requirements, institutional policies and supervision arrangements. Do not use app content as the sole basis for patient care, diagnosis, prescribing or independent performance of a procedure. Always confirm current clinical guidance, local policy, patient-specific orders, device instructions and professional scope before practice.';
  const quizProgress = normalizeQuizProgress(readStorage('nursepro:quiz-progress', {}));
  const basicStats = getQuizTrackStats(quizProgress, 'Basic');
  const advancedStats = getQuizTrackStats(quizProgress, 'Advanced');
  const savedItems = readCatalogue.filter(item => saved.includes(item.id));
  const sections = [
    { heading: 'ABOUT & SETTINGS', items: [
      { id: 'about', icon: Info, title: 'About App', subtitle: 'Developer and app information' },
      { id: 'settings', icon: Settings, title: 'App Settings', subtitle: 'Theme, display and accessibility' }
    ]},
    { heading: 'LEARNING TOOLS', items: [
      { id: 'saved', icon: Bookmark, title: 'Bookmarks & Saved', subtitle: saved.length + ' saved procedures' },
      { id: 'certificates', icon: Award, title: 'Certificates & Achievements', subtitle: (basicStats.completedCount + advancedStats.completedCount) + ' of 20 quiz levels completed' },
      { id: 'reminders', icon: CalendarClock, title: 'Study Reminders', subtitle: reminder.enabled ? 'Daily reminder · ' + reminder.time : 'Set a daily study reminder' },
      { id: 'history', icon: Clock3, title: 'Watch History', subtitle: videoHistoryItems.length + ' videos in your history' }
    ]},
    { heading: 'SUPPORT', items: [
      { id: 'privacy', icon: ShieldCheck, title: 'Privacy Policy & Terms', subtitle: 'Privacy, data handling and terms of use' },
      { id: 'help', icon: CircleHelp, title: 'Help Center', subtitle: 'Contact support for assistance' },
      { id: 'faq', icon: MessageCircle, title: 'Frequently Asked Questions', subtitle: 'Answers to common questions' },
      { id: 'feedback', icon: Send, title: 'Send Feedback', subtitle: 'Report an issue or suggest an improvement' }
    ]}
  ];  const toggle = id => { setExpanded(current => current === id ? '' : id); setAboutDetail(''); setShowCertificate(''); };
  const submitReport = event => {
    event.preventDefault();
    const details = reportDetails.trim();
    if (!details) { setReportNotice('Please describe the issue or feedback before continuing.'); return; }
    const subject = encodeURIComponent(`Nursepro ${reportType}`);
    const body = encodeURIComponent(`Report type: ${reportType}\\nReply email: ${reportEmail.trim() || 'Not provided'}\\nApp version: 0.1.0\\n\\nDetails:\\n${details}\\n\\nPlease do not include patient-identifiable or confidential clinical information.`);
    void openExternalLink(`mailto:felixbliss1@gmail.com?subject=${subject}&body=${body}`);
    setReportNotice('Your email app should open with the report prepared. Review it and press Send to submit it to Bliss Innovation.');
  };
  const saveReminder = next => {
    setReminder(next);
    writeStorage('nursepro:study-reminder', next);
  };
  const enableReminder = async () => {
    if (!reminder.enabled && typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'default') {
      try {
        const permission = await Notification.requestPermission();
        setReminderNotice(permission === 'granted' ? 'Notifications allowed. Your reminder is active while Nursepro is open.' : 'Notification permission was not granted. Your reminder preference is still saved.');
      } catch { setReminderNotice('This device did not allow notification permission. Your reminder preference is still saved.'); }
    } else {
      setReminderNotice('Reminder preference saved. Notifications can appear while Nursepro is open; background alerts depend on device support.');
    }
    saveReminder({ ...reminder, enabled: !reminder.enabled });
  };
  useEffect(() => {
    if (!reminder.enabled) return undefined;
    const checkReminder = () => {
      const now = new Date();
      const today = now.toISOString().slice(0, 10);
      const current = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
      if (current !== reminder.time || reminder.lastShown === today) return;
      if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
        try { new Notification('Nursepro study reminder', { body: 'A few minutes of nursing revision today can keep your knowledge fresh.' }); } catch { /* Notification display is device-controlled. */ }
      }
      const next = { ...reminder, lastShown: today };
      setReminder(next);
      writeStorage('nursepro:study-reminder', next);
    };
    const timer = window.setInterval(checkReminder, 30000);
    checkReminder();
    return () => window.clearInterval(timer);
  }, [reminder.enabled, reminder.time, reminder.lastShown]);
  const faqs = [
    { q: 'How do I play the nursing videos?', a: 'Open the Video tab and swipe up or down to move between available videos. YouTube videos play inside Nursepro. If a video is interrupted, return to it from Watch History when playback progress has been saved.' },
    { q: 'Where are my saved procedures?', a: 'Open More → Bookmarks & Saved. You can also bookmark or remove a procedure from its detail page in Learning.' },
    { q: 'How does quiz progress work?', a: 'Basic and Advanced quizzes each have 10 levels. Complete the available level to record your score and unlock the next level. Progress is stored on this device.' },
    { q: 'Where can I find videos I watched?', a: 'Open More → Watch History. Videos with saved playback progress and completed videos are listed there. Select one to resume or replay it.' },
    { q: 'Can I use Nursepro as a clinical protocol?', a: 'No. Nursepro is an educational revision resource. Always follow current institutional policy, professional scope, patient-specific orders and supervised clinical practice.' },
    { q: 'How do I report a problem or suggest a feature?', a: 'Open More → Send Feedback, complete the form and choose Prepare email report. Your email app opens; review the message and send it yourself.' }
  ];
  const certificates = [
    { track: 'Basic', stats: basicStats, title: 'Basic Nursing Knowledge Certificate' },
    { track: 'Advanced', stats: advancedStats, title: 'Advanced Nursing Knowledge Certificate' }
  ];
  return <div className="more-screen">
    <div className="more-reference-header">
      <div className="more-reference-heading"><div><span className="eyebrow">NURSEPRO</span><h1>{expanded ? (sections.flatMap(section => section.items).find(item => item.id === expanded)?.title || 'More') : 'More'}</h1><p>{expanded ? 'Manage this part of the app.' : 'Your app, learning tools and support.'}</p></div></div>
    </div>
    {expanded && <button className="more-back-button" type="button" onClick={() => { setExpanded(''); setAboutDetail(''); setShowCertificate(''); }}><ArrowLeft size={17}/> Back to More</button>}
    {!expanded && <div className="more-menu-groups">{sections.map(section => <section className="more-menu-group" key={section.heading}><h2>{section.heading}</h2><div className="more-menu-card">{section.items.map(item => { const Icon = item.icon; return <button className="more-menu-item" type="button" key={item.id} onClick={() => toggle(item.id)}><span className="more-menu-icon"><Icon size={19}/></span><span className="more-menu-copy"><strong>{item.title}</strong>{item.subtitle && <small>{item.subtitle}</small>}</span><ChevronRight size={18} className="more-menu-chevron"/></button>; })}</div></section>)}</div>}
    {expanded === 'about' && <section className="more-detail-panel about-panel"><p>Nursepro is a practical nursing-procedure learning companion designed to support structured revision and skills development. It is an educational resource, not a substitute for supervised practice, clinical judgment or institutional policy.</p><div className="about-meta"><span>Developer</span><strong>Bliss Innovation</strong></div><div className="about-meta"><span>App version</span><strong>0.1.0</strong></div><div className="about-meta"><span>Support</span><strong>felixbliss1@gmail.com</strong></div><div className="about-legal-links"><button type="button" onClick={() => setAboutDetail(current => current === 'privacy' ? '' : 'privacy')} aria-expanded={aboutDetail === 'privacy'}>Privacy & data <ChevronRight size={15}/></button>{aboutDetail === 'privacy' && <p>{privacyText} <a href="/privacy.html">Read the full privacy policy</a>.</p>}<button type="button" onClick={() => setAboutDetail(current => current === 'terms' ? '' : 'terms')} aria-expanded={aboutDetail === 'terms'}>Terms of use <ChevronRight size={15}/></button>{aboutDetail === 'terms' && <p>{termsText} <a href="/terms.html">Read the full terms of use</a>.</p>}</div></section>}
    {expanded === 'settings' && <div className="settings-panel"><label className="setting-row"><span><strong>Theme</strong><small>Follow device, or choose light/dark mode</small></span><select value={theme} onChange={event => onThemeChange(event.target.value)}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></label><label className="setting-row"><span><strong>Large text</strong><small>Increase reading size across the app</small></span><input type="checkbox" checked={preferences.largeText} onChange={event => onPreferenceChange('largeText', event.target.checked)}/></label><label className="setting-row"><span><strong>Reduce motion</strong><small>Limit non-essential interface movement</small></span><input type="checkbox" checked={preferences.reduceMotion} onChange={event => onPreferenceChange('reduceMotion', event.target.checked)}/></label><label className="setting-row"><span><strong>High contrast</strong><small>Strengthen text and interface contrast</small></span><input type="checkbox" checked={preferences.highContrast} onChange={event => onPreferenceChange('highContrast', event.target.checked)}/></label></div>}
    {expanded === 'saved' && <section className="saved-library"><div className="section-heading"><div><span className="eyebrow">YOUR LIBRARY</span><h2>Bookmarks & Saved</h2></div><span className="muted">{saved.length} saved</span></div>{savedItems.length ? savedItems.map(item => <button type="button" key={item.id} onClick={() => onOpenProcedure(item)}><span>{sentenceCaseProcedureTitle(item.title)}</span><ChevronRight size={15}/></button>) : <p>Tap the bookmark icon on any procedure in Learning to save it here.</p>}</section>}
    {expanded === 'certificates' && <section className="more-detail-panel achievement-panel"><div className="achievement-overview"><Award size={28}/><div><strong>{basicStats.completedCount + advancedStats.completedCount} / 20</strong><span>quiz levels completed</span></div></div>{certificates.map(certificate => <article className="certificate-track" key={certificate.track}><div><strong>{certificate.track} track</strong><small>{certificate.stats.completedCount}/10 levels · {certificate.stats.percent}% accuracy</small></div>{certificate.stats.completedCount === 10 ? <button type="button" onClick={() => setShowCertificate(certificate.track)}>View certificate</button> : <span>{10 - certificate.stats.completedCount} levels remaining</span>}</article>)}{showCertificate && <div className="certificate-print-area"><div className="certificate-paper"><span> NURSEPRO · BLISS INNOVATION </span><Award size={38}/><h2>Certificate of Completion</h2><p>This certifies successful completion of the</p><h3>{showCertificate} Nursing Knowledge Track</h3><p>All 10 quiz levels completed</p><small>Issued locally by Nursepro · {new Date().toLocaleDateString()}</small></div><button type="button" className="primary-btn" onClick={() => window.print()}>Print / Save as PDF</button><button type="button" className="text-action" onClick={() => setShowCertificate('')}>Close certificate</button></div>}</section>}
    {expanded === 'reminders' && <section className="more-detail-panel reminder-panel"><div className="reminder-toggle-row"><span><strong>Daily study reminder</strong><small>Choose a time to prompt your revision.</small></span><input type="checkbox" checked={reminder.enabled} onChange={enableReminder}/></div><label className="setting-row"><span><strong>Reminder time</strong><small>Uses this device's local time</small></span><input type="time" value={reminder.time} onChange={event => { const next = { ...reminder, time: event.target.value }; saveReminder(next); }}/></label><p className="support-privacy">Reminder preferences are saved on this device. While Nursepro is open, the app can show a notification if this device grants permission. Background notifications when the app is closed require native notification support.</p>{reminderNotice && <p className="support-notice" role="status">{reminderNotice}</p>}</section>}
    {expanded === 'history' && <section className="saved-library video-history"><div className="section-heading"><div><span className="eyebrow">YOUR LEARNING</span><h2>Watch History</h2></div><span className="muted">{videoHistoryItems.length} videos</span></div>{videoHistoryItems.length ? videoHistoryItems.map(video => <button type="button" key={video.id} onClick={() => onOpenVideo(video)}><span>{video.procedure?.title || video.title}<small>{video.completed ? 'Completed' : 'In progress' + (video.progressLabel ? ' · ' + video.progressLabel : '')} · {video.track}</small></span><ChevronRight size={15}/></button>) : <p>Videos you watch or start will appear here. Select a video to resume it inside Nursepro.</p>}</section>}
    {expanded === 'help' && <section className="more-detail-panel help-center-panel"><h2>Help Center</h2><p>Need help using Nursepro? Browse the Frequently Asked Questions or contact our support team by email.</p><div className="help-contact-card"><strong>Contact Nursepro Support</strong><p>Describe what you need help with and include your device model if relevant. Please do not send patient-identifiable or confidential clinical information.</p><a href="mailto:felixbliss1@gmail.com?subject=Nursepro%20Support%20Request"><Send size={16}/> Email felixbliss1@gmail.com</a></div><button type="button" className="help-faq-link" onClick={() => setExpanded('faq')}>Open Frequently Asked Questions <ChevronRight size={16}/></button></section>}
    {expanded === 'faq' && <section className="more-detail-panel faq-panel"><h2>Frequently Asked Questions</h2><p>Quick answers about using Nursepro.</p>{faqs.map((faq,index) => <article className="faq-item" key={faq.q}><button type="button" aria-expanded={faqOpen === index} onClick={() => setFaqOpen(current => current === index ? -1 : index)}><strong>{faq.q}</strong><ChevronDown size={17}/></button>{faqOpen === index && <p>{faq.a}</p>}</article>)}<p className="support-email">Still need help? <a href="mailto:felixbliss1@gmail.com?subject=Nursepro%20FAQ%20Enquiry">Contact Nursepro Support</a>.</p></section>}
    {expanded === 'feedback' && <section className="support-panel"><div className="section-heading"><div><span className="eyebrow">BLISS INNOVATION</span><h2>Send Feedback</h2></div></div><p>Report an app error, suggest an improvement or ask for help. Your email app opens with the report prepared; it is only sent when you press Send.</p><form className="support-form" onSubmit={submitReport}><label>What would you like to report?<select value={reportType} onChange={event => setReportType(event.target.value)}><option>App error</option><option>Content correction</option><option>Suggestion</option><option>General support</option></select></label><label>Your email (optional)<input type="email" value={reportEmail} onChange={event => setReportEmail(event.target.value)} placeholder="Where we can reply"/></label><label>Describe the issue or feedback<textarea value={reportDetails} onChange={event => { setReportDetails(event.target.value); setReportNotice(''); }} rows={4} required placeholder="Tell us what happened, what you expected, and the steps to reproduce it..."/></label><p className="support-privacy">Do not include patient names, hospital numbers, photographs or other confidential clinical information.</p><button className="primary-btn" type="submit"><Send size={15}/> Prepare email report</button>{reportNotice && <p className="support-notice" role="status">{reportNotice}</p>}</form><p className="support-email">Email: <a href="mailto:felixbliss1@gmail.com">felixbliss1@gmail.com</a></p></section>}
    {expanded === 'privacy' && <section className="more-detail-panel about-panel"><h2>Privacy Policy & Terms</h2><h3>Privacy & data</h3><p>{privacyText}</p><p><a href="/privacy.html">Open full privacy policy</a></p><h3>Terms of use</h3><p>{termsText}</p><p><a href="/terms.html">Open full terms of use</a></p></section>}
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
    return { completed: stored?.completed && typeof stored.completed === 'object' ? stored.completed : {}, lastWatched: stored?.lastWatched && typeof stored.lastWatched === 'object' ? stored.lastWatched : {}, positions: stored?.positions && typeof stored.positions === 'object' ? stored.positions : {}, durations: stored?.durations && typeof stored.durations === 'object' ? stored.durations : {} };
  });
  const completedVideoItems = useMemo(() => embeddableVideosForLocation.filter(video => videoProgress.completed[video.id]).map(video => ({
    ...video,
    procedure: approvedProceduresForLocation.find(item => item.id === video.procedureId) || null
  })).sort((a, b) => String(videoProgress.completed[b.id]).localeCompare(String(videoProgress.completed[a.id]))), [videoProgress.completed]);
  const videoHistoryItems = useMemo(() => embeddableVideosForLocation.filter(video => videoProgress.completed[video.id] || (videoProgress.positions[video.id] > 0)).map(video => {
    const completed = Boolean(videoProgress.completed[video.id]);
    const position = Number(videoProgress.positions[video.id] || 0);
    const duration = Number(videoProgress.durations?.[video.id] || 0);
    const formatTime = seconds => Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
    return { ...video, completed, progressLabel: duration > 0 ? formatTime(position) + ' / ' + formatTime(duration) : position > 0 ? formatTime(position) + ' watched' : '', procedure: approvedProceduresForLocation.find(item => item.id === (video.procedureIds?.[0] || video.procedureId)) || null };
  }).sort((a, b) => {
    const aTime = videoProgress.completed[a.id] || videoProgress.lastWatched?.[a.id] || '';
    const bTime = videoProgress.completed[b.id] || videoProgress.lastWatched?.[b.id] || '';
    return String(bTime).localeCompare(String(aTime));
  }), [videoProgress, embeddableVideosForLocation, approvedProceduresForLocation]);
  const completeVideo = id => setVideoProgress(old => {
    const positions = { ...old.positions };
    delete positions[id];
    const durations = { ...(old.durations || {}) }; delete durations[id];
    const timestamp = new Date().toISOString();
    return { durations, completed: { ...old.completed, [id]: timestamp }, lastWatched: { ...(old.lastWatched || {}), [id]: timestamp }, positions };
  });
  const saveVideoPosition = (id, seconds, duration) => setVideoProgress(old => {
    if (old.completed[id] || !Number.isFinite(seconds) || seconds < 1) return old;
    return { ...old, lastWatched: { ...(old.lastWatched || {}), [id]: new Date().toISOString() }, positions: { ...old.positions, [id]: seconds }, durations: { ...(old.durations || {}), ...(Number.isFinite(duration) && duration > 0 ? { [id]: duration } : {}) } };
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
        {videoSearch ? <VideoSearchScreen videos={embeddableVideosForLocation.filter(video => getVideoEmbedUrl(video) || getDirectVideoUrl(video)).map(video => ({ ...video, procedure: approvedProceduresForLocation.find(item => item.id === (video.procedureIds?.[0] || video.procedureId)) || null }))} onSelect={openVideo} onBack={() => setVideoSearch(false)}/> :
          detail ? <DetailView item={detail} onBack={() => setDetail(null)} saved={saved.includes(detail.id)} onSave={toggleSave} approvedProceduresForLocation={approvedProceduresForLocation} onOpenVideo={openVideo} onNavigate={openProcedure}/> :
          tab === 'video' ? <VideoScreen level={level} setLevel={setLevel} onOpenProcedure={openProcedure} onSearch={() => setVideoSearch(true)} embeddableVideosForLocation={embeddableVideosForLocation} approvedProceduresForLocation={approvedProceduresForLocation} completedVideos={videoProgress.completed} onVideoComplete={completeVideo} onVideoProgress={saveVideoPosition} videoRequestId={videoRequestId} onVideoRequestConsumed={() => setVideoRequestId(null)} resumePositions={videoProgress.positions} theme={theme}/> :
          tab === 'read' ? <ReadScreen level={level} setLevel={setLevel} onOpenProcedure={openProcedure} onOpenVideo={openVideo} saved={saved} onSave={toggleSave} onOpenAsk={() => setAssistant(true)}/> 
          : tab === 'quiz' ? <QuizScreen level={level} setLevel={setLevel} approvedQuestionsForLocation={approvedQuestionsForLocation} approvedProceduresForLocation={approvedProceduresForLocation}/> :
          tab === 'more' ? <MoreScreen key="more-screen" saved={saved} onOpenProcedure={openProcedure} videoHistoryItems={videoHistoryItems} onOpenVideo={openVideo} preferences={preferences} onPreferenceChange={updatePreference} theme={theme} onThemeChange={setTheme} initialSection={aboutOpen ? 'about' : ''}/> :
          <VideoScreen level={level} setLevel={setLevel} onOpenProcedure={openProcedure} onSearch={() => setVideoSearch(true)} embeddableVideosForLocation={embeddableVideosForLocation} approvedProceduresForLocation={approvedProceduresForLocation} completedVideos={videoProgress.completed} onVideoComplete={completeVideo} onVideoProgress={saveVideoPosition} videoRequestId={videoRequestId} onVideoRequestConsumed={() => setVideoRequestId(null)} resumePositions={videoProgress.positions} theme={theme}/>}
      </main>
    </main>
    <nav className="mobile-nav" aria-label="Main navigation">{navItems.map(item => { const Icon = item.icon; return <button key={item.id} className={tab === item.id && !videoSearch ? 'active' : ''} aria-current={tab === item.id && !videoSearch ? 'page' : undefined} onClick={() => { setVideoSearch(false); setAboutOpen(false); changeTab(item.id); }}><Icon size={20}/><span>{item.label}</span></button>; })}</nav>
    {assistant && <Assistant onClose={() => setAssistant(false)} onOpenProcedure={openProcedure} approvedProceduresForLocation={approvedProceduresForLocation}/>}
  </div>;
}
