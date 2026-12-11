import React, { useEffect, useMemo, useState } from 'react';
import { Activity, ArrowLeft, ArrowRight, Bandage, BookOpen, Bookmark, Check, ChevronDown, ChevronRight, CircleHelp, Clock3, FileText, HeartPulse, Info, Menu, Play, Search, Send, Settings, ShieldCheck, Sparkles, Syringe, Video, X, LockKeyhole, ExternalLink, RotateCcw, CheckCircle2 } from 'lucide-react';
import { procedures } from './data';
import { filterProcedures, findProcedureMatch } from './catalogue';
import { sourceRegistry, governedProcedures, governedQuestions, governedVideos } from './content/registry.js';
import { isPublishableProcedure, isPublishableQuestion, isPublishableVideo } from './content/schema.js';
import { jurisdictionProfiles, getJurisdictionProfile } from './content/jurisdictions.js';
import { getSubregionsForJurisdiction } from './content/subregions.js';
import { videoResourceCandidates } from './content/video-resources.js';
import { filterEligibleContent } from './content/eligibility.js';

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
const approvedProcedures = governedProcedures.filter(isPublishableProcedure);
const approvedQuestions = governedQuestions.filter(question => isPublishableQuestion(question, approvedProcedures));
const approvedVideos = governedVideos.filter(video => isPublishableVideo(video, approvedProcedures));
const readCatalogue = [...approvedProcedures, ...procedures.filter(item => !approvedProcedures.some(approved => approved.id === item.id))];

function Brand() {
  return <div className="brand"><div className="brand-mark"><Activity size={19}/></div><span>Nurse<span className="brand-accent">pro</span></span></div>;
}
function TrackSwitch({ value, onChange, className = '' }) {
  return <div className={'track-switch ' + className} role="tablist" aria-label="Learning level">{['Basic', 'Advanced'].map(track => <button key={track} role="tab" aria-selected={value === track} className={value === track ? 'active' : ''} onClick={() => onChange(track)}>{track}</button>)}</div>;
}
function StatusPill({ children = 'Awaiting clinical review' }) { return <span className="status-pill"><span/>{children}</span>; }

function ProcedureCard({ item, onOpen, saved, onSave }) {
  const Icon = item.icon === 'syringe' ? Syringe : item.icon === 'heart' ? HeartPulse : item.icon === 'activity' ? Activity : item.icon === 'bandage' ? Bandage : FileText;
  return <article className="procedure-card">
    <button className="card-main" onClick={() => onOpen(item)}><div className="procedure-icon"><Icon size={20}/></div><div className="card-copy"><span className="eyebrow">{item.category}</span><h3>{item.title}</h3><p>{item.summary}</p><div className="card-meta"><span><Clock3 size={13}/>{item.duration}</span><span>{item.level}</span></div></div><ChevronRight className="card-chevron" size={19}/></button>
    <button className={saved ? 'save-btn saved' : 'save-btn'} aria-label={saved ? 'Remove bookmark' : 'Bookmark procedure'} onClick={() => onSave(item.id)}><Bookmark size={17} fill={saved ? 'currentColor' : 'none'}/></button>
  </article>;
}

function DetailView({ item, onBack, onVideo, saved, onSave, approvedProceduresForLocation, approvedVideosForLocation }) {
  const approved = approvedProceduresForLocation.find(procedure => procedure.id === item.id);
  const relatedVideo = approvedVideosForLocation.find(video => video.procedureId === item.id);
  const sections = approved ? [
    ['Intended learner & scope', [approved.intendedLearner, approved.scope]],
    ['Indications & contraindications', [approved.indications, approved.contraindications]],
    ['Equipment & preparation', [approved.equipment, approved.preparation]],
    ['Procedure steps', approved.steps],
    ['Infection prevention', [approved.infectionPrevention]],
    ['Monitoring, documentation & aftercare', [approved.monitoring, approved.documentation, approved.aftercare]],
    ['Complications, stop criteria & escalation', [approved.complications, approved.stopCriteria, approved.escalation]]
  ] : [];
  return <div className="detail-view">
    <button className="back-link" onClick={onBack}><ArrowLeft size={16}/> Back to library</button>
    <div className="detail-hero"><div className="detail-icon"><BookOpen size={25}/></div><span className="eyebrow">{item.category} · {item.level}</span><h1>{item.title}</h1><p>{item.summary}</p><StatusPill>{approved ? 'Clinically reviewed' : 'Not yet approved for learning'}</StatusPill><button className={saved ? 'save-detail saved' : 'save-detail'} onClick={() => onSave(item.id)}><Bookmark size={15} fill={saved ? 'currentColor' : 'none'}/>{saved ? 'Saved' : 'Save procedure'}</button></div>
    {approved ? <>{sections.map(([heading, values]) => <section className="content-panel detail-content-section" key={heading}><h2>{heading}</h2>{Array.isArray(values) ? <ul>{values.filter(Boolean).map((value, index) => <li key={index}>{typeof value === 'string' ? value : value.text || JSON.stringify(value)}</li>)}</ul> : <p>{values}</p>}</section>)}<section className="content-panel"><h2>Sources & review</h2>{approved.sources.map(source => <p key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.title} · {source.organization} <ExternalLink size={13}/></a></p>)}<p>Reviewed by {approved.review.reviewerRole} · {approved.review.approvedAt} · Version {approved.review.version}</p></section></> : <section className="content-panel"><div className="section-heading"><div><span className="eyebrow">LEARNING GUIDE</span><h2>Procedure content</h2></div><span className="review-tag"><ShieldCheck size={14}/> Review required</span></div><div className="review-notice"><ShieldCheck size={19}/><div><strong>Clinical content is being prepared</strong><p>Detailed steps are withheld until the content has been checked against current, appropriate references and approved by a qualified clinical reviewer.</p></div></div><div className="detail-row"><span>Learning objective</span><strong>Pending source review</strong></div><div className="detail-row"><span>Required equipment</span><strong>Pending clinical validation</strong></div><div className="detail-row"><span>References and review date</span><strong>Not yet published</strong></div></section>}
    <section className="content-panel related-panel"><div><span className="eyebrow">CONTINUE LEARNING</span><h2>Related video</h2><p>{relatedVideo ? 'A clinically reviewed video is available.' : 'A reviewed video will be connected when an approved source is available.'}</p></div><button className="outline-btn" onClick={onVideo}>Open Video <ArrowRight size={15}/></button></section>
  </div>;
}

function VideoScreen({ level, setLevel, onOpenProcedure, approvedVideosForLocation, approvedProceduresForLocation }) {
  const items = approvedVideosForLocation.filter(video => video.track === level);
  const resourceCandidates = videoResourceCandidates.filter(resource => resource.track === level);
  const [active, setActive] = useState(0);
  useEffect(() => setActive(0), [level]);
  return <div className="video-screen">
    <div className="page-top video-top"><div><span className="eyebrow">WATCH & LEARN</span><h1>Procedure videos</h1><p>Focused demonstrations connected to reviewed procedure guides.</p></div><div className="video-top-icon"><Video size={21}/></div></div>
    <TrackSwitch value={level} onChange={setLevel} className="video-track-switch"/>
    {items.length ? <div className="video-feed" aria-label={level + ' procedure video feed'}>{items.map((item, index) => {
      const procedure = approvedProceduresForLocation.find(p => p.id === item.procedureId);
      return <article className="video-feed-card" key={item.id} onFocus={() => setActive(index)}>
        <div className="video-player-wrap"><iframe src={item.embedUrl} title={item.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/><span className="video-index">{String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span></div>
        <div className="video-feed-meta"><span className="category-chip">{item.category || procedure?.category}</span><h2>{item.title}</h2><p>{item.description}</p><button className="text-btn" onClick={() => procedure && onOpenProcedure(procedure)}>Read related procedure <ArrowRight size={15}/></button></div>
      </article>;
    })}</div> : <div className="video-empty"><div className="video-empty-art"><div className="video-empty-play"><Play size={30}/></div><span>YOUR PROCEDURE VIDEO FEED</span></div><div className="video-empty-copy"><span className="eyebrow">{level.toUpperCase()} VIDEO LIBRARY</span><h2>Reviewed demonstrations will appear here</h2><p>The feed is ready for vertical video browsing. Videos are shown only after the publisher, clinical relevance, usage rights and reviewer approval have been checked.</p><div className="video-empty-points"><span><ShieldCheck size={15}/> Clinically reviewed</span><span><Play size={15}/> Publisher-verified</span><span><LockKeyhole size={15}/> Rights checked</span></div></div></div>}
    {items.length > 1 && <div className="feed-footer"><span>VIDEO {active + 1} OF {items.length}</span><div className="feed-controls"><button onClick={() => setActive(index => Math.max(0, index - 1))} aria-label="Previous video"><ArrowLeft size={16}/></button><button onClick={() => setActive(index => Math.min(items.length - 1, index + 1))} aria-label="Next video"><ArrowRight size={16}/></button></div></div>}
    {!items.length && resourceCandidates.length > 0 && <section className="video-candidate-section" aria-labelledby="candidate-video-heading">
      <div className="section-heading"><div><span className="eyebrow">EXTERNAL RESOURCE LEADS</span><h2 id="candidate-video-heading">Videos awaiting review</h2></div><span className="review-tag"><ShieldCheck size={14}/> Not approved</span></div>
      <p className="candidate-intro">These are publisher links for editorial screening, not approved clinical demonstrations. Open the original publisher resource; Nursepro does not host or embed these videos.</p>
      {resourceCandidates.map(resource => <article className="candidate-video-card" key={resource.id}>
        <div className="candidate-video-icon"><Video size={20}/></div><div className="candidate-video-copy"><span className="eyebrow">{resource.publisher} · {resource.population}</span><h3>{resource.title}</h3><p>{resource.note}</p><a href={resource.url} target="_blank" rel="noreferrer">Open publisher resource <ExternalLink size={13}/></a></div>
        <span className="candidate-status">Review pending</span>
      </article>)}
    </section>}
    <p className="video-governance"><ShieldCheck size={15}/> Video content is reviewed before it is added to the learning feed.</p>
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
    <div className="content-availability"><ShieldCheck size={17}/><span>These catalogue entries are previews. Detailed clinical instructions become available only after source verification and clinical approval.</span></div>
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
    {session ? <section className="quiz-session"><div className="quiz-session-top"><button className="back-link" onClick={() => setSession(null)}><ArrowLeft size={15}/> Exit quiz</button><span>LEVEL {session.level} · QUESTION {session.index + 1}/10</span></div><div className="quiz-progress-track"><span style={{ width: ((session.index + 1) / 10 * 100) + '%' }}/></div><h2>{session.questions[session.index].stem}</h2><div className="quiz-options">{session.questions[session.index].options.map(option => { const correct = option.id === session.questions[session.index].correctOptionId; const chosen = selected === option.id; return <button key={option.id} disabled={!!selected} className={showExplanation && correct ? 'correct' : showExplanation && chosen ? 'incorrect' : ''} onClick={() => answer(option.id)}><span>{option.id.toUpperCase()}</span>{option.text}{showExplanation && correct && <CheckCircle2 size={18}/>}</button>; })}</div>{showExplanation && <div className="quiz-explanation"><strong>{selected === session.questions[session.index].correctOptionId ? 'Correct answer' : 'Review this answer'}</strong><p>{session.questions[session.index].explanation}</p>{session.questions[session.index].sources?.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.title} <ExternalLink size={12}/></a>)}</div>}<button className="primary-btn" disabled={!selected} onClick={next}>{session.index === 9 ? 'Finish level' : 'Next question'} <ArrowRight size={16}/></button></section> : <><div className="section-heading level-heading"><div><span className="eyebrow">YOUR PROGRESS</span><h2>Choose a level</h2></div><span className="muted">{completedCount} / 10 complete</span></div><div className="level-grid">{Array.from({ length: 10 }, (_, index) => { const number = index + 1; const result = completed[number]; const unlocked = number <= unlockedLevel; const hasQuestions = getLevelQuestions(number).length === 10; return <button key={number} className={'level-card ' + (result ? 'level-complete' : unlocked && hasQuestions ? 'level-open' : 'level-locked')} disabled={!unlocked || !hasQuestions} onClick={() => startLevel(number)}><span className="level-number">{String(number).padStart(2, '0')}</span><span className="level-name">Level {number}</span><span className="level-status">{result ? result.score + '/10 correct' : !unlocked ? 'Locked' : hasQuestions ? 'Ready to begin' : 'Content pending'}</span>{result ? <Check size={16}/> : unlocked && hasQuestions ? <ArrowRight size={16}/> : <LockKeyhole size={15}/>}</button>; })}</div><div className="quiz-note"><ShieldCheck size={17}/><span>{approvedQuestions.length ? 'Only approved questions can enter scored quizzes. Each question includes a rationale and source.' : 'The quiz interface and progression engine are ready. Scored questions will appear after the question bank has been sourced and clinically approved.'}</span></div>{completedCount > 0 && <button className="text-btn reset-progress" onClick={resetTrack}><RotateCcw size={14}/> Reset {level.toLowerCase()} progress</button>}</>}
  </div>;
}

function MoreScreen({ saved, onOpenProcedure, preferences, onPreferenceChange }) {
  const [expanded, setExpanded] = useState('about');
  const [page, setPage] = useState('');
  const rows = [
    { id: 'about', icon: Info, title: 'About Nursepro', detail: 'Nursepro is a practical nursing-procedure learning companion designed to support structured revision and skills development. It is an educational resource, not a substitute for supervised practice, clinical judgment or institutional policy.' },
    { id: 'sources', icon: BookOpen, title: 'Clinical references', detail: 'Source records are tracked with issuing organization, access date and verification status. A source appearing in this list is not automatically approved for clinical teaching.' },
    { id: 'privacy', icon: ShieldCheck, title: 'Privacy & data', detail: 'The current preview stores bookmarks, accessibility preferences and quiz progress locally on this device. It does not require an account. Clearing app data may remove locally stored progress. A production privacy notice must be finalized before release.' },
    { id: 'terms', icon: FileText, title: 'Terms of use', detail: 'Use Nursepro for education and revision only. Follow current local laws, NMC requirements, institutional policies and supervision arrangements. Do not use app content as the sole basis for patient care, diagnosis, prescribing or independent performance of a procedure. Clinical content may be updated, withdrawn or unavailable while under review. You remain responsible for confirming current guidance and your professional scope.' },
    { id: 'settings', icon: Settings, title: 'Settings', detail: 'Adjust reading and motion preferences for a more comfortable learning experience.' }
  ];
  const openInfo = id => setExpanded(current => current === id ? '' : id);
  return <div><div className="page-top"><span className="eyebrow">YOUR APP</span><h1>More</h1><p>Information, preferences and clinical governance.</p></div>
    <div className="profile-card"><div className="profile-mark"><Activity size={24}/></div><div><strong>Nursepro</strong><span>Practical nursing skills</span><small>Version 0.1.0 · Preview</small></div><span className="preview-tag">PREVIEW</span></div>
    <div className="more-list">{rows.map(row => { const Icon = row.icon; return <section className="more-row" key={row.id}><button onClick={() => openInfo(row.id)} aria-expanded={expanded === row.id}><span className="more-icon"><Icon size={19}/></span><strong>{row.title}</strong>{expanded === row.id ? <ChevronDown size={17}/> : <ChevronRight size={17}/>}</button>{expanded === row.id && <p>{row.detail}</p>}</section>; })}</div>
    {expanded === 'sources' && <section className="content-panel source-registry"><h2>Source verification register</h2>{sourceRegistry.map(source => <article key={source.id}><div><strong>{source.title}</strong><small>{source.organization}</small><p>{source.notes}</p><a href={source.url} target="_blank" rel="noreferrer">Open source <ExternalLink size={12}/></a></div><span className="source-status">{source.verificationStatus.replace('_', ' ')}</span></article>)}</section>}
    {expanded === 'settings' && <div className="settings-panel"><label className="setting-row"><span><strong>Large text</strong><small>Increase reading size across the app</small></span><input type="checkbox" checked={preferences.largeText} onChange={event => onPreferenceChange('largeText', event.target.checked)}/></label><label className="setting-row"><span><strong>Reduce motion</strong><small>Limit non-essential interface movement</small></span><input type="checkbox" checked={preferences.reduceMotion} onChange={event => onPreferenceChange('reduceMotion', event.target.checked)}/></label><label className="setting-row"><span><strong>High contrast</strong><small>Strengthen text and interface contrast</small></span><input type="checkbox" checked={preferences.highContrast} onChange={event => onPreferenceChange('highContrast', event.target.checked)}/></label></div>}
    <section className="saved-library"><div className="section-heading"><div><span className="eyebrow">YOUR LIBRARY</span><h2>Saved procedures</h2></div><span className="muted">{saved.length} saved</span></div>{saved.length ? readCatalogue.filter(item => saved.includes(item.id)).map(item => <button key={item.id} onClick={() => onOpenProcedure(item)}>{item.title}<ChevronRight size={15}/></button>) : <p>Use the bookmark icon in Read to keep procedures here for quick access.</p>}</section>
    <div className="governance-card"><ShieldCheck size={20}/><div><strong>Clinical governance first</strong><p>Learning content is published only after source verification and appropriate clinical review.</p></div></div>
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
    setNotice(match ? 'I found an approved Nursepro procedure that may help. Open it to review its sourced content.' : 'I could not find approved content that supports an answer. I will not generate clinical instructions from unreviewed catalogue entries.');
    setQuestion('');
  };
  return <div className="assistant-backdrop" onClick={onClose}><section className="assistant-panel" onClick={event => event.stopPropagation()}><div className="assistant-head"><div className="assistant-avatar"><Sparkles size={18}/></div><div><strong>Nursepro assistant</strong><span>Approved content only</span></div><button onClick={onClose} aria-label="Close assistant"><X size={19}/></button></div><div className="assistant-body"><div className="assistant-welcome"><Sparkles size={21}/><h3>How can I help you learn?</h3><p>Search approved Nursepro procedure resources. Unsupported clinical questions are declined.</p></div>{notice && <div className="grounding-note"><Info size={17}/><span>{notice}</span></div>}{matchedProcedure && <button className="assistant-result" onClick={() => { onOpenProcedure(matchedProcedure); onClose(); }}><span><strong>{matchedProcedure.title}</strong><small>{matchedProcedure.category} · Approved</small></span><ArrowRight size={16}/></button>}<div className="grounding-note"><ShieldCheck size={17}/><span>The assistant does not use unreviewed catalogue placeholders as clinical evidence.</span></div></div><form className="assistant-input" onSubmit={submitQuestion}><input value={question} onChange={event => setQuestion(event.target.value)} placeholder="Search approved procedures..." aria-label="Ask Nursepro assistant"/><button disabled={!question.trim()} aria-label="Search"><Send size={17}/></button></form></section></div>;
}

export default function App() {
  const [tab, setTab] = useState('video');
  const [level, setLevel] = useState('Basic');
  const [jurisdictionId, setJurisdictionId] = useState(() => readStorage('nursepro:jurisdiction', 'US'));
  const [subregionId, setSubregionId] = useState(() => readStorage('nursepro:subregion', ''));
  const selectedJurisdiction = getJurisdictionProfile(jurisdictionId);
  const subregionOptions = getSubregionsForJurisdiction(jurisdictionId);
  // No facility registry has been clinically configured yet. Keep facility-dependent content blocked.
  const eligibilityContext = { jurisdictionId, subregionId, facilityId: '' };
  const approvedProceduresForLocation = filterEligibleContent(approvedProcedures, eligibilityContext);
  const approvedQuestionsForLocation = approvedQuestions.filter(question => approvedProceduresForLocation.some(procedure => procedure.id === question.procedureId) && filterEligibleContent([question], eligibilityContext).length > 0);
  const approvedVideosForLocation = approvedVideos.filter(video => approvedProceduresForLocation.some(procedure => procedure.id === video.procedureId) && filterEligibleContent([video], eligibilityContext).length > 0);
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
      <main className="content-area"><div className="jurisdiction-status-notice" role="status"><ShieldCheck size={17}/><span><strong>{selectedJurisdiction.label}:</strong> {selectedJurisdiction.status === 'active' ? 'Jurisdiction profile active.' : 'Local clinical profile is not yet approved. Scored quizzes, procedural instructions and videos remain unavailable until jurisdiction and applicable subnational reviews are complete. Facility/device-dependent content stays locked because no governed facility registry is configured.'}</span></div>{detail ? <DetailView item={detail} onBack={() => setDetail(null)} onVideo={() => changeTab('video')} saved={saved.includes(detail.id)} onSave={toggleSave} approvedProceduresForLocation={approvedProceduresForLocation} approvedVideosForLocation={approvedVideosForLocation}/> : tab === 'video' ? <VideoScreen level={level} setLevel={setLevel} onOpenProcedure={openProcedure} approvedVideosForLocation={approvedVideosForLocation} approvedProceduresForLocation={approvedProceduresForLocation}/> : tab === 'read' ? <ReadScreen level={level} setLevel={setLevel} onOpenProcedure={openProcedure} saved={saved} onSave={toggleSave}/> : tab === 'quiz' ? <QuizScreen level={level} setLevel={setLevel} approvedQuestionsForLocation={approvedQuestionsForLocation} approvedProceduresForLocation={approvedProceduresForLocation}/> : <MoreScreen saved={saved} onOpenProcedure={openProcedure} preferences={preferences} onPreferenceChange={updatePreference}/>}</main>
      <aside className="right-rail"><div className="right-card assistant-card"><div className="assistant-card-icon"><Sparkles size={19}/></div><span className="eyebrow">STUDY COMPANION</span><h3>Need a quick explanation?</h3><p>Search reviewed Nursepro learning resources.</p><button className="primary-btn full-btn" onClick={() => setAssistant(true)}>Ask assistant <ArrowRight size={15}/></button><span className="grounded-caption"><ShieldCheck size={13}/> Approved content only</span></div><div className="right-card saved-card"><div className="saved-head"><Bookmark size={17}/><strong>Saved procedures</strong></div>{saved.length ? readCatalogue.filter(item => saved.includes(item.id)).slice(0, 3).map(item => <button key={item.id} onClick={() => openProcedure(item)}>{item.title}<ChevronRight size={14}/></button>) : <p>Bookmark procedures to find them quickly later.</p>}</div><div className="right-quote"><span>“</span><p>Good practice begins with good preparation.</p><small>NURSEPRO LEARNING</small></div></aside>
    </main>
    <nav className="mobile-nav" aria-label="Main navigation">{navItems.map(item => { const Icon = item.icon; return <button key={item.id} className={tab === item.id ? 'active' : ''} onClick={() => changeTab(item.id)}><Icon size={20}/><span>{item.label}</span></button>; })}</nav>
    <button className="floating-assistant" onClick={() => setAssistant(true)} aria-label="Open AI learning assistant"><Sparkles size={20}/><span>Ask AI</span></button>
    {assistant && <Assistant onClose={() => setAssistant(false)} onOpenProcedure={openProcedure} approvedProceduresForLocation={approvedProceduresForLocation}/>}
  </div>;
}
