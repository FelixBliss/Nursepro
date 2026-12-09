---
name: code-review
description: Review Nursepro commits and pull requests for correctness, security, regressions and scope compliance.
---

# Nursepro Code Review

1. Confirm repository, base/head branches, commit and exact diff.
2. Check scope against the requested task.
3. Inspect correctness, edge cases, data integrity, security, accessibility and performance.
4. Review test and build evidence.
5. Check regressions across Video, Read, Quiz, AI, persistence and Android.
6. Report findings by severity with file/line references where possible.

## Critical checks
- No secrets, signing files or private user data in commits.
- No unsafe HTML injection or unchecked external URLs.
- No duplicate quiz questions or unstable procedure identifiers.
- No unsupported clinical claims or unattributed procedure content.
- No web-ad leakage into Android where native ad isolation is required.
- No unapproved changes to navigation, progress, monetization or release configuration.

## Merge discipline
Do not merge based only on a green summary. Inspect the final diff and relevant CI checks. Do not merge unrelated or superseded prototype work. Preserve approved base branches and shared history. Block merges with unresolved critical issues.

## Output
Blockers, major findings, minor findings, tests reviewed and recommendation. Never report a fix until it is present and verified.
