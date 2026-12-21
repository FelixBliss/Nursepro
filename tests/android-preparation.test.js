import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');

test('Capacitor is configured with a permanent app ID and the Vite production output', async () => {
  const config = JSON.parse(await read('capacitor.config.json'));
  assert.equal(config.appId, 'com.blissinnovation.nursepro');
  assert.equal(config.appName, 'Nursepro');
  assert.equal(config.webDir, 'dist');
  assert.equal(config.server.androidScheme, 'https');
});

test('native Android WebView enables inline media while keeping secure transport and debugging scoped to debug builds', async () => {
  const activity = await read('android-template/MainActivity.java');
  assert.match(activity, /setMediaPlaybackRequiresUserGesture\(false\)/);
  assert.match(activity, /setDomStorageEnabled\(true\)/);
  assert.match(activity, /MIXED_CONTENT_NEVER_ALLOW/);
  assert.match(activity, /setSafeBrowsingEnabled\(true\)/);
  assert.match(activity, /setWebContentsDebuggingEnabled\(isDebuggable\)/);
  assert.match(activity, /ApplicationInfo\.FLAG_DEBUGGABLE/);
});

test('Android preparation enforces API 36 and minimum SDK 24 without committing signing keys', async () => {
  const script = await read('scripts/prepare-android.mjs');
  assert.match(script, /\['compileSdkVersion', 36\]/);
  assert.match(script, /\['targetSdkVersion', 36\]/);
  assert.match(script, /\['minSdkVersion', 24\]/);
  assert.match(script, /usesCleartextTraffic="false"/);
  const ignore = await read('.gitignore');
  assert.match(ignore, /^android\/$/m);
  assert.match(ignore, /\*\.jks/);
  assert.match(ignore, /\*\.keystore/);
});

test('Android CI builds and uploads a debug APK after tests, lint and unit tests', async () => {
  const workflow = await read('.github/workflows/android-build.yml');
  assert.match(workflow, /if: github.event_name == 'workflow_dispatch'/);
  assert.match(workflow, /npm test/);
  assert.match(workflow, /npm run android:prepare/);
  assert.match(workflow, /lintDebug testDebugUnitTest assembleDebug/);
  assert.match(workflow, /nursepro-debug-apk/);
  const pkg = JSON.parse(await read('package.json'));
  assert.match(pkg.scripts['android:apk'], /assembleDebug/);
});

test('external video players provide a visible original-link fallback', async () => {
  const player = await read('src/VideoScreen.jsx');
  const launcher = await read('src/platform/open-external-link.js');
  assert.match(player, /function ExternalCard/);
  assert.match(player, /Open original video/);
  assert.match(player, /onOpenExternal\(video\.url\)/);
  assert.match(launcher, /Browser\.open\(\{ url:/);
  assert.match(launcher, /AppLauncher\.openUrl\(\{ url:/);
});

test('public privacy and terms webpages are present for Play Console declarations', async () => {
  const privacy = await read('public/privacy.html');
  const terms = await read('public/terms.html');
  assert.match(privacy, /Nursepro Privacy Policy/);
  assert.match(privacy, /YouTube and Vimeo/);
  assert.match(terms, /Educational purpose/);
});
