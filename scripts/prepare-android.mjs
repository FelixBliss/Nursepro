import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const root = process.cwd();
const androidDir = resolve(root, 'android');
const run = (command, args) => {
  const result = spawnSync(command, args, { cwd: root, stdio: 'inherit', shell: process.platform === 'win32' });
  if (result.status !== 0) process.exit(result.status ?? 1);
};

if (!existsSync(androidDir)) run('npx', ['cap', 'add', 'android']);

const activitySource = resolve(root, 'android-template/MainActivity.java');
const activityTarget = resolve(androidDir, 'app/src/main/java/com/blissinnovation/nursepro/MainActivity.java');
mkdirSync(dirname(activityTarget), { recursive: true });
copyFileSync(activitySource, activityTarget);

const variablesPath = resolve(androidDir, 'variables.gradle');
if (!existsSync(variablesPath)) throw new Error('Capacitor Android variables.gradle was not generated.');
let variables = readFileSync(variablesPath, 'utf8');
for (const [name, value] of [['compileSdkVersion', 36], ['targetSdkVersion', 36], ['minSdkVersion', 24]]) {
  const expression = new RegExp(`(\\b${name}\\s*=\\s*)\\d+`);
  if (!expression.test(variables)) throw new Error(`Could not locate ${name} in android/variables.gradle; refusing an unverified SDK configuration.`);
  variables = variables.replace(expression, `$1${value}`);
}
writeFileSync(variablesPath, variables);

const manifestPath = resolve(androidDir, 'app/src/main/AndroidManifest.xml');
let manifest = readFileSync(manifestPath, 'utf8');
if (!manifest.includes('android:usesCleartextTraffic=')) {
  manifest = manifest.replace(/<application\b/, '<application android:usesCleartextTraffic="false"');
}
writeFileSync(manifestPath, manifest);

const gradlePath = resolve(androidDir, 'app/build.gradle');
let gradle = readFileSync(gradlePath, 'utf8');
gradle = gradle.replace(/versionName\s+["'][^"']+["']/, 'versionName "0.1.0"');
gradle = gradle.replace(/versionCode\s+\d+/, 'versionCode 1');
writeFileSync(gradlePath, gradle);

run('npx', ['cap', 'sync', 'android']);
console.log('Android project prepared: package com.blissinnovation.nursepro, min SDK 24, target/compile SDK 36.');
