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



- Current content drafting milestone: B-042/B-043 adult inpatient falls assessment and individualized prevention planning, B-044 nasal-cannula oxygen, B-045 simple-mask oxygen, B-046 nebulized treatment, B-047 incentive-spirometry coaching, B-048 peak expiratory flow measurement, B-049 standard 12-lead ECG acquisition, B-050 sputum collection, B-051 oral medication administration, B-052 topical medication application, B-053 ophthalmic medication administration, B-055 subcutaneous injection, B-056 intramuscular injection, B-057 adult venepuncture, B-059 peripheral IV removal and B-060 adult BLS/AED, B-054 otic medication administration and B-058 peripheral IV site assessment are non-publishable drafts. They remain outside the learner-publishable procedure collection pending qualified clinical review; video candidates are not approved.

- Current content drafting milestone: B-047 adult incentive-spirometry coaching has been added as a non-publishable draft. It explicitly avoids routine prophylactic claims and generic target/frequency instructions; clinical review and video screening remain outstanding.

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

## Learning UI completion pass
- Read detail views render structured sections, sources and reviewer metadata only for approved procedure records. Preview catalogue entries show a clear review-required state.
- Video uses a vertical, snap-scrolling feed. Only approved video records with a linked approved procedure, allowlisted HTTPS embed host, source metadata and cleared usage rights can render.
- Quiz includes a question session, answer selection, immediate feedback, explanations, source links, scoring, sequential unlocks and locally persisted progress. A level is available only when it contains ten approved questions.
- More includes About, Clinical references, Privacy & data, Terms of use and Settings, plus the source verification register.
- Assistant lookup now searches approved procedure records only and abstains when no approved match exists.
- Local persistence handles unavailable storage without crashing the app.

## Remaining release dependencies
- The supplied source leads are not yet verified or clinically approved. The approved procedure, question and video collections remain empty; therefore no clinical instructions, scored quizzes or playable procedure videos are currently released.
- No live AI answer-generation/retrieval service has been connected. The assistant currently performs grounded catalogue lookup only.
- Manual browser/device visual QA, Android WebView testing, offline testing, accessibility audit and release packaging remain to be completed.

- Infection-prevention drafts B-002 to B-007, B-008 to B-014, B-017/B-018 and B-019/B-026/B-027 and B-020/B-021/B-022/B-023/B-024/B-025 are being prepared as non-publishable content. B-001 hand hygiene remains blocked because the Ghana-specific duration/classification conflict is unresolved; no universal timing or blended method is being published.

## Procedure catalogue progress — 15 December 2026

- Basic track: all 60 procedure IDs (B-001–B-060) are represented as structured editorial drafts. They remain locked and are not learner-publishable.
- Advanced track: A-001–A-040 has structured draft coverage. A-014–A-040 remain learning-plan/evidence-map drafts without unapproved procedural steps; specialist authorization, jurisdiction/facility policy and competency review are release blockers.
- B-015 and B-016 now cover bedside bedpan and urinal assistance rather than body-weight and height measurement, following the scope decision to prioritize real ward practicals.
- Practical video links remain candidates until the exact footage, adult applicability, captions, clinical accuracy and reuse rights are reviewed. A public URL or licence statement alone does not approve a video.
- No procedure, quiz or video is released to learners until its clinical governance requirements are satisfied.
