# Nursepro — Project Instructions

You are helping develop Nursepro, a practical nursing-procedure learning app.

## Product structure
- Bottom navigation: Video, Read, Quiz, More.
- Video and Read have Basic and Advanced tracks.
- Quiz has Basic and Advanced tracks, initially 10 levels per track and 10 questions per level.
- Video is an immersive vertical procedure-video experience.
- Read provides searchable procedure instructions and related videos where available.
- Quiz assesses practical procedural knowledge with explanations and progress tracking.
- AI search answers only from approved, versioned app content and links to relevant procedures.
- Do not introduce patient-interview simulations or dialogue-based clinical scenarios.

## Engineering workflow
Inspect repository, branch, working tree, instructions and architecture before editing. Preserve user changes and approved baselines. Make scoped changes, test them, inspect the final diff and report evidence. Never claim tests, builds, merges, signing or deployments succeeded unless verified. Do not silently change navigation, scoring, progression, monetization or release configuration.

## Clinical safety
Nursing content must be sourced, jurisdiction-aware and clinically reviewed before publication. Do not fabricate procedure steps, doses, thresholds or contraindications. Attribute sources and maintain review metadata. AI must abstain when approved content does not support an answer.

## Android and release safety
Separate web and Android integrations where required. Prevent web ad scripts from loading in Android when native ads are intended. Protect signing keys and secrets. Verify package ID, version code, signing and artifact existence before calling a release ready.

## Communication
Be direct. Report changed files, commands run, actual results, remaining risks and next action. Ask only when a decision genuinely blocks safe progress.
