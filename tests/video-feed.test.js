import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { videoResourceCandidates } from '../src/content/video-resources.js';
import { getVideoEmbedUrl } from '../src/platform/video-links.js';

const app = await readFile(new URL('../src/App.jsx', import.meta.url), 'utf8');
const videoScreen = await readFile(new URL('../src/VideoScreen.jsx', import.meta.url), 'utf8');
const theme = await readFile(new URL('../src/theme-overrides.css', import.meta.url), 'utf8');
const refresh = await readFile(new URL('../src/ui-refresh.css', import.meta.url), 'utf8');

test('video player requests autoplay and enables the YouTube completion API', () => {
  assert.ok(app.includes('autoplay=1&playsinline=1&enablejsapi=1'));
  assert.ok(app.includes('https://www.youtube.com/iframe_api'));
  assert.ok(app.includes('event.data === 0'));
});

test('completed videos are persisted and excluded from the automatic feed', () => {
  assert.ok(app.includes("writeStorage('nursepro:video-progress', videoProgress)"));
  assert.ok(app.includes('!completedVideos[video.id] || video.id === replayVideoId'));
  assert.ok(app.includes("id: 'history', icon: Clock3, title: 'Watch history'"));
});

test('video search suggestions come only from verified embeddable video catalogue entries', () => {
  assert.ok(app.includes('function VideoSearchScreen'));
  assert.ok(app.includes('videos.filter(video =>'));
  assert.ok(app.includes('onSelect={openVideo}'));
  assert.ok(app.includes('className="video-search-tab"'));
  assert.ok(app.includes('onSearch={() => setVideoSearch(true)}'));
  assert.ok(!app.includes('nav-search-button'));
});

test('first-use swipe guidance explains both directions and is remembered', () => {
  assert.ok(app.includes('Swipe left for the next video'));
  assert.ok(app.includes('Swipe right for the previous video'));
  assert.ok(app.includes("writeStorage('nursepro:video-swipe-hint-seen', true)"));
});

test('description and procedure actions are stacked in a vertical rail', () => {
  assert.ok(app.includes('video-action-rail'));
  assert.ok(theme.includes('.video-action-rail {'));
  assert.ok(theme.includes('flex-direction:column'));
});

test('light and dark system themes use the requested background and navigation contrast', () => {
  assert.ok(theme.includes('--app-bg:#000000'));
  assert.ok(theme.includes('--nav-active:#ffffff'));
  assert.ok(theme.includes('--app-bg:#ffffff'));
  assert.ok(theme.includes('--nav-active:#287a45'));
  assert.ok(theme.includes('@media (prefers-color-scheme:dark)'));
});

test('external tab lists every linked resource instead of only the first resource per procedure', () => {
  assert.ok(videoScreen.includes('const externalVideos = useMemo'));
  assert.ok(videoScreen.includes('externalVideos.map(video => <ExternalCard'));
  assert.ok(videoScreen.includes('relatedProcedures(video, approvedProceduresForLocation)'));
  assert.ok(videoScreen.includes('procedures.map(procedure => <button'));
  assert.ok(videoScreen.includes('onOpenExternal(video.url)'));
});

test('embedded video title remains white in light, dark and system themes', () => {
  assert.ok(refresh.includes('.embedded-video-footer > span { color: #ffffff; }'));
});

test('fall-prevention patient education video is mapped as an external supporting resource', () => {
  const resource = videoResourceCandidates.find(video => video.id === 'fortis-fall-prevention-education-b043');
  assert.ok(resource);
  assert.equal(resource.procedureId, 'B-043');
  assert.equal(resource.track, 'Basic');
  assert.equal(resource.embedVerified, undefined);
  assert.match(resource.note, /supplementary patient-education resource/);
});

import { learningProcedures } from '../src/content/learning-content.js';

test('practical nursing video candidates have a player link and are linked to their procedures', () => {
  const expectedProcedureIds = [
    'B-001', 'B-002', 'B-003', 'B-008', 'B-009', 'B-010', 'B-011', 'B-026', 'B-049', 'B-051', 'B-057',
    'B-012', 'B-017', 'B-024', 'B-025', 'B-050', 'B-030', 'B-032', 'B-035', 'B-036', 'B-044', 'B-048', 'B-055', 'B-056', 'B-067', 'B-068',
    'B-115', 'A-036'
  ];
  for (const procedureId of expectedProcedureIds) {
    const resource = videoResourceCandidates.find(video =>
      video && video.procedureId === procedureId &&
      Boolean(getVideoEmbedUrl(video))
    );
    assert.ok(resource, `Expected a playable video candidate for ${procedureId}`);
    const procedure = learningProcedures.find(item => item.id === procedureId);
    assert.ok(procedure, `Expected learning procedure ${procedureId}`);
    assert.ok(
      procedure.videoResources.some(video => video.id === resource.id),
      `Expected ${resource.id} to be linked from ${procedureId}`
    );
  }
});
