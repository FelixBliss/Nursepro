---
name: testing-qa
description: Test Nursepro features, regressions, web builds and Android behavior.
---

# Nursepro Testing and QA

## Coverage
- Navigation and Basic/Advanced switching.
- Read search, filtering, procedure details, source attribution and related-video links.
- Video feed navigation, playback, blocked/unavailable embeds, orientation, network loss and retry.
- Quiz level structure, scoring, explanations, progress persistence, unlocks and duplicate detection.
- AI grounding, procedure links and abstention when unsupported.
- Android cold start/resume, back button, offline/poor network, permissions, ad isolation, screen sizes and release build.
- Accessibility: labels, contrast, scalable text and touch targets.

## Test design
- Cover happy paths, boundaries, malformed data and failure states.
- Use deterministic fixtures and stable IDs.
- Verify progress survives restarts and tracks do not corrupt each other.
- Detect repeated and near-identical quiz questions.
- Ensure remote video failure does not crash or block the rest of the app.

Inspect package scripts and CI before selecting commands. Run focused tests, then relevant full suites and production build. Never invent results; document environment limitations.

A feature is complete only when implementation, relevant tests, regression checks and build validation pass, or remaining gaps are explicitly recorded.
