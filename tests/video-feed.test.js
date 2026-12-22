import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { videoResourceCandidates } from '../src/content/video-resources.js';
import { getVideoEmbedUrl } from '../src/platform/video-links.js';

const app = await readFile(new URL('../src/App.jsx', import.meta.url), 'utf8');
const videoScreen = await readFile(new URL('../src/VideoScreen.jsx', import.meta.url), 'utf8');
const theme = await readFile(new URL('../src/theme-overrides.css', import.meta.url), 'utf8');
const feed = await readFile(new URL('../src/video-feed-overrides.css', import.meta.url), 'utf8');

test('video player requests autoplay, inline mobile playback and the YouTube completion API', () => {
  assert.ok(videoScreen.includes("parsed.searchParams.set('autoplay', '1')"));
  assert.ok(videoScreen.includes("parsed.searchParams.set('playsinline', '1')"));
  assert.ok(videoScreen.includes("parsed.searchParams.set('enablejsapi', '1')"));
  assert.ok(videoScreen.includes('window.YT.PlayerState.ENDED'));
  assert.ok(videoScreen.includes("player.on('ended'"));
});

test('completed videos are persisted and excluded from automatic playback, with explicit replay support', () => {
  assert.ok(app.includes("writeStorage('nursepro:video-progress', videoProgress)"));
  assert.ok(app.includes('completed: { ...old.completed, [id]: new Date().toISOString() }'));
  assert.ok(videoScreen.includes('!completedVideos[video.id] || video.id === replayVideoId'));
  assert.ok(videoScreen.includes('setReplayVideoId(videoRequestId)'));
});

test('verified embed links remain visible in-app regardless of editorial review status', () => {
  assert.ok(app.includes('video.embedVerified === true && getVideoEmbedUrl(video)'));
  assert.ok(app.includes('video.embedVerified === true && getVideoEmbedUrl(video)) || null'));
  assert.ok(videoResourceCandidates.some(video => video.status === 'editorial_review_required' && video.embedVerified === true && getVideoEmbedUrl(video)));
  assert.ok(!app.includes("video.status === 'approved'"));
  assert.ok(videoScreen.includes('video.embedVerified !== false && Boolean(getVideoEmbedUrl(video)) && !failures.has(video.id)'));
  assert.ok(videoScreen.includes('getVideoEmbedUrl(video) && failures.has(video.id)'));
  assert.ok(videoScreen.includes('getVideoEmbedUrl(video) && failures.has(video.id)'));
  assert.ok(videoScreen.includes('<Grid3X3 size={17}/>'));
  assert.ok(videoScreen.includes("category === 'All'"));
  assert.ok(videoScreen.includes('<span>All</span>'));
});

test('video search includes only actual video resources and routes external-only resources to their player URL', () => {
  assert.ok(app.includes('videos={embeddableVideosForLocation.filter(video => getVideoEmbedUrl(video)).map(video => ({ ...video, procedure:'));
  assert.ok(app.includes('getVideoEmbedUrl(video) ? openVideo(video) : openExternal(video.embedUrl || video.url)'));
  assert.ok(videoScreen.includes('Boolean(getVideoEmbedUrl(video)) && !failures.has(video.id)'));
  assert.ok(videoScreen.includes('className="video-search-tab"'));
});

test('first-use swipe guidance explains vertical navigation and is remembered', () => {
  assert.ok(videoScreen.includes('Swipe up for the next video'));
  assert.ok(videoScreen.includes('Swipe down for the previous video'));
  assert.ok(videoScreen.includes("'nursepro:external-swipe-hint-seen'"));
  assert.ok(videoScreen.includes("localStorage.setItem('nursepro:external-swipe-hint-seen', 'true')"));
  assert.ok(videoScreen.includes('Math.abs(dy) > 55'));
  assert.ok(videoScreen.includes('move(dy < 0 ? 1 : -1)'));
  assert.ok(videoScreen.includes('video-vertical-nav'));
  assert.ok(videoScreen.includes('ChevronUp'));
  assert.ok(videoScreen.includes('ChevronDown'));
});

test('description and procedure actions are stacked in a vertical rail', () => {
  assert.ok(videoScreen.includes('video-action-rail'));
  assert.ok(videoScreen.includes('video-description-button'));
  assert.ok(videoScreen.includes('video-procedure-button'));
  assert.ok(feed.includes('flex-direction:column!important'));
});

test('light and dark themes keep the video player stage matched to the app theme', () => {
  assert.ok(feed.includes('.app-shell.theme-light .video-vertical-stage{background:#fff'));
  assert.ok(feed.includes('.app-shell.theme-dark .video-vertical-stage{background:#050505'));
  assert.ok(videoScreen.includes("window.matchMedia('(prefers-color-scheme: light)')"));
  assert.ok(videoScreen.includes('const isLight = playerTheme === \'light\';'));
  assert.ok(theme.includes('--app-bg:#000000'));
  assert.ok(theme.includes('--app-bg:#ffffff'));
});

test('External tab contains only resources that actually fail in-app playback', () => {
  assert.ok(videoScreen.includes('const externalVideos = useMemo'));
  assert.ok(videoScreen.includes('externalVideos.map(video => <ExternalCard'));
  assert.ok(videoScreen.includes('relatedProcedures(video, approvedProceduresForLocation)'));
  assert.ok(videoScreen.includes('Open video'));
  assert.ok(!videoScreen.includes('Open original video'));
  assert.ok(!videoScreen.includes('video.embedVerified === false || failures.has(video.id)'));
  assert.ok(videoScreen.includes('onOpenExternal(videoUrl)'));
});

test('fall-prevention patient education video is clearly identified as supplementary', () => {
  const item = videoResourceCandidates.find(video => /fall/i.test(video.title) && /Fortis/i.test(video.publisher || ''));
  assert.ok(item);
  assert.match(item.note, /supplementary patient-education resource/i);
});

test('practical nursing video candidates have a player link and a procedure mapping', () => {
  assert.ok(videoResourceCandidates.length >= 180);
  for (const video of videoResourceCandidates) {
    assert.ok(video.id && video.title && video.url);
    assert.ok(/^https:\/\//.test(video.url));
    assert.ok(video.procedureId || video.procedureIds?.length);
  }
});

test('uses an official Vimeo player URL for Vimeo resources', () => {
  assert.equal(getVideoEmbedUrl({ url: 'https://vimeo.com/123456789' }), 'https://player.vimeo.com/video/123456789');
});

test('uses an official YouTube privacy-enhanced player for watch links', () => {
  assert.equal(getVideoEmbedUrl({ url: 'https://www.youtube.com/watch?v=abc123' }), 'https://www.youtube-nocookie.com/embed/abc123');
});

test('preserves an explicitly supplied official provider embed URL', () => {
  assert.equal(getVideoEmbedUrl({ url: 'https://example.org/lesson', embedUrl: 'https://www.youtube.com/embed/abc123' }), 'https://www.youtube.com/embed/abc123');
  assert.equal(getVideoEmbedUrl({ embedUrl: 'https://www.youtube.com/embed/abc123' }), 'https://www.youtube.com/embed/abc123');
});

test('rejects unsupported providers and unsafe schemes', () => {
  assert.equal(getVideoEmbedUrl({ url: 'javascript:alert(1)' }), null);
  assert.equal(getVideoEmbedUrl({ url: 'https://example.org/video' }), null);
});
