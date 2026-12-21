import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const appSource = await readFile(new URL('../src/App.jsx', import.meta.url), 'utf8');

test('primary learner navigation follows the Nursepro product structure', () => {
  const nav = appSource.match(/const navItems = \[([\s\S]*?)\];/);
  assert.ok(nav, 'Main navigation declaration must exist');
  const labels = [...nav[1].matchAll(/label: '([^']+)'/g)].map(match => match[1]);
  assert.deepEqual(labels, ['Video', 'Learning', 'Quiz', 'More']);
});

test('learner UI contains no country or practice-location selector or banner', () => {
  for (const forbidden of [
    'jurisdiction-picker',
    'jurisdiction-status-notice',
    'Practice location',
    'Select practice location',
    'Select state, province, territory or region'
  ]) {
    assert.ok(!appSource.includes(forbidden), 'Unexpected location UI: ' + forbidden);
  }
});

test('clinical references remain internal and are not exposed as an app destination or detail section', () => {
  for (const forbidden of [
    'Clinical references',
    'Source verification register',
    'sourceRegistry',
    '<h2>References</h2>',
    'session.questions[session.index].sources'
  ]) {
    assert.ok(!appSource.includes(forbidden), 'Unexpected learner-facing reference UI: ' + forbidden);
  }
});

test('More groups app information, settings, support and saved procedures into four sections', () => {
  for (const expected of [
    "id: 'about', icon: Info, title: 'About Nursepro'",
    "id: 'settings', icon: Settings, title: 'Settings'",
    "id: 'support', icon: CircleHelp, title: 'Support & app reports'",
    "id: 'saved', icon: Bookmark, title: 'Saved procedures'",
    "Developer",
    "Bliss Innovation",
    "Privacy & data",
    "Terms of use",
    "felixbliss1@gmail.com"
  ]) {
    assert.ok(appSource.includes(expected), 'Missing More section content: ' + expected);
  }
  assert.ok(!appSource.includes("id: 'privacy'"), 'Privacy must not be a top-level More section');
  assert.ok(!appSource.includes("id: 'terms'"), 'Terms must not be a top-level More section');
});

test('the Video screen has Basic, Advanced and External full-width tabs with swipeable unmuted playback', () => {
  for (const expected of [
    "onClick={() => { setLevel('Basic'); setMode('embedded'); setReplayVideoId(null); setActive(0); }}>Basic",
    "onClick={() => { setLevel('Advanced'); setMode('embedded'); setReplayVideoId(null); setActive(0); }}>Advanced",
    "onClick={() => { setMode('external'); setReplayVideoId(null); setActive(0); }}>External",
    'video.embedVerified === true',
    'autoplay=1&playsinline=1',
    'onTouchStart={handleTouchStart}',
    'onTouchEnd={handleTouchEnd}',
    'https://i.ytimg.com/vi/',
    'video-description-dialog',
    'procedure.level'
  ]) assert.ok(appSource.includes(expected), 'Missing video behavior: ' + expected);
  assert.ok(!appSource.includes('mute=1'), 'Embedded videos must not force mute');
  assert.ok(!appSource.includes('Previous video'), 'Video navigation must not use arrow controls');
  assert.ok(!appSource.includes('In-app</button>'), 'The video tabs must not expose an In-app category');
});
test('the app shell has no top header/menu and uses the branded animated Nursepro splash', async () => {
  assert.ok(!appSource.includes('<header className="topbar">'));
  assert.ok(!appSource.includes('header-avatar'));
  assert.ok(appSource.includes('<SplashScreen onFinish={() => setSplash(false)} durationMs={2600}/>'));
  const splash = await readFile(new URL('../src/SplashScreen.jsx', import.meta.url), 'utf8');
  const splashStyles = await readFile(new URL('../src/splash-screen.css', import.meta.url), 'utf8');
  assert.ok(splash.includes("import logoSource from './file_00000000ebd48243b0dc27ffa160eb81.png'"));
  assert.ok(splash.includes('MASTER CLINICAL PROCEDURES &amp; QUIZZES'));
  assert.ok(splash.includes('Powered by'));
  assert.ok(splash.includes('bliss Innovation'));
  assert.ok(splash.includes('nursepro-wave-glow'));
  assert.ok(splashStyles.includes('#081838'));
  assert.ok(splashStyles.includes('splash-v2-spin'));
  assert.ok(splashStyles.includes('prefers-reduced-motion'));
  assert.ok(appSource.includes('<option value="system">System</option>'));
  assert.ok(appSource.includes('<option value="light">Light</option>'));
  assert.ok(appSource.includes('<option value="dark">Dark</option>'));
});

test('location selector styling is absent from the learner app stylesheet', async () => {
  const styles = await readFile(new URL('../src/styles.css', import.meta.url), 'utf8');
  for (const forbidden of ['.jurisdiction-picker', '.jurisdiction-status-notice', '.jurisdiction-notice', '.facility-profile-status']) {
    assert.ok(!styles.includes(forbidden), 'Unexpected location selector style: ' + forbidden);
  }
});

test('keyboard users can skip navigation and identify the active destination', () => {
  assert.ok(appSource.includes('className="skip-link" href="#main-content"'));
  assert.ok(appSource.includes('id="main-content" tabIndex={-1}'));
  assert.ok(appSource.includes("aria-current={tab === item.id && !videoSearch ? 'page' : undefined}"));
});

test('quiz progress and answer feedback expose accessible status semantics', () => {
  assert.ok(appSource.includes('role="progressbar" aria-label="Quiz question progress"'));
  assert.ok(appSource.includes('role="status" aria-live="polite"'));
});

test('keyboard focus indicators cover links and form controls, not only buttons', async () => {
  const styles = await readFile(new URL('../src/styles.css', import.meta.url), 'utf8');
  assert.ok(styles.includes('a:focus-visible'));
  assert.ok(styles.includes('select:focus-visible'));
  assert.ok(styles.includes('.skip-link:focus'));
});

test('accessibility preferences include high contrast, large text and reduced motion styles', async () => {
  const styles = await readFile(new URL('../src/styles.css', import.meta.url), 'utf8');
  assert.ok(styles.includes('.large-text'));
  assert.ok(styles.includes('.high-contrast'));
  assert.ok(styles.includes('.reduce-motion'));
});


test('Learning procedures are filtered into strict Basic and Advanced tracks without expandable groups or category chips', () => {
  assert.ok(appSource.includes("filterProcedures(readCatalogue, { level, query })"));
  assert.ok(!appSource.includes('category-strip'));
  assert.ok(!appSource.includes('CategoryGroup'));
  assert.ok(!appSource.includes('<details className="category-group"'));
  assert.ok(appSource.includes('filtered.map(item => <ProcedureCard'));
});

test('procedure detail item sections are expandable while step-by-step instructions stay visible', () => {
  assert.ok(appSource.includes('<details className="detail-accordion detail-content-section"'));
  assert.ok(appSource.includes('<section className="detail-content-section detail-steps-section"'));
  assert.ok(appSource.includes("['Step-by-step procedure', content.steps]"));
});
