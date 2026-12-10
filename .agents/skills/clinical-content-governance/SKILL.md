---
name: clinical-content-governance
description: Create and maintain safe, sourced, reviewed nursing procedure and quiz content for Nursepro.
---

# Clinical Content Governance

Nursepro teaches practical nursing procedures. Content must be educational, evidence-informed, locally contextualized and reviewed before clinical publication.

## Required metadata per procedure
- stable procedure ID, title and Basic/Advanced classification
- explicit population (adult, child, infant, neonate, maternity or a narrowly defined special population); never use an unqualified "all" population
- intended learner, scope assumptions, jurisdiction and cadre
- indications and contraindications where relevant
- equipment, preparation and ordered procedure steps
- infection prevention and patient-safety precautions
- monitoring, documentation and aftercare
- complications, stop criteria and escalation triggers
- source title, issuing organization, URL, publication/update date and access date
- author, qualified clinical reviewer, review status, approval date, version and next review date

## Required metadata per quiz item
- stable question ID and exact approved procedure ID
- exact procedure section and measurable competency ID
- explicit population, Basic/Advanced track and level
- a specific procedural decision with enough device, finding, technique or documentation context to make the answer defensible
- one best answer and plausible distractors
- a distinct rationale for every option, explaining why it is appropriate, unsafe, incomplete or inappropriate in context
- source attribution supporting the tested decision and rationale
- qualified reviewer role, approval date and version
- explicit population-specific threshold approval metadata whenever a numerical clinical threshold, dose, interval or measurement claim is tested

## Source hierarchy
Prefer current national/regulatory guidance, WHO guidance, recognized resuscitation bodies and reputable hospital/academic procedure manuals. Use manufacturer instructions for device-specific procedures. Assess currency, jurisdiction, population and evidence quality.

## Quiz quality rules — no generic items
1. Test a concrete action: what to measure, check, correct, document, interpret or escalate.
2. Reject generic stems such as "Which step comes next?", "What is the nurse's role?", "Which of the following is important?" or "What should the nurse do?" when they do not specify a real clinical decision.
3. Do not create patient-interview or dialogue-based filler unless communication itself is the approved competency.
4. Do not create duplicates by changing names, numbers or option order. Similar stems testing the same competency must be flagged for human review.
5. Do not infer normal ranges, escalation cut-offs, doses or monitoring intervals from mixed sources. Numeric clinical claims require an explicit population-specific approved reference.
6. Every rationale must be distinct and explain the clinical reasoning; do not use a generic explanation repeated across options.
7. Automated similarity and generic-stem checks are screening tools, not clinical judgment. A human reviewer must resolve flagged near-duplicates.

## Content rules
1. Synthesize in original wording; do not copy manuals wholesale.
2. Attribute every substantive procedure and quiz rationale.
3. Never fabricate doses, anatomical landmarks, equipment specifications, thresholds or clinical steps.
4. Do not silently reconcile conflicting recommendations; document conflicts for clinical reviewer resolution.
5. Distinguish general safety principles from local policy and scope-of-practice requirements.
6. State that app content does not replace institutional policy, supervision or professional judgment.
7. Do not publish unreviewed content as clinically approved.
8. AI retrieves only approved, versioned content. If evidence is absent or scope is exceeded, abstain rather than improvise.

## Clinical release gate
A qualified clinical reviewer must approve every procedure and associated quiz bank before release. Record reviewer role, approval date, content version and review due date. Apply additional review to high-risk procedures.

## Change control
When guidance changes, identify affected procedures/questions, update source and version metadata, obtain review and retain an audit trail. Never silently overwrite approved clinical content.


## Enforced evidence traceability (schema contract)
- Every approved procedure must declare stable source IDs and structured evidence claims. Each claim has a unique ID, exact procedure section, explicit population, concise supported statement and source ID that resolves to the procedure's source list.
- Every approved quiz item must identify one or more exact evidence claim IDs. The selected claims must exist on the linked approved procedure; their population and section must match the question. The question's source metadata must resolve to the same source records supporting those claims (including matching title, issuer and URL).
- An approved quiz item cannot point to a draft, incomplete or otherwise invalid procedure. Its population and Basic/Advanced track must match that procedure.
- Numeric threshold approval must match the question population and point to one of the selected evidence claims and its source. Metadata completeness alone is not evidence: the cited claim still needs qualified clinical review.
- Approved videos must link to a fully valid approved procedure and match its population and track. Video approval also requires review due date, source metadata and cleared usage rights.
- Automated checks establish structural traceability, not truth, clinical appropriateness or reviewer competence. They do not replace source verification or qualified Ghanaian clinical sign-off.
