import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, ExternalLink, Info, Search, Video, X, FileText, SlidersHorizontal, ChevronUp, ChevronDown, Grid3X3 } from 'lucide-react';
import { getVideoEmbedUrl, buildVideoPlayerUrl } from './platform/video-links.js';

const FAILURE_KEY = 'nursepro:video-playback-failures';
const readFailures = () => {
  try { return JSON.parse(localStorage.getItem(FAILURE_KEY) || '[]'); } catch { return []; }
};
const saveFailures = values => {
  try { localStorage.setItem(FAILURE_KEY, JSON.stringify([...values])); } catch { /* Storage may be unavailable. */ }
};
const relatedProcedures = (video, procedures) => {
  const ids = [...new Set([...(video.procedureIds || []), video.procedureId].filter(Boolean))];
  return ids.map(id => procedures.find(procedure => procedure.id === id)).filter(Boolean);
};

function ExternalCard({ video, procedures, onOpenProcedure, onOpenExternal }) {
  const [thumbnailFailed, setThumbnailFailed] = useState(false);
  const thumbnailSource = video.embedUrl || video.url || '';
  const youtubeId = thumbnailSource.match(/[?&]v=([^&]+)/)?.[1]
    || thumbnailSource.match(/youtu\.be\/([^?&/]+)/)?.[1]
    || thumbnailSource.match(/youtube(?:-nocookie)?\.com\/(?:embed|shorts|live)\/([^?&/]+)/)?.[1] || '';
  const thumbnail = video.thumbnailUrl || video.thumbnail || (youtubeId ? 'https://i.ytimg.com/vi/' + youtubeId + '/hqdefault.jpg' : '');
  const videoUrl = video.embedUrl || video.url;
  return <article className="external-video-card">
    <button type="button" className="external-video-thumb" onClick={() => onOpenExternal(videoUrl)} aria-label={'Open ' + (video.title || 'video')}>
      {thumbnail && !thumbnailFailed ? <img src={thumbnail} alt="" loading="lazy" onError={() => setThumbnailFailed(true)}/> : <span className="external-thumb-fallback"><Video size={30}/><small>Preview unavailable</small></span>}
      <span className="external-play"><ExternalLink size={20}/></span>
    </button>
    <div className="external-video-title"><div><strong>{video.title || 'Nursing procedure video'}</strong><small>{video.publisher || 'External resource'} · {procedures.length ? procedures.map(p => p.title).join(' · ') : video.track || 'Procedure resource'}</small></div></div>
    {procedures.length > 0 && <div className="external-video-procedure-links">{procedures.map(procedure => <button key={procedure.id} type="button" onClick={() => onOpenProcedure(procedure)}><BookOpen size={14}/>{procedure.title}</button>)}</div>}
    <button type="button" className="external-video-watch" onClick={() => onOpenExternal(videoUrl)}><ExternalLink size={15}/> Open video</button>
  </article>;
}

export default function VideoScreen({
  level, setLevel, onOpenProcedure, onOpenExternal, onSearch,
  embeddableVideosForLocation = [], approvedProceduresForLocation = [],
  completedVideos = {}, onVideoComplete, onVideoProgress,
  videoRequestId, onVideoRequestConsumed, resumePositions = {}, theme = 'system'
}) {
  const [category, setCategory] = useState('All');
  const [replayVideoId, setReplayVideoId] = useState(null);
  const [active, setActive] = useState(0);
  const [descriptionOpen, setDescriptionOpen] = useState(false);
  const [failures, setFailures] = useState(() => new Set(readFailures()));
  const [showExternalSwipeHint, setShowExternalSwipeHint] = useState(() => {
    try { return localStorage.getItem('nursepro:external-swipe-hint-seen') !== 'true'; }
    catch { return true; }
  });
  const dismissExternalSwipeHint = () => {
    setShowExternalSwipeHint(false);
    try { localStorage.setItem('nursepro:external-swipe-hint-seen', 'true'); } catch { /* Storage may be unavailable. */ }
  };
  const [apiReady, setApiReady] = useState(Boolean(typeof window !== 'undefined' && window.YT?.Player));
  const [systemTheme, setSystemTheme] = useState(() => typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  const playerTheme = theme === 'system' ? systemTheme : theme;
  const touchStart = useRef(null);
  const playerRef = useRef(null);
  const gestureLock = useRef(false);
  const handlers = useRef({});
  handlers.current = { onVideoComplete, onVideoProgress };

  const resources = embeddableVideosForLocation;
  const playableCandidates = useMemo(() => resources.filter(video => video.embedVerified !== false && Boolean(getVideoEmbedUrl(video)) && !failures.has(video.id)), [resources, failures]);
  const externalVideos = useMemo(() => resources.filter(video => getVideoEmbedUrl(video) && (video.embedVerified === false || failures.has(video.id))), [resources, failures]);
  const visibleVideos = useMemo(() => {
    const trackVideos = category === 'Basic' || category === 'Advanced'
      ? playableCandidates.filter(video => {
          const linked = relatedProcedures(video, approvedProceduresForLocation);
          return linked.some(procedure => procedure.level === category) || (!linked.length && video.track === category);
        })
      : playableCandidates;
    return trackVideos.filter(video => !completedVideos[video.id] || video.id === replayVideoId);
  }, [category, playableCandidates, approvedProceduresForLocation, completedVideos, replayVideoId]);
  const current = visibleVideos[Math.min(active, Math.max(visibleVideos.length - 1, 0))] || null;
  const currentProcedures = current ? relatedProcedures(current, approvedProceduresForLocation) : [];
  const description = currentProcedures.map(procedure => procedure.content ? [procedure.content.purpose, procedure.content.indications].filter(Boolean).join(' ') : '').filter(Boolean).join('\n\n') || 'No procedure description is available.';
  const playerUrl = current ? (() => {
    const url = buildVideoPlayerUrl(current);
    if (!url) return '';
    const parsed = new URL(url);
    parsed.searchParams.set('enablejsapi', '1');
    parsed.searchParams.set('origin', window.location.origin);
    parsed.searchParams.set('autoplay', '1');
    parsed.searchParams.set('playsinline', '1');
    const isLight = playerTheme === 'light';
    if (parsed.hostname.includes('youtube')) {
      // YouTube deprecated the theme parameter; its embedded HTML5 controls are always dark.
      parsed.searchParams.set('color', isLight ? 'red' : 'white');
    } else if (parsed.hostname === 'player.vimeo.com') {
      parsed.searchParams.set('color', isLight ? '1e40af' : '60a5fa');
    }
    const resume = resumePositions[current.id];
    if (resume > 0) parsed.searchParams.set('start', String(Math.floor(resume)));
    return parsed.toString();
  })() : '';

  useEffect(() => {
    if (!videoRequestId) return;
    const requested = playableCandidates.find(video => video.id === videoRequestId);
    if (requested) {
      const requestedCategory = requested.track === 'Advanced' ? 'Advanced' : 'Basic';
      const trackVideos = playableCandidates.filter(video => {
        const linked = relatedProcedures(video, approvedProceduresForLocation);
        return linked.some(procedure => procedure.level === requestedCategory) || (!linked.length && video.track === requestedCategory);
      });
      setCategory(requestedCategory);
      setReplayVideoId(videoRequestId);
      setActive(Math.max(0, trackVideos.findIndex(video => video.id === videoRequestId)));
    }
    onVideoRequestConsumed?.();
  }, [videoRequestId, playableCandidates, approvedProceduresForLocation]);

  useEffect(() => {
    if (!current || !playerRef.current) return undefined;
    let player;
    const markFailed = () => setFailures(previous => {
      const next = new Set(previous).add(current.id);
      saveFailures(next);
      return next;
    });
    try {
      if (window.YT?.Player && new URL(playerUrl).hostname.includes('youtube')) {
        player = new window.YT.Player(playerRef.current, {
          events: {
            onStateChange: event => {
              if (event.data === window.YT.PlayerState.PAUSED) {
                const seconds = event.target?.getCurrentTime?.() || 0;
                const duration = event.target?.getDuration?.() || 0;
                handlers.current.onVideoProgress?.(current.id, seconds, duration);
              } else if (event.data === window.YT.PlayerState.ENDED) {
                handlers.current.onVideoComplete?.(current.id);
                setReplayVideoId(null);
              }
            },
            onError: markFailed
          }
        });
      } else if (window.Vimeo?.Player && new URL(playerUrl).hostname === 'player.vimeo.com') {
        player = new window.Vimeo.Player(playerRef.current);
        player.on('pause', data => handlers.current.onVideoProgress?.(current.id, data?.seconds || 0, data?.duration || 0));
        player.on('ended', () => { handlers.current.onVideoComplete?.(current.id); setReplayVideoId(null); });
        player.on('error', markFailed);
      }
    } catch { /* Keep the original-provider fallback available. */ }
    return () => { try { player?.destroy?.(); } catch { /* Ignore player teardown failures. */ } };
  }, [current?.id, apiReady, playerTheme]);

  useEffect(() => {
    if (!current) return undefined;
    let cancelled = false;
    if (playerUrl && new URL(playerUrl).hostname.includes('youtube') && !window.YT?.Player) {
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previous?.();
        if (!cancelled) setApiReady(true);
      };
      if (!document.querySelector('script[data-nursepro-youtube-api]')) {
        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        script.dataset.nurseproYoutubeApi = 'true';
        document.head.appendChild(script);
      }
    }
    if (playerUrl && new URL(playerUrl).hostname === 'player.vimeo.com' && !window.Vimeo?.Player) {
      if (!document.querySelector('script[data-nursepro-vimeo-api]')) {
        const script = document.createElement('script');
        script.src = 'https://player.vimeo.com/api/player.js';
        script.async = true;
        script.dataset.nurseproVimeoApi = 'true';
        script.onload = () => { if (!cancelled) setApiReady(true); };
        document.head.appendChild(script);
      } else {
        const script = document.querySelector('script[data-nursepro-vimeo-api]');
        script.addEventListener('load', () => { if (!cancelled) setApiReady(true); }, { once: true });
      }
    }
    return () => { cancelled = true; };
  }, [current?.id]);

  useEffect(() => { if (window.YT?.Player) setApiReady(true); }, []);
  useEffect(() => {
    if (theme !== 'system' || !window.matchMedia) return undefined;
    const media = window.matchMedia('(prefers-color-scheme: light)');
    const sync = () => setSystemTheme(media.matches ? 'light' : 'dark');
    sync();
    media.addEventListener?.('change', sync);
    return () => media.removeEventListener?.('change', sync);
  }, [theme]);
  const move = direction => {
    setActive(index => Math.max(0, Math.min(visibleVideos.length - 1, index + direction)));
    setDescriptionOpen(false);
  };
  const onTouchStart = event => {
    if (event.touches?.length !== 1) return;
    const point = event.touches[0];
    touchStart.current = { x: point.clientX, y: point.clientY };
  };
  const onTouchEnd = event => {
    if (!touchStart.current) return;
    const point = event.changedTouches?.[0];
    if (!point) return;
    const dx = point.clientX - touchStart.current.x;
    const dy = point.clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dy) > 55 && Math.abs(dy) > Math.abs(dx) * 1.2) {
      move(dy < 0 ? 1 : -1);
    }
  };
  const onWheel = event => {
    if (gestureLock.current || Math.abs(event.deltaY) < 35) return;
    gestureLock.current = true;
    move(event.deltaY > 0 ? 1 : -1);
    window.setTimeout(() => { gestureLock.current = false; }, 450);
  };
  const setCategoryAndTrack = value => {
    setCategory(value);
    if (value === 'Basic' || value === 'Advanced') setLevel(value);
    setReplayVideoId(null);
    setActive(0);
    setDescriptionOpen(false);
  };
  const failCurrent = () => {
    if (!current) return;
    setFailures(previous => {
      const next = new Set(previous).add(current.id);
      saveFailures(next);
      return next;
    });
  };

  return <div className="video-screen video-library">
    <div className="video-library-controls" role="tablist" aria-label="Video categories">
      <button type="button" className="video-search-tab" onClick={onSearch} aria-label="Search videos" title="Search videos"><Search size={18}/></button>
      <button type="button" role="tab" aria-selected={category === 'All'} className={category === 'All' ? 'active' : ''} onClick={() => setCategoryAndTrack('All')}><Grid3X3 size={17}/><span>All</span></button>
      <button type="button" role="tab" aria-selected={category === 'Basic'} className={category === 'Basic' ? 'active' : ''} onClick={() => setCategoryAndTrack('Basic')}><FileText size={17}/><span>Basic</span></button>
      <button type="button" role="tab" aria-selected={category === 'Advanced'} className={category === 'Advanced' ? 'active' : ''} onClick={() => setCategoryAndTrack('Advanced')}><SlidersHorizontal size={17}/><span>Advanced</span></button>
      <button type="button" role="tab" aria-selected={category === 'External'} className={category === 'External' ? 'active' : ''} onClick={() => setCategoryAndTrack('External')}><ExternalLink size={16}/><span>External</span></button>
    </div>
    {category !== 'External' ? current ? <section className="embedded-video-feed" aria-label={category + ' playable nursing videos'}>
      {showExternalSwipeHint && visibleVideos.length > 1 && <div className="external-swipe-first-use video-swipe-first-use" role="note"><span aria-hidden="true">←</span><strong>Swipe up for the next video</strong><strong>Swipe down for the previous video</strong><span aria-hidden="true">→</span><button type="button" onClick={dismissExternalSwipeHint} aria-label="Dismiss swipe instructions">×</button></div>}
      <div className="embedded-video-stage video-vertical-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} onWheel={onWheel}>
        <div className="video-swipe-edge video-swipe-edge-left" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} aria-hidden="true"/>
        <div className="video-swipe-edge video-swipe-edge-right" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} aria-hidden="true"/>
        {playerUrl ? <iframe key={current.id + ':' + playerTheme} ref={node => { playerRef.current = node; }} title={current.title || 'Nursing procedure video'} src={playerUrl} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen onError={failCurrent}/> : <div className="video-empty-state">This video has no supported in-app player.</div>}
        <div className="video-action-rail">
          <button className="video-description-button" onClick={() => setDescriptionOpen(true)} aria-label="Show video description"><Info size={19}/></button>
          {currentProcedures.map(procedure => <button key={procedure.id} className="video-procedure-button" onClick={() => onOpenProcedure(procedure)} aria-label={'Open ' + procedure.title + ' procedure'}><BookOpen size={19}/></button>)}
          <button className="video-external-button" onClick={() => onOpenExternal(current.url)} aria-label="Open original video externally"><ExternalLink size={18}/></button>
          <div className="video-vertical-nav" aria-label="Video navigation">
            <button type="button" onClick={() => move(-1)} disabled={active <= 0} aria-label="Previous video"><ChevronUp size={21}/></button>
            <button type="button" onClick={() => move(1)} disabled={active >= visibleVideos.length - 1} aria-label="Next video"><ChevronDown size={21}/></button>
          </div>
        </div>
      </div>
      {descriptionOpen && <div className="video-description-backdrop" role="presentation" onClick={() => setDescriptionOpen(false)}><section className="video-description-dialog" role="dialog" aria-modal="true" aria-label="Video description" onClick={event => event.stopPropagation()}><button className="video-description-close" onClick={() => setDescriptionOpen(false)} aria-label="Close description"><X size={19}/></button><h2>{currentProcedures[0]?.title || current.title || 'Video description'}</h2><p>{description}</p></section></div>}
    </section> : <div className="video-empty-state">No playable videos in this category yet. Check External for videos that require the original link.</div>
    : <section className="external-video-page" aria-label="External procedure videos">
      <div className="external-video-grid">{externalVideos.map(video => <ExternalCard key={video.id} video={video} procedures={relatedProcedures(video, approvedProceduresForLocation)} onOpenProcedure={onOpenProcedure} onOpenExternal={onOpenExternal}/>)}{!externalVideos.length && <div className="video-empty-state">No external videos available.</div>}</div>
    </section>}
  </div>;
}
