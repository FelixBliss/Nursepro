---
name: figma-design-extract
description: Extract implementation-ready specifications from Figma for Nursepro. Use when a Figma file, frame, component or visual reference is supplied.
---

# Figma Design Extraction

1. Identify the target frame, platform, viewport, state and intended interaction.
2. Inspect the Figma source through an available Figma integration/MCP. If unavailable, state that and use only supplied screenshots or exports.
3. Record frame dimensions, layout constraints, spacing, alignment, typography, colors, radii, component hierarchy, variants, states, icons, assets, scrolling and transitions.
4. Map values to existing design tokens. Reuse matching tokens; propose new ones only when needed.
5. Separate confirmed measurements from estimates. Label assumptions explicitly.
6. Produce a component inventory, implementation checklist, asset list and unresolved decisions before coding.

## Nursepro constraints
- Mobile-first Android design with responsive web behavior.
- Comfortable touch targets and readable clinical content.
- Video controls must not obscure essential video content.
- Read and Quiz interfaces must prioritize legibility and clear hierarchy.
- Do not invent clinical content for visual placeholders.

## Deliverable
Frame specification, token mapping, component inventory, interaction notes, assumptions and implementation checklist.
