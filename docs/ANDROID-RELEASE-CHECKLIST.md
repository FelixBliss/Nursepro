# Nursepro Android preparation and Play release checklist

Last checked against official Android and Google Play guidance: 20 December 2026.

## Current Android build profile

- Framework: React + Vite packaged with Capacitor 8.
- Application ID: `com.blissinnovation.nursepro`. Treat this as permanent once the app is created in Play Console.
- Display name: Nursepro.
- Version name: `0.1.0` preview; version code: `1` for the first internal build.
- Minimum SDK: Android 7 / API 24 (Capacitor 8 minimum).
- Compile SDK and target SDK: Android 16 / API 36.
- Java: JDK 21.
- Node: 22.
- Ads: intentionally not included in this testing build.
- Release signing: not configured. The CI APK is a debug-signed testing artifact only.
- AAB: intentionally deferred until the APK has been installed and tested.

Capacitor 8 is selected because its supported target SDK maps to API 36. Do not raise the target SDK independently of a compatible Capacitor major version.

## Build on a development computer

Install Node.js 22, Android Studio 2025.2.1 or later, Android SDK Platform 36, Android SDK Build Tools 36.0.0, and JDK 21 (Android Studio can manage the JDK).

```bash
npm install
npm test
npm run android:prepare
```

Open the generated Android Studio project:

```bash
npm run android:open
```

Build a debug APK locally:

```bash
npm run android:apk
```

The generated `android/` directory is reproducible and ignored by Git. The checked-in Capacitor config, native MainActivity template, and preparation script recreate it consistently. GitHub Actions also generates the native project, runs Android lint and unit tests, assembles a debug APK, and uploads it as the `nursepro-debug-apk` workflow artifact.

## Video playback and fallback

1. Recognized YouTube and Vimeo resources first use their official HTTPS iframe player inside the app WebView.
2. The External tab opens supported YouTube/Vimeo embeds in an in-app player dialog.
3. The player always provides an **Open original video** fallback. Some publishers disable embedding, require sign-in, restrict playback by region/domain, or change availability; cross-origin iframe failures cannot be reliably diagnosed by the host app.
4. The fallback uses Android Custom Tabs through Capacitor Browser. If Custom Tabs cannot open, it tries the installed browser/app through Android App Launcher, then a normal URL navigation.
5. Unsupported video providers go directly to the browser fallback.
6. No provider restriction is bypassed. Do not download, copy, modify, or re-host third-party videos without an appropriate licence.

## Android platform and quality checks

- [ ] Install on the intended Samsung Android phone and verify cold start, splash, app resume and force-close/reopen.
- [ ] Test all four navigation destinations, Basic/Advanced switching, procedure details, bookmarks, settings and quiz progress.
- [ ] Test Android system Back from a procedure, video search, assistant, non-home tab and root screen.
- [ ] Test external links with Chrome installed and with Custom Tabs unavailable; confirm fallback reaches an installed browser.
- [ ] Test YouTube and Vimeo embeds on Wi-Fi and mobile data, with restricted/blocked embeds, offline mode, and rotation.
- [ ] Test video audio, autoplay expectations, inline playback, fullscreen, pause/resume and app background/foreground transitions.
- [ ] Test status/navigation bar contrast, edge-to-edge insets, gesture navigation, keyboard resize and safe-area padding.
- [ ] Test Android font scaling, TalkBack labels, contrast, touch targets, reduced motion and landscape mode.
- [ ] Test low-memory behavior and a slow/unstable network; remote video failure must not block procedure learning.
- [ ] Run `npm test`, `npm run build`, Android `lintDebug`, `testDebugUnitTest` and `assembleDebug`.
- [ ] Inspect APK contents, permissions, native libraries, package ID, version name/code and signing certificate.
- [ ] Test on a 16 KB page-size Android emulator before a Play release if any native shared libraries are packaged; re-check if a native SDK is added.
- [ ] Measure the generated APK and AAB download sizes; remove unused dependencies/assets and keep video media streamed, not bundled.

## Permissions and data minimization

The app currently needs network access for its web resources and remote video players. It does not need camera, microphone, location, contacts, SMS, call-log, Bluetooth, Health Connect or broad file/storage permissions for its documented features. Do not add permissions without a concrete feature and a user-facing disclosure.

The app stores bookmarks, accessibility preferences, quiz progress and watch history locally. It has no user account or app backend sync. Email reports are user-initiated through the device's email app. Embedded video providers may independently receive device/network identifiers and video interaction data under their own privacy terms. No ad or analytics SDK is included in this testing build.

## Google Play policy preparation (before any Play submission)

- [ ] Create the Play Console app with the permanent application ID `com.blissinnovation.nursepro`; add the developer contact email.
- [ ] Publish an app-specific privacy policy on an active, public HTTPS webpage, accessible worldwide without login or geofencing. Link it in Play Console and in the app.
- [ ] Complete the Data safety form accurately, including third-party SDK/provider behavior from embedded video players. Re-check it whenever analytics, ads, crash reporting, cloud sync or other SDKs are added.
- [ ] Complete the Health apps declaration. Nursepro provides nursing education/procedure-learning content; do not claim diagnosis, patient monitoring, treatment recommendations or medical-device functionality unless those features are actually introduced and legally assessed.
- [ ] Keep educational-purpose, clinical-scope, local-policy and supervised-practice disclaimers clear. Do not make misleading medical claims or present unreviewed third-party videos as clinically approved.
- [ ] Complete target audience, content rating, app access and app-content declarations. The app has no login-gated features at present.
- [ ] Declare the app's ad status accurately. This APK has no ads; update the declaration, privacy/data-safety disclosures, consent flows and SDK review before ads are added.
- [ ] Check third-party video licences, attribution, provider terms and embedding permissions. A public embed endpoint is not a general content-reuse licence.
- [ ] Provide store listing title, short/full descriptions, icon, phone screenshots, support contact and accurate feature disclosures.
- [ ] Check current Google Play Developer Program Policies, Health Content and Services, User Data, Permissions, Intellectual Property and Device and Network Abuse policies immediately before submission.
- [ ] Use Play App Signing for distribution and keep the upload keystore/password outside GitHub and source control.

## Size, signing and release formats

Google Play's current limit for the compressed per-device APKs generated from an AAB is 200 MB. The AAB itself can be larger; this is not a target size. Keep Nursepro lean by streaming video, avoiding bundled video files, removing unused packages and checking the Play Console size report.

The debug APK generated by CI is signed with the Android debug key and is only for device testing. It is not the release APK and cannot be used as the Play upload artifact. After owner testing:

1. Fix device-specific defects and increment the version code for the next build.
2. Create a private upload keystore and store credentials only in a secure local/CI secret store.
3. Enable Play App Signing in Play Console.
4. Build a signed release AAB, verify the signature and inspect the bundle with bundletool.
5. Test the AAB through Play internal testing before production rollout.

Do not commit a keystore, signing password, Play service-account key or other release secret.

## Official sources

- [Google Play target API level policy](https://support.google.com/googleplay/android-developer/answer/11926878)
- [Capacitor 8 Android setup](https://capacitorjs.com/docs/v8/android)
- [Capacitor 8 target SDK mapping](https://capacitorjs.com/docs/v8/android/setting-target-sdk)
- [Capacitor Android configuration and permissions](https://capacitorjs.com/docs/android/configuration)
- [Android 16 KB page-size compatibility](https://developer.android.com/guide/practices/page-sizes)
- [Android core app quality guidelines](https://developer.android.com/docs/quality-guidelines/core-app-quality)
- [Android adaptive app quality](https://developer.android.com/docs/quality-guidelines/adaptive-app-quality)
- [Google Play Health apps declaration](https://support.google.com/googleplay/android-developer/answer/14738291)
- [Google Play Health Content and Services policy](https://support.google.com/googleplay/android-developer/answer/16679511)
- [Google Play privacy policy and app review preparation](https://support.google.com/googleplay/android-developer/answer/9859455)
- [Google Play app size limits](https://support.google.com/googleplay/android-developer/answer/9859372)
- [Play App Signing](https://support.google.com/googleplay/android-developer/answer/9842756)

This checklist is an engineering preparation aid, not a guarantee of Play approval or legal compliance. Google Play policies and deadlines can change; verify the live Play Console requirements before submission.
