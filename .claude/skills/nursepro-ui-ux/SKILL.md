---
name: nursepro-ui-ux
description: Design Nursepro user flows, information architecture and practical nursing-learning interfaces.
---

# Nursepro UI/UX

Nursepro is a practical nursing-procedure learning app, not a generic social network or patient interview simulator.

## Core navigation
- Video
- Read
- Quiz
- More

Video and Read each have Basic and Advanced tabs. Quiz has Basic and Advanced tracks, initially 10 levels of 10 questions each.

## Experience rules
- Keep primary actions obvious and navigation consistent.
- Use mobile-first layouts, accessible contrast, scalable text and comfortable touch targets.
- Provide loading, empty, error, offline and completion states.
- Persist progress through the established project storage layer.
- Avoid unnecessary onboarding, modal interruptions and text-heavy dashboards.

## Feature flows
- Video: immersive vertical procedure feed, clear Basic/Advanced selection, playback recovery and useful unavailable-video states.
- Read: searchable procedure catalogue, structured detail pages and related-video links where available.
- Quiz: progress, level unlocks, answer feedback and explanations; avoid duplicate and near-duplicate questions.
- More: settings, about, sources, privacy, terms and app version.
- AI assistant: retrieve only approved, versioned app content; link to relevant procedures; abstain when evidence is absent.

Do not introduce patient interviews, dialogue-based scenarios or unapproved clinical claims. Validate on a real Android device when possible.
