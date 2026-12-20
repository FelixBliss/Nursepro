# Nursepro

Mobile-first nursing learning app built with React and Vite.

## Learner app structure

The primary navigation is intentionally limited to four sections:

1. **Video** — practical nursing demonstrations and external video resources, organized by Basic and Advanced tracks.
2. **Learning** — searchable procedure catalogue, topic filters, structured procedure guides and saved procedures.
3. **Quiz** — progressive knowledge checks with immediate feedback, explanations, scoring and locally stored progress.
4. **More** — four grouped sections: About Nursepro (including Privacy & data and Terms of use), Settings, Support & app reports, and Saved procedures.

Basic and Advanced tracks are shared across Video, Learning and Quiz.

## Procedure guide format

Each populated procedure uses the agreed five-part structure:

1. Purpose / indications
2. Equipment
3. Step-by-step procedure
4. Safety precautions
5. Practical video

There is no assessment section before the procedure steps. The learner interface does not include a country selector, practice-location banner or Clinical References destination.

## Current content baseline

- **110 procedure guides:** 66 Basic and 44 Advanced.
- **200 quiz questions:** 100 Basic and 100 Advanced, arranged as 10 levels of 10 questions per track.
- **Practical video mapping:** 172 external resource mappings covering all 110 procedure IDs. These are candidate resources; mapping does not mean the video has been independently screened, approved, embedded or rights-cleared.
- **Procedure content:** all 110 records expose the five structured guide sections through the app content adapter.
- **Saved procedures:** bookmarks are persisted locally.
- **Accessibility settings:** large text, high contrast and reduced motion are persisted locally.
- **Quiz progress:** level results are stored locally on the device.

The populated content is available in the app for owner inspection and correction. The app must not describe an external video candidate as an approved demonstration or imply that reading or watching alone establishes clinical competence.

## Internal content architecture

- Procedure drafts and the quiz bank live under `src/content/drafts/`.
- `src/content/learning-content.js` adapts the procedure and question records for the learner interface.
- `src/content/registry.js` stores evidence provenance for internal content development and traceability. It is not exposed as a References section in the learner app.
- `src/content/video-resources.js` stores external practical-video candidates and their procedure mappings.
- `src/content/schema.js` defines the structured content model.
- Automated tests cover catalogue completeness, guide structure, question distribution, evidence/video mappings and learner navigation constraints.

## Current app behavior and boundaries

- The Nursepro assistant uses lightweight, fully offline retrieval across local procedure titles, summaries, indications, equipment, steps, safety precautions and learning outcomes. It displays source-labelled extracts and links to matching guides; it does not download a language model, call an external AI API or invent answers when local content has no match. It is a search-and-extraction helper, not a generative chatbot.
- The Video section supports official-player embed trials and external practical-resource candidates. Provider embedding restrictions remain in force; an embed trial is not clinical approval or a reuse licence.
- Bookmarks, quiz progress and preferences use browser local storage. There is no account or cloud-sync layer.
- Content remains educational material. Users must apply their own professional judgment, current local policy, patient-specific orders, device instructions and scope of practice.

## Development and verification

Requirements: Node.js 22 and npm.

```bash
npm install
npm test
npm run dev
npm run build
```

**Latest verified main CI:** GitHub Actions passed on main commit `9cccf9349eb1057e8ebba208e1709e45b726aaf8`: dependency installation, all **319 automated tests passed**, and the production Vite build completed successfully. Coverage includes offline assistant retrieval across all 110 procedure guides, exact-word matching, equipment/safety extracts and safe no-answer behavior, alongside quiz progression, content integrity and accessibility. CI confirms automated tests and compilation; it does not replace browser/device, visual, accessibility or real-user workflow checks.

## Remaining roadmap

1. Complete functional and visual QA across Video, Learning, Quiz and More, including both learning tracks.
2. Verify procedure detail rendering and that every external practical-video link opens the intended resource.
3. Complete manual browser testing of quiz levels, answer feedback, scoring, sequential unlocks and saved progress; automated progression and storage tests are in place.
4. Test search, category filters, bookmarks, settings, keyboard access, responsive layouts and reduced-motion behavior.
5. Improve the Video experience and assistant behavior without adding new primary navigation sections.
6. Complete browser/device checks, resolve any issues found and record the results.

Android packaging is prepared with Capacitor 8 and API 36. The debug APK is generated by the Android GitHub Actions workflow; physical-device testing is required before a signed release AAB is prepared.


## Android preparation

Nursepro uses Capacitor 8 with application ID `com.blissinnovation.nursepro`, minimum SDK 24 and Android 16 / API 36 target. See [Android release checklist](docs/ANDROID-RELEASE-CHECKLIST.md) for the complete setup, testing and Google Play policy checklist.

```bash
npm install
npm test
npm run android:prepare
npm run android:open
npm run android:apk
```

The reproducible Android Studio project is generated into the ignored `android/` directory. GitHub Actions runs Android lint and unit tests, assembles a debug APK, and uploads the installable artifact as `nursepro-debug-apk`. This is a debug-signed test build only. Release signing and AAB generation are deliberately deferred until device testing is complete.

The Android Video experience tries official YouTube/Vimeo player embeds in the app first. A visible fallback opens the original URL in Android Custom Tabs, then the installed browser/app if needed. Provider restrictions are never bypassed. Ads are not included in this testing build.
