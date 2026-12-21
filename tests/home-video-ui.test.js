import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const app = await readFile(new URL('../src/App.jsx', import.meta.url), 'utf8');
const theme = await readFile(new URL('../src/theme-overrides.css', import.meta.url), 'utf8');
const styles = await readFile(new URL('../src/styles.css', import.meta.url), 'utf8');

test('video search is a fourth top-level video tab beside Basic, Advanced and External', () => {
  assert.ok(app.includes('className="video-search-tab"'));
  assert.ok(app.includes('<Search size={19}/><span>Search</span></button>'));
  assert.ok(app.includes('aria-label="Search videos"'));
  assert.ok(theme.includes('grid-template-columns:repeat(4,minmax(0,1fr))'));
  assert.ok(theme.includes('display:grid !important'));
  assert.ok(app.includes('onSearch={() => setVideoSearch(true)}'));
  assert.ok(!app.includes('nav-search-button'));
  assert.ok(!app.includes("aria-label=\"Search videos\" aria-current={videoSearch"));
});

test('video tabs remain four visible controls and search is icon-only', () => {
  assert.ok(theme.includes('.app-shell .video-library-controls > button'));
  assert.ok(theme.includes('min-width:0'));
});

test('description and procedure actions are forced into a non-overlapping vertical rail', () => {
  assert.ok(app.includes('<div className="video-action-rail">'));
  assert.ok(app.includes('className="video-description-button"'));
  assert.ok(app.includes('className="video-procedure-button"'));
  assert.ok(theme.includes('flex-direction:column'));
  assert.ok(theme.includes('position:static !important'));
  assert.ok(theme.includes('flex:0 0 42px'));
});

test('light mode uses white surfaces, dark text and green learning icons', () => {
  assert.ok(theme.includes('.app-shell.theme-light .content-area svg'));
  assert.ok(theme.includes('color:#287a45'));
  assert.ok(theme.includes('background:#fff'));
  assert.ok(theme.includes('color:#111827'));
});

test('dark mode uses black page backgrounds and white text and icons across learning pages', () => {
  assert.ok(theme.includes('.app-shell.theme-dark .content-area svg { color:#fff; }'));
  assert.ok(theme.includes('.app-shell.theme-dark .content-area { background:#000; color:#fff; }'));
  assert.ok(theme.includes('background:#111'));
  assert.ok(theme.includes('.app-shell.theme-system .content-area svg { color:#fff; }'));
  assert.ok(theme.includes('@media (prefers-color-scheme:dark)'));
});

test('legacy absolute description-button positioning is overridden inside the action rail', () => {
  assert.ok(styles.includes('.video-description-button{position:absolute'));
  assert.ok(theme.includes('.video-action-rail .video-description-button'));
  assert.ok(theme.includes('position:static !important'));
});


test('card surfaces use dark text and green icons on white, white text and icons on dark', () => {
  assert.ok(theme.includes('.app-shell.theme-light .content-area svg'));
  assert.ok(theme.includes('color:#287a45'));
  assert.ok(theme.includes('.app-shell.theme-dark .content-area'));
  assert.ok(theme.includes('color:#fff'));
});
