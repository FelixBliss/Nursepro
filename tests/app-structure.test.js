import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const appSource = await readFile(new URL('../src/App.jsx', import.meta.url), 'utf8');
const videoSource = await readFile(new URL('../src/VideoScreen.jsx', import.meta.url), 'utf8');

test('primary learner navigation follows the Nursepro product structure', () => {
  const nav = appSource.match(/const navItems = \[([\s\S]*?)\];/);
  assert.ok(nav, 'Main navigation declaration must exist');
  const labels = [...nav[1].matchAll(/label: '([^']+)'/g)].map(match => match[1]);
  assert.deepEqual(labels, ['Video', 'Learning', 'Quiz', 'More']);
});

test('learner UI contains no country or practice-location selector or banner', () => {
  for (const forbidden of ['jurisdiction-picker','jurisdiction-status-notice','Practice location','Select practice location','Select state, province, territory or region']) {
    assert.ok(!appSource.includes(forbidden), 'Unexpected location UI: ' + forbidden);
  }
});

test('clinical references remain internal and are not exposed as an app destination or detail section', () => {
  for (const forbidden of ['Clinical references','Source verification register','sourceRegistry','<h2>References</h2>','session.questions[session.index].sources']) {
    assert.ok(!appSource.includes(forbidden), 'Unexpected learner-facing reference UI: ' + forbidden);
  }
});

test('More menu routes privacy, help, FAQ and feedback without notifications or account actions', () => {
  assert.match(appSource, /tab === 'more' \? <MoreScreen key="more-screen"/);
  assert.ok(appSource.includes("storedValue && typeof storedValue === 'object' && !Array.isArray(storedValue)'), 'More must tolerate invalid saved reminder data');
  for (const expected of [
    "heading: 'ABOUT & SETTINGS'",
    "heading: 'LEARNING TOOLS'",
    "heading: 'SUPPORT'",
    "id: 'about', icon: Info, title: 'About App'",
    "id: 'settings', icon: Settings, title: 'App Settings'",
    "id: 'saved', icon: Bookmark, title: 'Bookmarks & Saved'",
    "id: 'certificates', icon: Award, title: 'Certificates & Achievements'",
    "id: 'reminders', icon: CalendarClock, title: 'Study Reminders'",
    "id: 'history', icon: Clock3, title: 'Watch History'",
    "id: 'privacy', icon: ShieldCheck, title: 'Privacy Policy & Terms'",
    "id: 'help', icon: CircleHelp, title: 'Help Center'",
    "id: 'faq', icon: MessageCircle, title: 'Frequently Asked Questions'",
    "id: 'feedback', icon: Send, title: 'Send Feedback'",
    "expanded === 'certificates'",
    "expanded === 'reminders'",
    "expanded === 'history'",
    "expanded === 'help'",
    "expanded === 'faq'",
    "expanded === 'feedback'",
    "expanded === 'privacy'",
    "window.print()",
    "nursepro:study-reminder",
    "videoHistoryItems",
    "mailto:felixbliss1@gmail.com?subject=Nursepro%20Support%20Request"
  ]) assert.ok(appSource.includes(expected), 'Missing More destination or screen: ' + expected);
  assert.ok(appSource.includes("onOpenProcedure(item)"));
  assert.ok(appSource.includes("onOpenVideo(video)"));
  assert.ok(appSource.includes("mailto:felixbliss1@gmail.com"));
  assert.ok(!appSource.includes("Account & Sign Out"));
  assert.ok(!appSource.includes("aria-label=\"Study reminders\""));
});

test('Video has in-app search and category controls without an external-video destination', () => {
  for (const expected of [
    'className="video-search-tab"',
    'aria-label="Search videos"',
    "setCategoryAndTrack('Basic')",
    "setCategoryAndTrack('Advanced')",
    'Retry in app',
    "parsed.searchParams.set('autoplay', '1')",
    "parsed.searchParams.set('playsinline', '1')",
    "parsed.searchParams.set('enablejsapi', '1')",
    'onTouchStart={onTouchStart}',
    'onTouchEnd={onTouchEnd}',
    'https://i.ytimg.com/vi/',
    'video-description-dialog',
    'procedure.level'
  ]) assert.ok(videoSource.includes(expected), 'Missing video behavior: ' + expected);
  assert.ok(!videoSource.includes('mute=1'), 'Embedded videos must not force mute');
  assert.ok(appSource.includes("videoResourceCandidates.filter(video => video && (getVideoEmbedUrl(video) || getDirectVideoUrl(video)))"));
  assert.ok(appSource.includes('getVideoEmbedUrl(video) || getDirectVideoUrl(video)'));
  assert.ok(!appSource.includes("video.status === 'approved' && getVideoEmbedUrl(video)"));
  assert.ok(!videoSource.includes('External</span>'));
  assert.ok(!videoSource.includes('onOpenExternal'));
  assert.ok(videoSource.includes('aria-label="Previous video"'), 'Video feed must retain up/down navigation controls');
  assert.ok(videoSource.includes('aria-label="Next video"'));
});

test('the app shell has no top header/menu and uses the branded animated Nursepro splash', async () => {
  assert.ok(!appSource.includes('<header className="topbar">'));
  assert.ok(!appSource.includes('header-avatar'));
  assert.ok(appSource.includes('<SplashScreen onFinish={() => setSplash(false)} durationMs={4000}/>'));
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
  for (const forbidden of ['.jurisdiction-picker','.jurisdiction-status-notice','.jurisdiction-notice','.facility-profile-status']) {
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

test('Learning remains a flat searchable Basic and Advanced catalogue', () => {
  assert.ok(appSource.includes('readCatalogue.filter(item => {'));
  assert.ok(appSource.includes('const matchesTrack = track === \'All\' || item.level === track;'));
  assert.ok(!appSource.includes('function CategoryGroup('));
  assert.ok(!appSource.includes('<details className="category-group"'));
  assert.ok(!appSource.includes('category-strip'));
});
