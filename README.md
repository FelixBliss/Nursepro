# Nursepro

Mobile-first practical nursing-procedure learning app built with React and Vite.

## UI foundation
- Video, Read, Quiz and More navigation with Basic and Advanced tracks.
- Procedure video-feed shell with verified-source/unavailable states.
- Searchable procedure catalogue, category filters, detail views and persistent bookmarks.
- Saved-procedure library and accessibility preferences (large text, high contrast and reduced motion).
- Quiz progression interface: 10 levels per track and 10 questions per level planned.
- Assistant searches the local procedure catalogue and links to matching entries; it does not generate clinical guidance.
- Responsive desktop, tablet and Android-sized layouts.

## Run locally
```bash
npm install
npm test
npm run dev
npm run build
```

## Clinical governance
Unreviewed procedure steps and quiz answers are not published. Clinical content must be sourced, attributed, jurisdiction-aware and reviewed before publication. The assistant must answer only from approved, versioned app content and abstain when evidence is absent.

## Status
UI foundation preview. Verified video publishers, reviewed procedure content, question banks, quiz scoring/progress, AI retrieval backend and Android packaging are not yet integrated.


## Governed content architecture
- Procedure and quiz records are validated by the content schema in src/content/schema.js.
- The source registry in src/content/registry.js separates research leads from publishable content.
- User-supplied references are marked pending or not approved; they are not evidence of clinical approval.
- Approved procedures require attribution, a qualified reviewer role, approval date, content version and next review date.
- Approved quiz questions require a linked procedure, unique answer options, a defensible answer key, explanation, source attribution and review metadata.
- Publishable procedure, question and video collections intentionally remain empty until source verification and clinical approval are complete.
- AI and publication features must consume approved, versioned records only and abstain when evidence is absent.

## Clinical governance
Nursing content must be sourced, attributed, jurisdiction-aware and clinically reviewed before publication. Verify current NMC Ghana requirements before making Ghana-specific scope claims. App content does not replace institutional policy, supervision or professional judgment.
