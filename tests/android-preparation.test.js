import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');

test('Capacitor is configured with a permanent app ID and the Vite production output', async () => {
  const config = await read('capacitor.config.ts');
  assert.match(config, /appId:\s*'com\.blissinnovation\.nursepro'/);
  assert.match(config, /appName:\s*'Nursepro'/);
  assert.match(config, /webDir:\s*'dist'/);
  assert.match(config, /androidScheme:\s*'https'/);
});

test('native Android WebView enables inline media while keeping secure transport and debugging scoped to debug builds', async () => {
  const activity = await read('android-template/MainActivity.java');
  assert.match(activity, /setMediaPlaybackRequiresUserGesture\(false\)/);
  assert.match(activity, /setDomStorageEnabled\(true\)/);
  assert.match(activity, /MIXED_CONTENT_NEVER_ALLOW/);
  assert.match(activity, /setSafeBrowsingEnabled\(true\)/);
  assert.match(activity, /setWebContentsDebuggingEnabled\(BuildConfig\.DEBUG\)/);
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
  assert.match(workflow, /npm test/);
  assert.match(workflow, /npm run android:prepare/);
  assert.match(workflow, /lintDebug testDebugUnitTest assembleDebug/);
  assert.match(workflow, /nursepro-debug-apk/);
  const pkg = JSON.parse(await read('package.json'));
  assert.match(pkg.scripts['android:apk'], /assembleDebug/);
});

test('external video players provide a visible original-link fallback', async () => {
  const app = await read('src/App.jsx');
  const launcher = await read('src/platform/open-external-link.js');
  assert.match(app, /function ExternalVideoPlayer/);
  assert.match(app, /Open original video/);
  assert.match(app, /onOpenExternal\(current\.url\)/);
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
