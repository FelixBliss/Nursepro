---
name: react-vite-implementation
description: Implement maintainable Nursepro frontend features in the existing React and Vite architecture.
---

# React + Vite Implementation

## Before editing
Inspect repository structure, scripts, branch, working tree, project instructions, architecture and existing patterns. Identify the smallest relevant files and dependencies.

## Implementation
- Reuse existing components, hooks, routing, styles and state patterns.
- Keep components focused and separate structured data from presentation.
- Avoid dependencies when existing packages or platform APIs suffice.
- Handle loading, empty, error and success states.
- Validate inputs and handle rejected promises.
- Keep secrets out of source control.
- Use stable IDs and avoid duplicated hard-coded content.
- Use semantic elements and accessible labels.
- Preserve unrelated user changes.

## Nursepro architecture
- Keep procedures, source references, review metadata and quiz banks structured.
- Use stable procedure IDs to connect Read, Video, Quiz and AI search.
- Represent Basic/Advanced classification explicitly.
- Persist progress through the existing storage architecture; do not add login/backend requirements without approval.
- Isolate platform-aware ad-provider logic.

## Verification
Run existing lint, type-check, unit tests and production build where available. Add focused tests for new behavior. Report actual commands and outcomes; distinguish skipped checks from passes.
