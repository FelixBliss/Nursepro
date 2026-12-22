import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const app = await readFile(new URL('../src/App.jsx', import.meta.url), 'utf8');
const video = await readFile(new URL('../src/VideoScreen.jsx', import.meta.url), 'utf8');
const theme = await readFile(new URL('../src/theme-overrides.css', import.meta.url), 'utf8');
const feed = await readFile(new URL('../src/video-feed-overrides.css', import.meta.url), 'utf8');
const refresh = await readFile(new URL('../src/ui-refresh.css', import.meta.url), 'utf8');
const styles = await readFile(new URL('../src/styles.css', import.meta.url), 'utf8');

test('video search is a fourth control beside All, Basic and Advanced', () => {
  assert.ok(video.includes('className="video-search-tab"'));
  assert.ok(video.includes('aria-label="Search videos"'));
  assert.ok(video.includes("setCategoryAndTrack('Basic')"));
  assert.ok(video.includes("setCategoryAndTrack('Advanced')"));
  assert.ok(!video.includes("setCategoryAndTrack('External')"));
  assert.ok(!video.includes('onOpenExternal'));
  assert.ok(app.includes('onSearch={() => setVideoSearch(true)}'));
});

test('video controls remain four visible items with icon-only search', () => {
  assert.ok(feed.includes('.app-shell .video-library-controls'));
  assert.ok(feed.includes('flex-flow:row nowrap!important'));
  assert.ok(feed.includes('.video-library-controls .video-search-tab'));
});

test('description and procedure actions are stacked in a non-overlapping vertical rail', () => {
  assert.ok(video.includes('<div className="video-action-rail">'));
  assert.ok(video.includes('className="video-description-button"'));
  assert.ok(video.includes('className="video-procedure-button"'));
  assert.ok(feed.includes('flex-direction:column!important'));
  assert.ok(feed.includes('position:absolute!important'));
  assert.ok(feed.includes('flex:0 0 40px!important'));
});

test('light mode uses white surfaces, dark text and blue learning icons', () => {
  assert.ok(theme.includes('.app-shell.theme-light .content-area,'));
  assert.ok(theme.includes('.app-shell.theme-system .content-area { background:#fff; color:#111827; }'));
  assert.ok(theme.includes('background:#fff'));
  assert.ok(theme.includes('color:#111827'));
  assert.ok(feed.includes('color:#1e40af!important'));
});

test('dark mode uses black page backgrounds and white text and icons across learning pages', () => {
  assert.ok(theme.includes('.app-shell.theme-dark .content-area { background:#000; color:#fff; }'));
  assert.ok(theme.includes('background:#111'));
  assert.ok(theme.includes('.app-shell.theme-dark .mobile-nav button svg { color:#fff; }'));
  assert.ok(theme.includes('@media (prefers-color-scheme:dark)'));
});

test('theme tokens retain readable blue accents and full surface definitions', () => {
  assert.ok(refresh.includes('--accent: #1e40af;'));
  assert.ok(refresh.includes('--accent: #1d4ed8;'));
  assert.ok(refresh.includes('--surface: #ffffff;'));
  assert.ok(refresh.includes('--surface: #0b172e;'));
  assert.ok(refresh.includes('--line: #334155;'));
});

test('card surfaces use dark text on white and white text on dark', () => {
  assert.ok(theme.includes('.app-shell.theme-dark .procedure-card'));
  assert.ok(theme.includes('background:#111'));
  assert.ok(theme.includes('color:#fff'));
  assert.ok(theme.includes('.app-shell.theme-light .content-area'));
});

test('the video feed uses vertical touch gestures and retains up/down navigation controls', () => {
  assert.ok(video.includes('Math.abs(dy) > 55'));
  assert.ok(video.includes('move(dy < 0 ? 1 : -1)'));
  assert.ok(video.includes('aria-label="Previous video"'));
  assert.ok(video.includes('aria-label="Next video"'));
});

test('legacy absolute description-button positioning does not overlap the action rail', () => {
  assert.ok(styles.includes('.video-description-button{position:absolute'));
  assert.ok(feed.includes('.video-vertical-stage .video-action-rail'));
  assert.ok(feed.includes('flex-direction:column!important'));
});
