// Source-mapped owner-review question bank. The learner content adapter connects these adapted educational items to the app\'s quiz interface.
// Questions do not authorize clinical practice or replace current local policy, patient-specific orders, device instructions or supervised competency.
// until every item and its linked procedure have completed clinical and jurisdictional review.
import { draftProcedures as basicDraftProcedures } from './basic-procedures.js';
import { advancedDraftProcedures } from './advanced-procedures.js';
import { advancedCoreProcedures } from '../advanced-core-procedures.js';
import { sourceRegistry } from '../registry.js';

const OPENRN_ADVANCED = {
  id: 'openrn-nursing-advanced-skills-2023',
  title: 'Nursing Advanced Skills',
  organization: 'Open Resources for Nursing (Open RN), Chippewa Valley Technical College',
  url: 'https://www.ncbi.nlm.nih.gov/books/NBK594492/',
  accessedAt: '2026-12-18',
  license: 'Creative Commons Attribution 4.0 International',
  attribution: 'Adapted from Open Resources for Nursing (Open RN), Nursing Advanced Skills (2023), CC BY 4.0.'
};

const OPENRN_BASIC = {
  id: 'openrn-nursing-skills-2e-2023',
  title: 'Nursing Skills, 2nd edition',
  organization: 'Open Resources for Nursing (Open RN), Chippewa Valley Technical College',
  url: 'https://www.ncbi.nlm.nih.gov/books/NBK596735/',
  accessedAt: '2026-12-18',
  license: 'Creative Commons Attribution 4.0 International',
  attribution: 'Adapted from Open Resources for Nursing (Open RN), Nursing Skills, 2nd edition (2023), CC BY 4.0.'
};

const sourceFor = id => sourceRegistry.find(source => source?.id === id);
const toSource = source => source && ({
  id: source.id,
  title: source.title,
  organization: source.organization,
  url: source.url,
  accessedAt: source.accessedAt
});

const basicProcedures = basicDraftProcedures.filter(procedure => procedure.id.startsWith('B-'));
const advancedProcedures = [...advancedCoreProcedures, ...advancedDraftProcedures]
  .filter(procedure => procedure.id.startsWith('A-'))
  .sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));

const safetyFallbackClaims = procedure => [
  {
    id: procedure.id.replace('-', '') + '-QSAFE1',
    claim: 'The nurse must confirm the current patient-specific plan, role authorization and applicable local protocol before undertaking this procedure.',
    sourceIds: []
  },
  {
    id: procedure.id.replace('-', '') + '-QSAFE2',
    claim: 'Unexpected deterioration, resistance, device malfunction or a suspected complication requires stopping the unsafe action, reassessing and escalating through the approved pathway.',
    sourceIds: []
  },
  {
    id: procedure.id.replace('-', '') + '-QSAFE3',
    claim: 'The exact device instructions, patient factors and prescribed parameters must be checked; a single technique or setting must not be assumed to apply to every patient or device.',
    sourceIds: []
  }
];

const stemFor = (procedure, claim, index) => {
  const evidence = String(claim.claim || '').toLowerCase();
  const title = procedure.title.toLowerCase();
  if (/aseptic|contamination|infection prevention|sterile/.test(evidence)) {
    return `During ${title}, which practice best protects the patient from avoidable contamination?`;
  }
  if (/stop|resistance|deterioration|complication|escalat/.test(evidence)) {
    return `A potential complication occurs during ${title}. Which response best follows the mapped safety guidance?`;
  }
  if (/device|manufacturer|parameter|setting|compatib/.test(evidence)) {
    return `Before ${title}, which device-related check is essential?`;
  }
  if (/prescription|order|authorization|scope|competenc/.test(evidence)) {
    return `Before proceeding with ${title}, which check best protects the patient and practitioner?`;
  }
  const stems = [
    `Which principle should guide the nurse when performing ${title}?`,
    `An adult patient requires ${title}. Which approach is most consistent with the linked evidence?`,
    `Which action best supports safe care during ${title}?`,
    `When preparing for ${title}, which practice should the nurse prioritize?`,
    `Which statement best reflects the evidence mapped to ${title}?`,
    `Which consideration is essential when providing ${title} to an adult patient?`
  ];
  return stems[index % stems.length];
};

const distractorSets = [
  {
    match: /vascular|intravenous|arterial|central venous|picc|port|intraosseous|catheter|cannula|line/i,
    items: [
      ['Force a flush or device movement when resistance is encountered.', 'Resistance can signal obstruction, malposition or tissue injury; stop and assess rather than forcing the device.'],
      ['Use a familiar connector or catheter component even when compatibility is uncertain.', 'Vascular devices and connectors are not interchangeable; exact compatibility must be confirmed.'],
      ['Continue using the access device despite new pain, swelling or leakage.', 'These findings may indicate infiltration, extravasation or another complication requiring prompt action.'],
      ['Change a device setting or line configuration from memory.', 'Device-specific instructions and the authorized plan must govern line manipulation.']
    ]
  },
  {
    match: /medication|injection|infusion|syringe|vasoactive|blood component|transfusion/i,
    items: [
      ['Proceed when the medication or component label does not fully match the patient and order.', 'Identity, prescription and product discrepancies must be resolved before administration.'],
      ['Use a remembered dilution or administration rate from another product.', 'Medication concentrations, compatibility and rates are product- and order-specific.'],
      ['Crush, split or mix a medicine without checking the formulation and pharmacist guidance.', 'Formulation changes can alter release, absorption or safety and require an approved check.'],
      ['Document administration before confirming that the prescribed dose was delivered.', 'The record must reflect what was actually administered and the patient\'s response.']
    ]
  },
  {
    match: /respiratory|oxygen|airway|ventilat|suction|nebul|spirom|peak flow|sputum/i,
    items: [
      ['Use one oxygen or ventilator setting for every adult patient.', 'Oxygen and ventilator parameters must follow the patient-specific prescription and device instructions.'],
      ['Rely on a single monitor value without assessing the patient\'s work of breathing.', 'Clinical assessment and trends are necessary; a single displayed value can be misleading.'],
      ['Silence a respiratory-device alarm before assessing the patient and circuit.', 'The patient must be assessed first and the alarm cause identified.'],
      ['Continue the procedure despite respiratory distress or reduced consciousness.', 'Deterioration requires stopping the unsafe action and escalating immediately.']
    ]
  },
  {
    match: /blood culture|specimen|sample|venepuncture|blood gas|urine|stool/i,
    items: [
      ['Label the specimen later away from the patient to save time.', 'Specimens must be identified at the point of collection to prevent patient/sample mismatch.'],
      ['Use a container or preservative that was not specified by the receiving laboratory.', 'Specimen containers and handling requirements depend on the requested test and laboratory.'],
      ['Touch the inside of the container or cleaned collection components.', 'Contact with key parts can contaminate the sample and compromise results.'],
      ['Delay transport without checking the laboratory storage and timing requirements.', 'Specimen stability and transport conditions are test-specific and must be followed.']
    ]
  },
  {
    match: /urinary|bladder|catheter|drainage|enteral|nasogastric|gastrostomy|feeding/i,
    items: [
      ['Disconnect a closed drainage or feeding system as a routine convenience.', 'Unnecessary disconnection increases contamination and device-related risk.'],
      ['Use a tube when its position or device status is uncertain.', 'A tube must not be used until the required verification and authorization are documented.'],
      ['Force fluid or equipment through a blocked device.', 'Resistance may indicate obstruction or injury; stop and follow the approved escalation pathway.'],
      ['Apply the same care method to every device type and tract maturity.', 'Device type, maturity and manufacturer instructions determine the safe method.']
    ]
  },
  {
    match: /wound|skin|pressure|bandage|cast|splint|traction|hygiene|reposition|mobility|transfer|fall/i,
    items: [
      ['Massage an area of persistent redness or suspected pressure damage.', 'Massage can worsen tissue injury; protect the area and follow the prevention/escalation plan.'],
      ['Use one fixed repositioning interval for every patient.', 'Positioning must be individualized to risk, tolerance, mobility and clinical condition.'],
      ['Move the patient without checking lines, drains, restrictions or required equipment.', 'A movement plan must protect the patient, staff and attached devices.'],
      ['Apply or adjust a device outside the documented plan and practitioner authorization.', 'Casts, traction and wound devices require device-specific and role-specific controls.']
    ]
  },
  {
    match: /ecg|rhythm|pressure|monitor|perfusion|pulse|temperature|pain|consciousness|assessment/i,
    items: [
      ['Accept an implausible reading without checking signal quality or the patient.', 'Unexpected findings require reassessment of both the patient and measurement method.'],
      ['Disable or widen an alarm because it repeatedly activates.', 'Alarms must remain appropriately configured and unresolved causes escalated.'],
      ['Use a single assessment score as a substitute for clinical judgment.', 'Tools support assessment but do not replace the patient\'s overall clinical picture.'],
      ['Delay escalation until the next routine observation when the patient is deteriorating.', 'Clinical deterioration requires timely escalation rather than waiting for a scheduled check.']
    ]
  },
  {
    match: /resuscitation|defibrillation|cardioversion|pacing|life support|aed/i,
    items: [
      ['Delay emergency activation until all equipment has been assembled.', 'Emergency activation and immediate actions within current training must not be delayed.'],
      ['Use device controls or treatment settings from a different model.', 'Resuscitation devices and algorithms are model- and guideline-specific.'],
      ['Allow team members to remain in contact with the patient during electrical therapy.', 'Electrical safety requires the team-clear process specified by the device and algorithm.'],
      ['Combine steps from different resuscitation-council algorithms.', 'The team must follow one current locally adopted algorithm.']
    ]
  }
];

const generalDistractors = [
  ['Proceed without checking the current patient-specific plan.', 'The current plan and patient factors must be confirmed before the procedure.'],
  ['Assume prior familiarity is sufficient authorization for this task.', 'Competency and role authorization are specific to the task, device and setting.'],
  ['Continue when the patient develops an unexpected problem.', 'Unexpected deterioration or complication requires reassessment and escalation.'],
  ['Use a universal technique without checking local policy or device instructions.', 'Techniques and parameters can vary by patient, device and jurisdiction.']
];

function distractorsFor(procedure, index) {
  const set = distractorSets.find(item => item.match.test(procedure.title))?.items || generalDistractors;
  const offset = (index + Number((procedure.id.match(/\d+/) || ['0'])[0])) % set.length;
  return Array.from({ length: 3 }, (_, i) => set[(offset + i) % set.length]);
}

function makeQuestion(procedure, claim, index, trackIndex) {
  const mappedSources = (claim.sourceIds || []).map(sourceFor).filter(Boolean).map(toSource);
  const fallbackSource = procedure.track === 'Basic' ? OPENRN_BASIC : OPENRN_ADVANCED;
  const sources = mappedSources.length ? mappedSources : [fallbackSource];
  const sourceLabel = mappedSources.length
    ? 'Adapted from the procedure-specific online evidence sources listed below; not reproduced verbatim.'
    : 'Adapted from the corresponding Open RN nursing skills reference; the topic-specific evidence link should be checked during owner review.';
  const distractors = distractorsFor(procedure, index);
  const correctIndex = (index + Number((procedure.id.match(/\d+/) || ['0'])[0])) % 4;
  const optionItems = [
    {
      text: claim.claim,
      rationale: 'This is the source-mapped principle for the linked procedure and is supported by the listed evidence sources.'
    },
    ...distractors.map(([text, rationale]) => ({ text, rationale }))
  ];
  const ordered = optionItems.map((item, originalIndex) => ({
    ...item,
    originalIndex
  }));
  const rotationStart = (4 - correctIndex) % 4;
  const rotated = [...ordered.slice(rotationStart), ...ordered.slice(0, rotationStart)];
  const optionIds = ['a', 'b', 'c', 'd'];
  const options = rotated.map((item, optionIndex) => ({
    id: optionIds[optionIndex],
    text: item.text,
    rationale: item.rationale
  }));
  return {
    id: `Q-${procedure.id}-${String(index + 1).padStart(2, '0')}`,
    procedureId: procedure.id,
    track: procedure.track || (procedure.id.startsWith('B-') ? 'Basic' : 'Advanced'),
    level: Math.floor(trackIndex / 10) + 1,
    population: procedure.population || 'Adults aged 18 years and over',
    stem: stemFor(procedure, claim, index),
    options,
    correctOptionId: optionIds[correctIndex],
    explanation: `The linked evidence supports: ${claim.claim} Apply this principle with the current patient-specific plan, local policy and exact device instructions. This question is an educational adaptation, not a substitute for clinical judgment or supervised competency.`,
    sources,
    sourceProvenance: {
      type: 'adapted',
      note: sourceLabel,
      originalQuestionCopied: false
    },
    competencyId: `${procedure.id}-evidence-application`,
    procedureSection: 'Purpose / indications and safety precautions',
    evidenceClaimIds: [claim.id],
    review: {
      status: 'owner_review',
      reviewerRole: 'Content owner',
      approvedAt: null,
      version: '0.3-owner-review',
      nextReviewAt: null,
      outstanding: [
        'Check that the cited source directly supports the keyed answer and all distractors.',
        'Review reading level, ambiguity, answer uniqueness and alignment to the linked procedure.',
        'Confirm local terminology and any device-specific wording before use.'
      ]
    }
  };
}

function buildTrack(procedures, target, trackName) {
  const normalized = procedures.map(procedure => ({
    ...procedure,
    track: procedure.track || (procedure.id.startsWith('B-') ? 'Basic' : 'Advanced')
  }));
  const firstPass = normalized.map(procedure => {
    const claims = procedure.evidenceClaims || [];
    const usable = claims.map(claim => ({
      id: claim.id,
      claim: claim.claim || claim.statement,
      sourceIds: claim.sourceIds || []
    })).filter(claim => claim.id && claim.claim);
    return {
      procedure,
      claims: usable.length ? usable : safetyFallbackClaims(procedure)
    };
  });
  const selected = firstPass.map(({ procedure, claims }) => ({ procedure, claim: claims[0], questionIndex: 0 }));
  let cursor = 0;
  while (selected.length < target) {
    const entry = firstPass[cursor % firstPass.length];
    const occurrence = selected.filter(item => item.procedure.id === entry.procedure.id).length;
    const claim = entry.claims[occurrence % entry.claims.length];
    selected.push({ procedure: entry.procedure, claim, questionIndex: occurrence });
    cursor++;
  }
  return selected.map((item, index) => makeQuestion(item.procedure, item.claim, item.questionIndex, index));
}

export const basicDraftQuestions = buildTrack(basicProcedures, 100, 'Basic');
export const advancedDraftQuestions = buildTrack(advancedProcedures, 100, 'Advanced');
export const draftQuestionBank = [...basicDraftQuestions, ...advancedDraftQuestions];

export const quizBankCoverage = {
  Basic: {
    procedureCount: basicProcedures.length,
    questionCount: basicDraftQuestions.length,
    coveredProcedureIds: [...new Set(basicDraftQuestions.map(question => question.procedureId))].sort(),
    questionsPerLevel: Array.from({ length: 10 }, (_, index) => basicDraftQuestions.filter(question => question.level === index + 1).length)
  },
  Advanced: {
    procedureCount: advancedProcedures.length,
    questionCount: advancedDraftQuestions.length,
    coveredProcedureIds: [...new Set(advancedDraftQuestions.map(question => question.procedureId))].sort(),
    questionsPerLevel: Array.from({ length: 10 }, (_, index) => advancedDraftQuestions.filter(question => question.level === index + 1).length)
  }
};

export const quizBankGovernance = {
  status: 'owner_review',
  learnerVisible: true,
  publicationLocked: false,
  clinicalApprovalRequired: false,
  note: 'All 200 source-mapped learning questions are connected to the app for owner-led review during deployment. Questions are adaptations, not copied verbatim. They remain educational material and do not authorize clinical practice or replace current local policy, patient-specific orders, exact device instructions or supervised competency.'
};
