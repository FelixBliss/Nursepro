---
name: capacitor-android
description: Maintain and validate Nursepro Capacitor Android integration and release builds.
---

# Capacitor Android Engineering

Audit Capacitor version, Gradle configuration, SDK levels, manifest, plugins, signing setup, application ID, version name/code and build scripts before changing anything.

## Rules
- Preserve application ID unless explicitly authorized to change it.
- Never expose, regenerate or commit signing keys and passwords.
- Increment versionCode only when required for a new release; verify its current value first.
- Keep Android-only behavior isolated from web behavior.
- Verify native plugin compatibility with the installed Capacitor version.
- Request only permissions needed by documented features.
- Handle back navigation, system bars, keyboard, safe areas, orientation and lifecycle.
- Keep ad providers platform-isolated; prevent web ad scripts from loading inside Android when native ads are intended.
- Do not claim an APK/AAB is signed or release-ready without checking the artifact and signing configuration.

## Validation
Run web build, Capacitor sync and Android Gradle tasks as appropriate. Inspect manifest, app version, DEX shrinking/optimization configuration and signing verification. Test on a device/emulator when available.

## Release report
Report verified artifact paths, package ID, versionName, versionCode, signing status, build result, warnings and device-test status.
