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

test('the Video section separates autoplaying embedded videos from minimal external YouTube cards', () => {
  assert.ok(appSource.includes('aria-label="Video type"'));
  assert.ok(appSource.includes('video.embedVerified === true && video.embedUrl'));
  assert.ok(appSource.includes('embeddableVideosForLocation={embeddableVideosForLocation}'));
  assert.ok(appSource.includes('autoplay=1&mute=1&playsinline=1'));
  assert.ok(appSource.includes('onTouchStart={handleTouchStart}'));
  assert.ok(appSource.includes('onTouchEnd={handleTouchEnd}'));
  assert.ok(appSource.includes('https://i.ytimg.com/vi/'));
  assert.ok(appSource.includes('ExternalVideoCard'));
  assert.ok(appSource.includes('onOpenProcedure(procedure)'));
  assert.ok(!appSource.includes('resource.note}</p>'));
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
  assert.ok(appSource.includes("aria-current={tab === item.id ? 'page' : undefined}"));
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
