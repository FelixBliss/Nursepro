import React, { useEffect, useMemo, useState } from 'react';
import { Activity, ArrowLeft, ArrowRight, Bandage, BookOpen, Bookmark, Check, ChevronDown, ChevronRight, CircleHelp, Clock3, FileText, HeartPulse, Home, Info, Menu, Play, Search, Send, Settings, ShieldCheck, Sparkles, Syringe, Video, X } from 'lucide-react';
import { procedures, videoCollections } from './data';

const navItems = [
  { id:'video', label:'Video', icon:Video },
  { id:'read', label:'Read', icon:BookOpen },
  { id:'quiz', label:'Quiz', icon:CircleHelp },
  { id:'more', label:'More', icon:Menu }
];

function Brand(){ return <div className="brand"><div className="brand-mark"><Activity size={19}/></div><span>Nurse<span className="brand-accent">pro</span></span></div>; }
function TrackSwitch({ value, onChange }) { return <div className="track-switch" role="tablist" aria-label="Learning level">{['Basic','Advanced'].map(x=><button key={x} role="tab" aria-selected={value===x} className={value===x?'active':''} onClick={()=>onChange(x)}>{x}</button>)}</div>; }
function StatusPill({ children='In clinical review' }) { return <span className="status-pill"><span/> {children}</span>; }

function ProcedureCard({ item, onOpen, saved, onSave }) {
  const Icon = item.icon==='syringe'?Syringe:item.icon==='heart'?HeartPulse:item.icon==='activity'?Activity:item.icon==='bandage'?Bandage:FileText;
  return <article className="procedure-card">
    <button className="card-main" onClick={()=>onOpen(item)}>
      <div className="procedure-icon"><Icon size={20}/></div>
      <div className="card-copy"><span className="eyebrow">{item.category}</span><h3>{item.title}</h3><p>{item.summary}</p><div className="card-meta"><span><Clock3 size={13}/>{item.duration}</span><span>{item.level}</span></div></div>
      <ChevronRight className="card-chevron" size={19}/>
    </button>
    <button className={saved?'save-btn saved':'save-btn'} aria-label={saved?'Remove bookmark':'Bookmark procedure'} onClick={()=>onSave(item.id)}><Bookmark size={17} fill={saved?'currentColor':'none'}/></button>
  </article>;
}

function DetailView({ item, onBack, onVideo }) {
  return <div className="detail-view">
    <button className="back-link" onClick={onBack}><ArrowLeft size={16}/> Back to library</button>
    <div className="detail-hero"><div className="detail-icon"><BookOpen size={25}/></div><span className="eyebrow">{item.category} · {item.level}</span><h1>{item.title}</h1><p>{item.summary}</p><StatusPill/></div>
    <section className="content-panel"><div className="section-heading"><div><span className="eyebrow">LEARNING GUIDE</span><h2>Procedure content</h2></div><span className="review-tag"><ShieldCheck size={14}/> Review required</span></div>
      <div className="review-notice"><ShieldCheck size={19}/><div><strong>Clinical content is being prepared</strong><p>Detailed steps are withheld until the content has been checked against approved references and reviewed by an appropriately qualified clinician.</p></div></div>
      <div className="detail-row"><span>Learning objective</span><strong>To be added after source review</strong></div>
      <div className="detail-row"><span>Required equipment</span><strong>Pending clinical validation</strong></div>
      <div className="detail-row"><span>References and review date</span><strong>Not yet published</strong></div>
    </section>
    <section className="content-panel related-panel"><div><span className="eyebrow">CONTINUE LEARNING</span><h2>Related video</h2><p>Watch the matching lesson when an approved video is available.</p></div><button className="outline-btn" onClick={onVideo}>Open Video <ArrowRight size={15}/></button></section>
  </div>;
}

function VideoScreen({ level, setLevel, onOpenProcedure }) {
  const [index,setIndex]=useState(0); const items=videoCollections[level]; const item=items[index%items.length];
  return <div className="video-screen">
    <div className="page-top video-top"><div><span className="eyebrow">WATCH & LEARN</span><h1>Procedure videos</h1><p>Short, focused demonstrations for practical nursing skills.</p></div><div className="video-top-icon"><Video size={21}/></div></div>
    <TrackSwitch value={level} onChange={v=>{setLevel(v);setIndex(0)}}/>
    <div className="video-feature">
      <div className="video-stage"><div className="video-stage-grid"/><div className="play-orbit"><Play size={26} fill="currentColor"/></div><span className="stage-label">LESSON {String(index+1).padStart(2,'0')}</span><span className="stage-caption">Verified video coming soon</span></div>
      <div className="video-info"><div className="video-info-top"><span className="category-chip">{item.category}</span><span className="muted">{item.length}</span></div><h2>{item.title}</h2><p>{item.description}</p><div className="video-actions"><button className="primary-btn" disabled><Play size={16}/> Video unavailable</button><button className="text-btn" onClick={()=>onOpenProcedure(procedures.find(p=>p.id===item.procedureId))}>Read procedure <ArrowRight size={15}/></button></div></div>
    </div>
    <div className="feed-footer"><span>UP NEXT</span><div className="feed-controls"><button onClick={()=>setIndex((index+items.length-1)%items.length)} aria-label="Previous video"><ArrowLeft size={16}/></button><span>{index+1} / {items.length}</span><button onClick={()=>setIndex((index+1)%items.length)} aria-label="Next video"><ArrowRight size={16}/></button></div></div>
    <div className="video-list">{items.map((v,i)=><button className={'video-list-item '+(i===index?'selected':'')} key={v.id} onClick={()=>setIndex(i)}><div className="mini-play"><Play size={15}/></div><div><strong>{v.title}</strong><span>{v.category}</span></div><ChevronRight size={17}/></button>)}</div>
  </div>;
}

function ReadScreen({ level,setLevel,onOpenProcedure,saved,onSave }) {
  const [query,setQuery]=useState(''); const [category,setCategory]=useState('All');
  const categories=['All',...new Set(procedures.filter(p=>p.level===level).map(p=>p.category))];
  const filtered=useMemo(()=>procedures.filter(p=>p.level===level && (category==='All'||p.category===category) && (p.title+' '+p.category).toLowerCase().includes(query.toLowerCase())),[level,category,query]);
  return <div><div className="page-top"><span className="eyebrow">PROCEDURE LIBRARY</span><h1>Read & revise</h1><p>Find structured learning guides for everyday nursing practice.</p></div>
    <TrackSwitch value={level} onChange={v=>{setLevel(v);setCategory('All')}}/>
    <div className="search-field"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search procedures or topics..." aria-label="Search procedures"/>{query&&<button onClick={()=>setQuery('')} aria-label="Clear search"><X size={16}/></button>}</div>
    <div className="category-strip">{categories.map(c=><button key={c} className={category===c?'chosen':''} onClick={()=>setCategory(c)}>{c}</button>)}</div>
    <div className="results-heading"><strong>{filtered.length} learning resources</strong><span>Sorted by topic</span></div>
    <div className="procedure-list">{filtered.map(p=><ProcedureCard key={p.id} item={p} onOpen={onOpenProcedure} saved={saved.includes(p.id)} onSave={onSave}/>)}</div>
    {!filtered.length&&<div className="empty-state"><Search size={24}/><h3>No matching procedures</h3><p>Try a different search term or category.</p><button className="text-btn" onClick={()=>{setQuery('');setCategory('All')}}>Clear filters</button></div>}
  </div>;
}

function QuizScreen({ level,setLevel }) {
  const [selected,setSelected]=useState(null);
  return <div><div className="page-top"><span className="eyebrow">TEST YOUR KNOWLEDGE</span><h1>Skills quiz</h1><p>Build confidence with focused, practical knowledge checks.</p></div>
    <TrackSwitch value={level} onChange={v=>{setLevel(v);setSelected(null)}}/>
    <div className="quiz-summary"><div className="quiz-summary-icon"><Activity size={22}/></div><div><span className="eyebrow">{level.toUpperCase()} TRACK</span><h2>Your learning path</h2><p>10 levels · 10 questions per level</p></div><div className="progress-ring"><strong>0%</strong></div></div>
    <div className="section-heading level-heading"><div><span className="eyebrow">YOUR PROGRESS</span><h2>Choose a level</h2></div><span className="muted">0 / 10 complete</span></div>
    <div className="level-grid">{Array.from({length:10},(_,i)=><button key={i} className={'level-card '+(i===0?'level-open':'level-locked')} onClick={()=>setSelected(i)}><span className="level-number">{String(i+1).padStart(2,'0')}</span><span className="level-name">Level {i+1}</span><span className="level-status">{i===0?'Ready to begin':'Locked'}</span>{i===0?<ArrowRight size={16}/>:<ShieldCheck size={15}/>}</button>)}</div>
    {selected!==null&&<div className="quiz-preview"><button className="close-small" onClick={()=>setSelected(null)}><X size={16}/></button><span className="eyebrow">LEVEL {selected+1}</span><h2>{selected===0?'Quiz content is being prepared':'Complete the previous level to unlock this one'}</h2><p>{selected===0?'The quiz engine is ready for clinically reviewed question banks. Questions will be published with explanations and source references after review.':'Your progress will unlock levels in sequence.'}</p><button className="primary-btn" disabled><CircleHelp size={16}/> {selected===0?'Questions pending review':'Level locked'}</button></div>}
    <div className="quiz-note"><ShieldCheck size={17}/><span>Quiz questions are being prepared for clinical review. No unverified questions are used for scoring.</span></div>
  </div>;
}

function MoreScreen({ saved, onOpenProcedure, preferences, onPreferenceChange }) {
  const [expanded,setExpanded]=useState('about');
  const rows=[{id:'about',icon:Info,title:'About Nursepro',detail:'Nursepro is a practical nursing-procedure learning companion designed to support structured revision and skills development.'},{id:'sources',icon:BookOpen,title:'Clinical references',detail:'Published learning content will include source attribution, jurisdiction, reviewer and review date. Unreviewed material will not be presented as approved guidance.'},{id:'privacy',icon:ShieldCheck,title:'Privacy & data',detail:'The initial app experience is designed to work without requiring an account. A complete privacy notice will be published before release.'},{id:'settings',icon:Settings,title:'Settings',detail:'Adjust reading and motion preferences for a more comfortable learning experience.'}];
  return <div><div className="page-top"><span className="eyebrow">YOUR APP</span><h1>More</h1><p>Information, preferences and clinical governance.</p></div>
    <div className="profile-card"><div className="profile-mark"><Activity size={24}/></div><div><strong>Nursepro</strong><span>Practical nursing skills</span><small>Version 0.1.0 · Preview</small></div><span className="preview-tag">PREVIEW</span></div>
    <div className="more-list">{rows.map(row=>{const Icon=row.icon;return <section className="more-row" key={row.id}><button onClick={()=>setExpanded(expanded===row.id?'':row.id)}><span className="more-icon"><Icon size={19}/></span><strong>{row.title}</strong>{expanded===row.id?<ChevronDown size={17}/>:<ChevronRight size={17}/>}</button>{expanded===row.id&&<p>{row.detail}</p>}</section>})}</div>

    {expanded==='settings'&&<div className="settings-panel">
      <label className="setting-row"><span><strong>Large text</strong><small>Increase reading size across the app</small></span><input type="checkbox" checked={preferences.largeText} onChange={e=>onPreferenceChange('largeText',e.target.checked)}/></label>
      <label className="setting-row"><span><strong>Reduce motion</strong><small>Limit non-essential interface movement</small></span><input type="checkbox" checked={preferences.reduceMotion} onChange={e=>onPreferenceChange('reduceMotion',e.target.checked)}/></label>
      <label className="setting-row"><span><strong>High contrast</strong><small>Strengthen text and interface contrast</small></span><input type="checkbox" checked={preferences.highContrast} onChange={e=>onPreferenceChange('highContrast',e.target.checked)}/></label>
    </div>}
    <section className="saved-library"><div className="section-heading"><div><span className="eyebrow">YOUR LIBRARY</span><h2>Saved procedures</h2></div><span className="muted">{saved.length} saved</span></div>
      {saved.length?procedures.filter(p=>saved.includes(p.id)).map(p=><button key={p.id} onClick={()=>onOpenProcedure(p)}>{p.title}<ChevronRight size={15}/></button>):<p>Use the bookmark icon in Read to keep procedures here for quick access.</p>}
    </section>
    <div className="governance-card"><ShieldCheck size={20}/><div><strong>Clinical governance first</strong><p>Learning content is published only after source verification and appropriate clinical review.</p></div></div>
    <div className="footer-brand"><Brand/><span>Learn with purpose. Practise with confidence.</span></div>
  </div>;
}

function Assistant({ onClose, onOpenProcedure }) {
  const [question,setQuestion]=useState('');
  const [notice,setNotice]=useState('');
  const [matchedProcedure,setMatchedProcedure]=useState(null);
  const submitQuestion=e=>{
    e.preventDefault();
    const q=question.trim().toLowerCase();
    if(!q)return;
    const match=procedures.find(p=>(p.title+' '+p.category).toLowerCase().includes(q));
    setMatchedProcedure(match||null);
    setNotice(match?'I found a matching procedure in the Nursepro catalogue. Its clinical instructions are still under review, so I cannot provide procedural guidance yet.':'I could not find a matching procedure in the current catalogue. I cannot generate an unsupported clinical answer.');
    setQuestion('');
  };
  return <div className="assistant-backdrop" onClick={onClose}><section className="assistant-panel" onClick={e=>e.stopPropagation()}><div className="assistant-head"><div className="assistant-avatar"><Sparkles size={18}/></div><div><strong>Nursepro assistant</strong><span>Designed for approved app content only</span></div><button onClick={onClose} aria-label="Close assistant"><X size={19}/></button></div><div className="assistant-body"><div className="assistant-welcome"><Sparkles size={21}/><h3>How can I help you learn?</h3><p>Ask about a procedure or nursing skill. Answers will be grounded in reviewed Nursepro resources.</p></div>{notice&&<div className="grounding-note"><Info size={17}/><span>{notice}</span></div>}{matchedProcedure&&<button className="assistant-result" onClick={()=>{onOpenProcedure(matchedProcedure);onClose()}}><span><strong>{matchedProcedure.title}</strong><small>{matchedProcedure.category} · {matchedProcedure.status}</small></span><ArrowRight size={16}/></button>}<div className="grounding-note"><ShieldCheck size={17}/><span>If the approved library does not support an answer, I’ll say so rather than guess.</span></div></div><form className="assistant-input" onSubmit={submitQuestion}><input value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Ask about a procedure..." aria-label="Ask Nursepro assistant"/><button disabled={!question.trim()} aria-label="Send question"><Send size={17}/></button></form></section></div>;
}

export default function App() {
  const [tab,setTab]=useState('video'); const [level,setLevel]=useState('Basic'); const [detail,setDetail]=useState(null);
  const [saved,setSaved]=useState(()=>{try{return JSON.parse(localStorage.getItem('nursepro:saved')||'[]')}catch{return []}});
  const [preferences,setPreferences]=useState(()=>{try{return {...{largeText:false,reduceMotion:false,highContrast:false},...JSON.parse(localStorage.getItem('nursepro:preferences')||'{}')}}catch{return {largeText:false,reduceMotion:false,highContrast:false}}});
  const [assistant,setAssistant]=useState(false);
  useEffect(()=>{localStorage.setItem('nursepro:saved',JSON.stringify(saved))},[saved]);
  useEffect(()=>{localStorage.setItem('nursepro:preferences',JSON.stringify(preferences))},[preferences]);
  const updatePreference=(key,value)=>setPreferences(old=>({...old,[key]:value}));
  const toggleSave=id=>setSaved(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
  const openProcedure=item=>{if(item)setDetail(item)};
  const changeTab=t=>{setTab(t);setDetail(null);window.scrollTo({top:0,behavior:'smooth'})};
  return <div className={'app-shell '+(preferences.largeText?'large-text ':'')+(preferences.highContrast?'high-contrast ':'')+(preferences.reduceMotion?'reduce-motion':'')}><header className="topbar"><Brand/><div className="topbar-right"><span className="online-indicator"><i/> Learning hub</span><button className="header-avatar" onClick={()=>changeTab('more')} aria-label="Open more"><Menu size={19}/></button></div></header>
    <main className="main-layout"><aside className="side-rail"><div className="rail-label">LEARNING</div>{navItems.map(item=>{const Icon=item.icon;return <button key={item.id} className={tab===item.id?'rail-item active':'rail-item'} onClick={()=>changeTab(item.id)}><Icon size={19}/><span>{item.label}</span></button>})}<div className="rail-bottom"><div className="rail-tip"><Sparkles size={18}/><strong>Keep learning</strong><p>Small steps build confident practice.</p></div><span>VERSION 0.1.0</span></div></aside>
      <main className="content-area">{detail?<DetailView item={detail} onBack={()=>setDetail(null)} onVideo={()=>changeTab('video')}/>:tab==='video'?<VideoScreen level={level} setLevel={setLevel} onOpenProcedure={openProcedure}/>:tab==='read'?<ReadScreen level={level} setLevel={setLevel} onOpenProcedure={openProcedure} saved={saved} onSave={toggleSave}/>:tab==='quiz'?<QuizScreen level={level} setLevel={setLevel}/>:<MoreScreen saved={saved} onOpenProcedure={openProcedure} preferences={preferences} onPreferenceChange={updatePreference}/>}</main>
      <aside className="right-rail"><div className="right-card assistant-card"><div className="assistant-card-icon"><Sparkles size={19}/></div><span className="eyebrow">STUDY COMPANION</span><h3>Need a quick explanation?</h3><p>Ask questions using reviewed Nursepro learning resources.</p><button className="primary-btn full-btn" onClick={()=>setAssistant(true)}>Ask assistant <ArrowRight size={15}/></button><span className="grounded-caption"><ShieldCheck size={13}/> Grounded answers only</span></div><div className="right-card saved-card"><div className="saved-head"><Bookmark size={17}/><strong>Saved procedures</strong></div>{saved.length?procedures.filter(p=>saved.includes(p.id)).slice(0,3).map(p=><button key={p.id} onClick={()=>openProcedure(p)}>{p.title}<ChevronRight size={14}/></button>):<p>Bookmark procedures to find them quickly later.</p>}</div><div className="right-quote"><span>“</span><p>Good practice begins with good preparation.</p><small>NURSEPRO LEARNING</small></div></aside>
    </main>
    <nav className="mobile-nav" aria-label="Main navigation">{navItems.map(item=>{const Icon=item.icon;return <button key={item.id} className={tab===item.id?'active':''} onClick={()=>changeTab(item.id)}><Icon size={20}/><span>{item.label}</span></button>})}</nav>
    <button className="floating-assistant" onClick={()=>setAssistant(true)} aria-label="Open AI learning assistant"><Sparkles size={20}/><span>Ask AI</span></button>
    {assistant&&<Assistant onClose={()=>setAssistant(false)} onOpenProcedure={openProcedure}/>}
  </div>;
}