---
name: design-fidelity-verify
description: Compare Nursepro implementation with approved Figma designs and fix measurable visual mismatches.
---

# Design Fidelity Verification

1. Confirm reference frame, viewport, device scale and app state.
2. Run the app and capture the same screen/state when tooling permits.
3. Compare structure, geometry, typography, color, spacing, clipping, scrolling and interactive states.
4. Classify findings as blocker, major or minor.
5. Fix the highest-impact discrepancy first; avoid unrelated redesign.
6. Capture again and verify each correction in bounded iterations.
7. Check a narrow Android viewport and a larger viewport where supported.

Do not claim pixel-perfect fidelity without comparable captures and measurements. Prefer correcting shared tokens/components over piling on arbitrary CSS overrides. Preserve approved design decisions.

## Report
List issue, severity, evidence, fix and verification result. State any unavailable visual-testing capability honestly.
