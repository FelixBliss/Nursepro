import React, { useEffect, useMemo, useState } from 'react';
import { Activity, ArrowLeft, ArrowRight, Bandage, BookOpen, Bookmark, Check, ChevronDown, ChevronRight, CircleHelp, Clock3, FileText, HeartPulse, Info, Menu, Play, Search, Send, Settings, ShieldCheck, Sparkles, Syringe, Video, X, LockKeyhole, ExternalLink, RotateCcw, CheckCircle2 } from 'lucide-react';
import { procedures } from './data';
import { filterProcedures, findProcedureMatch } from './catalogue';
import { sourceRegistry, governedProcedures, governedQuestions, governedVideos } from './content/registry.js';
import { isPublishableProcedure, isPublishableQuestion, isPublishableVideo } from './content/schema.js';
import { jurisdictionProfiles, getJurisdictionProfile } from './content/jurisdictions.js';
import { getSubregionsForJurisdiction } from './content/subregions.js';
import { videoResourceCandidates } from './content/video-resources.js';
import { learningProcedures, learningQuestions } from './content/learning-content.js';

const navItems = [
  { id: 'video', label: 'Video', icon: Video },
  { id: 'read', label: 'Read', icon: BookOpen },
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
        const items = (Array.isArray(values) ? values : [values]).filter(Boolean);
        const List = heading === 'Step-by-step procedure' ? 'ol' : 'ul';
        return <section className="content-panel detail-content-section" key={heading}>
          <h2>{heading}</h2>
          <List>{items.map((value, index) => <li key={index}>{typeof value === 'string' ? value : value.text || JSON.stringify(value)}</li>)}</List>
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
      {approved.sources?.length > 0 && <section className="content-panel detail-content-section"><h2>References</h2><ul>{approved.sources.map(source => <li key={source.id}><a href={source.url} target="_blank" rel="noreferrer">{source.title} <ExternalLink size={12}/></a><p>{source.organization}</p></li>)}</ul></section>}
    </> : <section className="content-panel">
      <div className="review-notice"><Info size={19}/><div><strong>Detailed procedure guide not yet populated</strong><p>This procedure is listed in the catalogue. Its purpose, equipment, step-by-step instructions and safety precautions are still being added.</p></div></div>
      {approved?.learningOutcomes?.length > 0 && <><h2>Learning outcomes</h2><ul>{approved.learningOutcomes.map((outcome, index) => <li key={index}>{outcome}</li>)}</ul></>}
    </section>}
  </div>;
}

function VideoScreen({ level, setLevel, onOpenProcedure, approvedVideosForLocation, approvedProceduresForLocation }) {
  const items = approvedVideosForLocation.filter(video => video.track === level);
  const resourceCandidates = videoResourceCandidates.filter(resource => resource.track === level);
  const [active, setActive] = useState(0);
  useEffect(() => setActive(0), [level]);
  return <div className="video-screen">
    <div className="page-top video-top"><div><span className="eyebrow">WATCH & LEARN</span><h1>Procedure videos</h1><p>Practical demonstrations and supplementary nursing skills resources.</p></div><div className="video-top-icon"><Video size={21}/></div></div>
    <TrackSwitch value={level} onChange={setLevel} className="video-track-switch"/>
    {items.length ? <div className="video-feed" aria-label={level + ' procedure video feed'}>{items.map((item, index) => {
      const procedure = approvedProceduresForLocation.find(p => p.id === item.procedureId);
      return <article className="video-feed-card" key={item.id} onFocus={() => setActive(index)}>
        <div className="video-player-wrap"><iframe src={item.embedUrl} title={item.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/><span className="video-index">{String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span></div>
        <div className="video-feed-meta"><span className="category-chip">{item.category || procedure?.category}</span><h2>{item.title}</h2><p>{item.description}</p><button className="text-btn" onClick={() => procedure && onOpenProcedure(procedure)}>Read related procedure <ArrowRight size={15}/></button></div>
      </article>;
    })}</div> : <div className="video-empty"><div className="video-empty-art"><div className="video-empty-play"><Play size={30}/></div><span>YOUR PROCEDURE VIDEO FEED</span></div><div className="video-empty-copy"><span className="eyebrow">{level.toUpperCase()} VIDEO LIBRARY</span><h2>External practical resources</h2><p>Publisher video links are listed as supplementary learning resources. Open the original source and check that its technique matches current guidance, the relevant device and your local policy.</p><div className="video-empty-points"><span><ShieldCheck size={15}/> Source-linked</span><span><Play size={15}/> External video</span><span><Info size={15}/> Check local guidance</span></div></div></div>}
    {items.length > 1 && <div className="feed-footer"><span>VIDEO {active + 1} OF {items.length}</span><div className="feed-controls"><button onClick={() => setActive(index => Math.max(0, index - 1))} aria-label="Previous video"><ArrowLeft size={16}/></button><button onClick={() => setActive(index => Math.min(items.length - 1, index + 1))} aria-label="Next video"><ArrowRight size={16}/></button></div></div>}
    {!items.length && resourceCandidates.length > 0 && <section className="video-candidate-section" aria-labelledby="candidate-video-heading">
      <div className="section-heading"><div><span className="eyebrow">EXTERNAL RESOURCE LEADS</span><h2 id="candidate-video-heading">External practical videos</h2></div><span className="review-tag"><ExternalLink size={14}/> Publisher links</span></div>
      <p className="candidate-intro">These links open the original publisher resource. They are supplementary education, not a substitute for supervised competency training or local clinical guidance.</p>
      {resourceCandidates.map(resource => <article className="candidate-video-card" key={resource.id}>
        <div className="candidate-video-icon"><Video size={20}/></div><div className="candidate-video-copy"><span className="eyebrow">{resource.publisher} · {resource.population}</span><h3>{resource.title}</h3><p>{resource.note}</p><a href={resource.url} target="_blank" rel="noreferrer">Open publisher resource <ExternalLink size={13}/></a></div>
        <span className="candidate-status">External resource</span>
      </article>)}
    </section>}
    <p className="video-governance"><Info size={15}/> External video links open the original publisher. Check the technique against current guidance, local policy and the exact device before applying it.</p>
  </div>;
}

function ReadScreen({ level, setLevel, onOpenProcedure, saved, onSave }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const catalogue = readCatalogue.filter(item => item.level === level);
  const categories = ['All', ...new Set(catalogue.map(item => item.category))];
  const filtered = useMemo(() => filterProcedures(readCatalogue, { level, category, query }), [level, category, query]);
  return <div><div className="page-top"><span className="eyebrow">PROCEDURE LIBRARY</span><h1>Read & revise</h1><p>Find structured learning guides for everyday nursing practice.</p></div>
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
  const [progress, setProgress] = useState(() => readStorage('nursepro:quiz-progress', {}));
  const [session, setSession] = useState(null);
  const [selected, setSelected] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const questionsForTrack = approvedQuestionsForLocation.filter(question => question.track === level);
  const completed = progress[level] || {};
  const getLevelQuestions = levelNumber => questionsForTrack.filter(question => question.level === levelNumber).slice(0, 10);
  const completedCount = Object.keys(completed).length;
  const unlockedLevel = Math.min(10, completedCount + 1);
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
      const updated = { ...progress, [level]: { ...completed, [session.level]: result } };
      setProgress(updated); writeStorage('nursepro:quiz-progress', updated); setSession(null); setSelected(null); setShowExplanation(false);
    } else { setSession(old => ({ ...old, index: old.index + 1 })); setSelected(null); setShowExplanation(false); }
  };
  const resetTrack = () => { const updated = { ...progress, [level]: {} }; setProgress(updated); writeStorage('nursepro:quiz-progress', updated); };
  const percent = completedCount ? Math.round(Object.values(completed).reduce((sum, item) => sum + item.score, 0) / Object.values(completed).reduce((sum, item) => sum + item.total, 0) * 100) : 0;
  return <div><div className="page-top"><span className="eyebrow">TEST YOUR KNOWLEDGE</span><h1>Skills quiz</h1><p>Practical, procedure-focused knowledge checks with explanations.</p></div>
    <TrackSwitch value={level} onChange={value => { setLevel(value); setSession(null); setSelected(null); setShowExplanation(false); }}/>
    <div className="quiz-summary"><div className="quiz-summary-icon"><Activity size={22}/></div><div><span className="eyebrow">{level.toUpperCase()} TRACK</span><h2>Your learning path</h2><p>10 levels · 10 questions per level</p></div><div className="progress-ring"><strong>{percent}%</strong></div></div>
    {session ? <section className="quiz-session"><div className="quiz-session-top"><button className="back-link" onClick={() => setSession(null)}><ArrowLeft size={15}/> Exit quiz</button><span>LEVEL {session.level} · QUESTION {session.index + 1}/10</span></div><div className="quiz-progress-track"><span style={{ width: ((session.index + 1) / 10 * 100) + '%' }}/></div><h2>{session.questions[session.index].stem}</h2><div className="quiz-options">{session.questions[session.index].options.map(option => { const correct = option.id === session.questions[session.index].correctOptionId; const chosen = selected === option.id; return <button key={option.id} disabled={!!selected} className={showExplanation && correct ? 'correct' : showExplanation && chosen ? 'incorrect' : ''} onClick={() => answer(option.id)}><span>{option.id.toUpperCase()}</span>{option.text}{showExplanation && correct && <CheckCircle2 size={18}/>}</button>; })}</div>{showExplanation && <div className="quiz-explanation"><strong>{selected === session.questions[session.index].correctOptionId ? 'Correct answer' : 'Review this answer'}</strong><p>{session.questions[session.index].explanation}</p>{session.questions[session.index].sources?.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.title} <ExternalLink size={12}/></a>)}</div>}<button className="primary-btn" disabled={!selected} onClick={next}>{session.index === 9 ? 'Finish level' : 'Next question'} <ArrowRight size={16}/></button></section> : <><div className="section-heading level-heading"><div><span className="eyebrow">YOUR PROGRESS</span><h2>Choose a level</h2></div><span className="muted">{completedCount} / 10 complete</span></div><div className="level-grid">{Array.from({ length: 10 }, (_, index) => { const number = index + 1; const result = completed[number]; const unlocked = number <= unlockedLevel; const hasQuestions = getLevelQuestions(number).length === 10; return <button key={number} className={'level-card ' + (result ? 'level-complete' : unlocked && hasQuestions ? 'level-open' : 'level-locked')} disabled={!unlocked || !hasQuestions} onClick={() => startLevel(number)}><span className="level-number">{String(number).padStart(2, '0')}</span><span className="level-name">Level {number}</span><span className="level-status">{result ? result.score + '/10 correct' : !unlocked ? 'Locked' : hasQuestions ? 'Ready to begin' : 'Questions not loaded'}</span>{result ? <Check size={16}/> : unlocked && hasQuestions ? <ArrowRight size={16}/> : <LockKeyhole size={15}/>}</button>; })}</div><div className="quiz-note"><ShieldCheck size={17}/><span>{approvedQuestions.length ? 'Question bank loaded. Use these items for learning and revision; confirm clinical decisions against current guidance, local policy and your scope of practice.' : 'Question bank is being populated.'}</span></div>{completedCount > 0 && <button className="text-btn reset-progress" onClick={resetTrack}><RotateCcw size={14}/> Reset {level.toLowerCase()} progress</button>}</>}
  </div>;
}

function MoreScreen({ saved, onOpenProcedure, preferences, onPreferenceChange }) {
  const [expanded, setExpanded] = useState('about');
  const [page, setPage] = useState('');
  const rows = [
    { id: 'about', icon: Info, title: 'About Nursepro', detail: 'Nursepro is a practical nursing-procedure learning companion designed to support structured revision and skills development. It is an educational resource, not a substitute for supervised practice, clinical judgment or institutional policy.' },
    { id: 'sources', icon: BookOpen, title: 'Clinical references', detail: 'Source records are tracked with issuing organization, access date and verification status. A source appearing in this list is not automatically approved for clinical teaching.' },
    { id: 'privacy', icon: ShieldCheck, title: 'Privacy & data', detail: 'The current preview stores bookmarks, accessibility preferences and quiz progress locally on this device. It does not require an account. Clearing app data may remove locally stored progress. A production privacy notice must be finalized before release.' },
    { id: 'terms', icon: FileText, title: 'Terms of use', detail: 'Use Nursepro for education and revision only. Follow current local laws, NMC requirements, institutional policies and supervision arrangements. Do not use app content as the sole basis for patient care, diagnosis, prescribing or independent performance of a procedure. Nursepro is an educational reference. Always confirm current clinical guidance, local policy, patient-specific orders, device instructions and professional scope before practice.' },
    { id: 'settings', icon: Settings, title: 'Settings', detail: 'Adjust reading and motion preferences for a more comfortable learning experience.' }
  ];
  const openInfo = id => setExpanded(current => current === id ? '' : id);
  return <div><div className="page-top"><span className="eyebrow">YOUR APP</span><h1>More</h1><p>Information, preferences and clinical governance.</p></div>
    <div className="profile-card"><div className="profile-mark"><Activity size={24}/></div><div><strong>Nursepro</strong><span>Practical nursing skills</span><small>Version 0.1.0 · Preview</small></div><span className="preview-tag">PREVIEW</span></div>
    <div className="more-list">{rows.map(row => { const Icon = row.icon; return <section className="more-row" key={row.id}><button onClick={() => openInfo(row.id)} aria-expanded={expanded === row.id}><span className="more-icon"><Icon size={19}/></span><strong>{row.title}</strong>{expanded === row.id ? <ChevronDown size={17}/> : <ChevronRight size={17}/>}</button>{expanded === row.id && <p>{row.detail}</p>}</section>; })}</div>
    {expanded === 'sources' && <section className="content-panel source-registry"><h2>Source verification register</h2>{sourceRegistry.map(source => <article key={source.id}><div><strong>{source.title}</strong><small>{source.organization}</small><p>{source.notes}</p><a href={source.url} target="_blank" rel="noreferrer">Open source <ExternalLink size={12}/></a></div><span className="source-status">{source.verificationStatus.replace('_', ' ')}</span></article>)}</section>}
    {expanded === 'settings' && <div className="settings-panel"><label className="setting-row"><span><strong>Large text</strong><small>Increase reading size across the app</small></span><input type="checkbox" checked={preferences.largeText} onChange={event => onPreferenceChange('largeText', event.target.checked)}/></label><label className="setting-row"><span><strong>Reduce motion</strong><small>Limit non-essential interface movement</small></span><input type="checkbox" checked={preferences.reduceMotion} onChange={event => onPreferenceChange('reduceMotion', event.target.checked)}/></label><label className="setting-row"><span><strong>High contrast</strong><small>Strengthen text and interface contrast</small></span><input type="checkbox" checked={preferences.highContrast} onChange={event => onPreferenceChange('highContrast', event.target.checked)}/></label></div>}
    <section className="saved-library"><div className="section-heading"><div><span className="eyebrow">YOUR LIBRARY</span><h2>Saved procedures</h2></div><span className="muted">{saved.length} saved</span></div>{saved.length ? readCatalogue.filter(item => saved.includes(item.id)).map(item => <button key={item.id} onClick={() => onOpenProcedure(item)}>{item.title}<ChevronRight size={15}/></button>) : <p>Use the bookmark icon in Read to keep procedures here for quick access.</p>}</section>
    <div className="governance-card"><ShieldCheck size={20}/><div><strong>Use current clinical guidance</strong><p>Nursepro supports structured learning. Confirm patient-specific orders, current local policy, device instructions and your professional scope before practice.</p></div></div>
    <div className="footer-brand"><Brand/><span>Learn with purpose. Practise with confidence.</span></div>
  </div>;
}

function Assistant({ onClose, onOpenProcedure, approvedProceduresForLocation }) {
  const [question, setQuestion] = useState('');
  const [notice, setNotice] = useState('');
  const [matchedProcedure, setMatchedProcedure] = useState(null);
  const submitQuestion = event => {
    event.preventDefault();
    const query = question.trim();
    if (!query) return;
    const match = findProcedureMatch(approvedProceduresForLocation, query);
    setMatchedProcedure(match || null);
    setNotice(match ? 'I found a matching Nursepro procedure topic. Open it to review the available learning content.' : 'I could not find a matching procedure topic. I will not invent patient-specific clinical instructions.');
    setQuestion('');
  };
  return <div className="assistant-backdrop" onClick={onClose}><section className="assistant-panel" onClick={event => event.stopPropagation()}><div className="assistant-head"><div className="assistant-avatar"><Sparkles size={18}/></div><div><strong>Nursepro assistant</strong><span>Procedure learning support</span></div><button onClick={onClose} aria-label="Close assistant"><X size={19}/></button></div><div className="assistant-body"><div className="assistant-welcome"><Sparkles size={21}/><h3>How can I help you learn?</h3><p>Search Nursepro procedure topics and learning resources. The assistant does not replace clinical judgment or local policy.</p></div>{notice && <div className="grounding-note"><Info size={17}/><span>{notice}</span></div>}{matchedProcedure && <button className="assistant-result" onClick={() => { onOpenProcedure(matchedProcedure); onClose(); }}><span><strong>{matchedProcedure.title}</strong><small>{matchedProcedure.category} · Learning resource</small></span><ArrowRight size={16}/></button>}<div className="grounding-note"><ShieldCheck size={17}/><span>Use the linked references and your current local clinical guidance when applying educational content.</span></div></div><form className="assistant-input" onSubmit={submitQuestion}><input value={question} onChange={event => setQuestion(event.target.value)} placeholder="Search procedure topics..." aria-label="Ask Nursepro assistant"/><button disabled={!question.trim()} aria-label="Search"><Send size={17}/></button></form></section></div>;
}

export default function App() {
  const [tab, setTab] = useState('video');
  const [level, setLevel] = useState('Basic');
  const [jurisdictionId, setJurisdictionId] = useState(() => readStorage('nursepro:jurisdiction', 'US'));
  const [subregionId, setSubregionId] = useState(() => readStorage('nursepro:subregion', ''));
  const selectedJurisdiction = getJurisdictionProfile(jurisdictionId);
  const subregionOptions = getSubregionsForJurisdiction(jurisdictionId);
  const approvedProceduresForLocation = approvedProcedures;
  const approvedQuestionsForLocation = approvedQuestions;
  const approvedVideosForLocation = approvedVideos;
  const [detail, setDetail] = useState(null);
  const [saved, setSaved] = useState(() => readStorage('nursepro:saved', []));
  const [preferences, setPreferences] = useState(() => ({ ...defaults, ...readStorage('nursepro:preferences', {}) }));
  const [assistant, setAssistant] = useState(false);
  useEffect(() => writeStorage('nursepro:saved', saved), [saved]);
  useEffect(() => writeStorage('nursepro:preferences', preferences), [preferences]);
  useEffect(() => writeStorage('nursepro:jurisdiction', jurisdictionId), [jurisdictionId]);
  useEffect(() => writeStorage('nursepro:subregion', subregionId), [subregionId]);
  const updatePreference = (key, value) => setPreferences(old => ({ ...old, [key]: value }));
  const toggleSave = id => setSaved(old => old.includes(id) ? old.filter(value => value !== id) : [...old, id]);
  const openProcedure = item => { if (item) setDetail(item); };
  const changeTab = nextTab => { setTab(nextTab); setDetail(null); window.scrollTo({ top: 0, behavior: preferences.reduceMotion ? 'auto' : 'smooth' }); };
  return <div className={'app-shell ' + (preferences.largeText ? 'large-text ' : '') + (preferences.highContrast ? 'high-contrast ' : '') + (preferences.reduceMotion ? 'reduce-motion' : '')}>
    <header className="topbar"><Brand/><div className="topbar-right"><label className="jurisdiction-picker"><span>Practice location</span><select aria-label="Select practice location" value={jurisdictionId} onChange={event => { setJurisdictionId(event.target.value); setSubregionId(''); }}>{jurisdictionProfiles.map(profile => <option key={profile.id} value={profile.id}>{profile.label}</option>)}</select><select aria-label="Select state, province, territory or region" value={subregionId} onChange={event => setSubregionId(event.target.value)} disabled={!subregionOptions.length}><option value="">Select region / subregion</option>{subregionOptions.map(region => <option key={region.id} value={region.id}>{region.label}</option>)}</select><small className="facility-profile-status">Facility policy/device profile: not configured</small></label><span className="online-indicator"><i/> Learning hub</span><button className="header-avatar" onClick={() => changeTab('more')} aria-label="Open more"><Menu size={19}/></button></div></header>
    <main className="main-layout"><aside className="side-rail"><div className="rail-label">LEARNING</div>{navItems.map(item => { const Icon = item.icon; return <button key={item.id} className={tab === item.id ? 'rail-item active' : 'rail-item'} onClick={() => changeTab(item.id)}><Icon size={19}/><span>{item.label}</span></button>; })}<div className="rail-bottom"><div className="rail-tip"><Sparkles size={18}/><strong>Keep learning</strong><p>Small steps build confident practice.</p></div><span>VERSION 0.1.0</span></div></aside>
      <main className="content-area"><div className="jurisdiction-status-notice" role="status"><ShieldCheck size={17}/><span><strong>{selectedJurisdiction.label}:</strong> {selectedJurisdiction.status === 'active' ? 'Jurisdiction profile active.' : 'Learning content is available for owner-led review. Confirm current local policy, patient-specific orders, exact device instructions and professional scope before practice.'}</span></div>{detail ? <DetailView item={detail} onBack={() => setDetail(null)} onVideo={() => changeTab('video')} saved={saved.includes(detail.id)} onSave={toggleSave} approvedProceduresForLocation={approvedProceduresForLocation} approvedVideosForLocation={approvedVideosForLocation}/> : tab === 'video' ? <VideoScreen level={level} setLevel={setLevel} onOpenProcedure={openProcedure} approvedVideosForLocation={approvedVideosForLocation} approvedProceduresForLocation={approvedProceduresForLocation}/> : tab === 'read' ? <ReadScreen level={level} setLevel={setLevel} onOpenProcedure={openProcedure} saved={saved} onSave={toggleSave}/> : tab === 'quiz' ? <QuizScreen level={level} setLevel={setLevel} approvedQuestionsForLocation={approvedQuestionsForLocation} approvedProceduresForLocation={approvedProceduresForLocation}/> : <MoreScreen saved={saved} onOpenProcedure={openProcedure} preferences={preferences} onPreferenceChange={updatePreference}/>}</main>
      <aside className="right-rail"><div className="right-card assistant-card"><div className="assistant-card-icon"><Sparkles size={19}/></div><span className="eyebrow">STUDY COMPANION</span><h3>Need a quick explanation?</h3><p>Search reviewed Nursepro learning resources.</p><button className="primary-btn full-btn" onClick={() => setAssistant(true)}>Ask assistant <ArrowRight size={15}/></button><span className="grounded-caption"><ShieldCheck size={13}/> Source-linked learning content</span></div><div className="right-card saved-card"><div className="saved-head"><Bookmark size={17}/><strong>Saved procedures</strong></div>{saved.length ? readCatalogue.filter(item => saved.includes(item.id)).slice(0, 3).map(item => <button key={item.id} onClick={() => openProcedure(item)}>{item.title}<ChevronRight size={14}/></button>) : <p>Bookmark procedures to find them quickly later.</p>}</div><div className="right-quote"><span>“</span><p>Good practice begins with good preparation.</p><small>NURSEPRO LEARNING</small></div></aside>
    </main>
    <nav className="mobile-nav" aria-label="Main navigation">{navItems.map(item => { const Icon = item.icon; return <button key={item.id} className={tab === item.id ? 'active' : ''} onClick={() => changeTab(item.id)}><Icon size={20}/><span>{item.label}</span></button>; })}</nav>
    <button className="floating-assistant" onClick={() => setAssistant(true)} aria-label="Open AI learning assistant"><Sparkles size={20}/><span>Ask AI</span></button>
    {assistant && <Assistant onClose={() => setAssistant(false)} onOpenProcedure={openProcedure} approvedProceduresForLocation={approvedProceduresForLocation}/>}
  </div>;
}
