import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Info, Search, X, FileText, SlidersHorizontal, ChevronUp, ChevronDown, Grid3X3, RefreshCw } from 'lucide-react';
import { getVideoEmbedUrl, getDirectVideoUrl, buildVideoPlayerUrl } from './platform/video-links.js';

const youtubeThumbnailFor = video => {
  if (video?.thumbnailUrl || video?.thumbnail) return video.thumbnailUrl || video.thumbnail;
  try {
    const source = new URL(video?.embedUrl || video?.url || '');
    const host = source.hostname.toLowerCase();
    const parts = source.pathname.split('/').filter(Boolean);
    const id = source.searchParams.get('v') ||
      (host.includes('youtu.be') ? parts[0] : ['embed', 'shorts', 'live'].includes(parts[0]) ? parts[1] : '');
    return id ? 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg' : '';
  } catch { return ''; }
};

const relatedProcedures = (video, procedures) => {
  const ids = [...new Set([...(video.procedureIds || []), video.procedureId].filter(Boolean))];
  return ids.map(id => procedures.find(procedure => procedure.id === id)).filter(Boolean);
};

export default function VideoScreen({
  level, setLevel, onOpenProcedure, onSearch,
  embeddableVideosForLocation = [], approvedProceduresForLocation = [],
  completedVideos = {}, onVideoComplete, onVideoProgress,
  videoRequestId, onVideoRequestConsumed, resumePositions = {}, theme = 'system'
}) {
  const [category, setCategory] = useState('All');
  const [replayVideoId, setReplayVideoId] = useState(null);
  const [active, setActive] = useState(0);
  const [descriptionOpen, setDescriptionOpen] = useState(false);
  const [playerError, setPlayerError] = useState(false);
  const [playerReady, setPlayerReady] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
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
  const playableCandidates = useMemo(() => resources.filter(video => Boolean(getVideoEmbedUrl(video) || getDirectVideoUrl(video))), [resources]);
  const visibleVideos = useMemo(() => {
    const trackVideos = category === 'Basic' || category === 'Advanced'
      ? playableCandidates.filter(video => {
          const linked = relatedProcedures(video, approvedProceduresForLocation);
          return linked.some(procedure => procedure.level === category) || (!linked.length && video.track === category);
        })
      : playableCandidates;
    const pending = trackVideos.filter(video => !completedVideos[video.id] || video.id === replayVideoId);
    return pending.length ? pending : trackVideos;
  }, [category, playableCandidates, approvedProceduresForLocation, completedVideos, replayVideoId]);
  const current = visibleVideos[Math.min(active, Math.max(visibleVideos.length - 1, 0))] || null;
  const currentProcedures = current ? relatedProcedures(current, approvedProceduresForLocation) : [];
  const description = currentProcedures.map(procedure => procedure.content ? [procedure.content.purpose, procedure.content.indications].filter(Boolean).join(' ') : '').filter(Boolean).join('\n\n') || 'No procedure description is available.';
  const directVideoUrl = current ? getDirectVideoUrl(current) : null;
  const thumbnailUrl = current ? youtubeThumbnailFor(current) : '';
  const playerUrl = current && !directVideoUrl ? (() => {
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
    if (!current || directVideoUrl || !playerRef.current) return undefined;
    let player;
    const markPlayerError = () => setPlayerError(true);
    try {
      if (window.YT?.Player && new URL(playerUrl).hostname.includes('youtube')) {
        player = new window.YT.Player(playerRef.current, {
          events: {
            onReady: () => setPlayerReady(true),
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
            onError: markPlayerError
          }
        });
      } else if (window.Vimeo?.Player && new URL(playerUrl).hostname === 'player.vimeo.com') {
        player = new window.Vimeo.Player(playerRef.current);
        player.ready().then(() => setPlayerReady(true)).catch(() => setPlayerError(true));
        player.on('pause', data => handlers.current.onVideoProgress?.(current.id, data?.seconds || 0, data?.duration || 0));
        player.on('ended', () => { handlers.current.onVideoComplete?.(current.id); setReplayVideoId(null); });
        player.on('error', markPlayerError);
      }
    } catch { setPlayerError(true); }
    return () => { try { player?.destroy?.(); } catch { /* Ignore player teardown failures. */ } };
  }, [current?.id, apiReady, playerTheme, directVideoUrl]);

  useEffect(() => { setPlayerError(false); setPlayerReady(false); }, [current?.id]);

  useEffect(() => {
    if (!current || directVideoUrl) return undefined;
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
  }, [current?.id, directVideoUrl]);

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

  return <div className="video-screen video-library">
    <div className="video-library-controls" role="tablist" aria-label="Video categories">
      <button type="button" className="video-search-tab" onClick={onSearch} aria-label="Search videos" title="Search videos"><Search size={18}/></button>
      <button type="button" role="tab" aria-selected={category === 'All'} className={category === 'All' ? 'active' : ''} onClick={() => setCategoryAndTrack('All')}><Grid3X3 size={17}/><span>All</span></button>
      <button type="button" role="tab" aria-selected={category === 'Basic'} className={category === 'Basic' ? 'active' : ''} onClick={() => setCategoryAndTrack('Basic')}><FileText size={17}/><span>Basic</span></button>
      <button type="button" role="tab" aria-selected={category === 'Advanced'} className={category === 'Advanced' ? 'active' : ''} onClick={() => setCategoryAndTrack('Advanced')}><SlidersHorizontal size={17}/><span>Advanced</span></button>
    </div>
    {current ? <section className="embedded-video-feed" aria-label={category + ' playable nursing videos'}>
      {showExternalSwipeHint && visibleVideos.length > 1 && <div className="external-swipe-first-use video-swipe-first-use" role="note"><span aria-hidden="true">←</span><strong>Swipe up for the next video</strong><strong>Swipe down for the previous video</strong><span aria-hidden="true">→</span><button type="button" onClick={dismissExternalSwipeHint} aria-label="Dismiss swipe instructions">×</button></div>}
      <div className="embedded-video-stage video-vertical-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} onWheel={onWheel}>
        <div className="video-swipe-edge video-swipe-edge-left" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} aria-hidden="true"/>
        <div className="video-swipe-edge video-swipe-edge-right" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} aria-hidden="true"/>
        {directVideoUrl ? <video key={current.id + ':' + reloadKey} poster={thumbnailUrl || undefined} controls autoPlay playsInline preload="metadata" onEnded={() => { onVideoComplete?.(current.id); setReplayVideoId(null); }} onPause={event => onVideoProgress?.(current.id, event.currentTarget.currentTime, event.currentTarget.duration)} onError={() => setPlayerError(true)}><source src={directVideoUrl}/></video> : playerUrl ? <iframe key={current.id + ':' + playerTheme + ':' + reloadKey} ref={node => { playerRef.current = node; }} title={current.title || 'Nursing procedure video'} src={playerUrl} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen onLoad={() => setPlayerReady(true)} onError={() => setPlayerError(true)}/> : <div className="video-empty-state">This video has no supported in-app player.</div>}
        {thumbnailUrl && !playerReady && !directVideoUrl && <img className="video-player-poster" src={thumbnailUrl} alt="" loading="eager"/>}
        {playerError && <div className="video-player-error" role="alert"><strong>Video could not load inside Nursepro.</strong><button type="button" onClick={() => { setPlayerError(false); setReloadKey(value => value + 1); }}><RefreshCw size={15}/> Retry in app</button></div>}
        <div className="video-action-rail">
          <button className="video-description-button" onClick={() => setDescriptionOpen(true)} aria-label="Show video description"><Info size={19}/></button>
          {currentProcedures.map(procedure => <button key={procedure.id} className="video-procedure-button" onClick={() => onOpenProcedure(procedure)} aria-label={'Open ' + procedure.title + ' procedure'}><BookOpen size={19}/></button>)}
          <div className="video-vertical-nav" aria-label="Video navigation">
            <button type="button" onClick={() => move(-1)} disabled={active <= 0} aria-label="Previous video"><ChevronUp size={21}/></button>
            <button type="button" onClick={() => move(1)} disabled={active >= visibleVideos.length - 1} aria-label="Next video"><ChevronDown size={21}/></button>
          </div>
        </div>
      </div>
      {descriptionOpen && <div className="video-description-backdrop" role="presentation" onClick={() => setDescriptionOpen(false)}><section className="video-description-dialog" role="dialog" aria-modal="true" aria-label="Video description" onClick={event => event.stopPropagation()}><button className="video-description-close" onClick={() => setDescriptionOpen(false)} aria-label="Close description"><X size={19}/></button><h2>{currentProcedures[0]?.title || current.title || 'Video description'}</h2><p>{description}</p></section></div>}
    </section> : <div className="video-empty-state">No in-app videos are available in this category yet.</div>}
  </div>;
}
