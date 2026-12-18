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

test('More retains the agreed supporting app destinations', () => {
  for (const expected of [
    "id: 'about', icon: Info, title: 'About Nursepro'",
    "id: 'privacy', icon: ShieldCheck, title: 'Privacy & data'",
    "id: 'terms', icon: FileText, title: 'Terms of use'",
    "id: 'settings', icon: Settings, title: 'Settings'"
  ]) {
    assert.ok(appSource.includes(expected), 'Missing More destination: ' + expected);
  }
});

test('the Video section supports searching resources and opening their related procedure guides', () => {
  assert.ok(appSource.includes('const [videoQuery, setVideoQuery] = useState(\'\')'));
  assert.ok(appSource.includes('Search by procedure, video or publisher...'));
  assert.ok(appSource.includes('matchingCandidates.map(resource =>'));
  assert.ok(appSource.includes('onOpenProcedure(procedure)'));
});

test('location selector styling is absent from the learner app stylesheet', async () => {
  const styles = await readFile(new URL('../src/styles.css', import.meta.url), 'utf8');
  for (const forbidden of ['.jurisdiction-picker', '.jurisdiction-status-notice', '.jurisdiction-notice', '.facility-profile-status']) {
    assert.ok(!styles.includes(forbidden), 'Unexpected location selector style: ' + forbidden);
  }
});
