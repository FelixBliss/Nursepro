// Draft-only, source-mapped question bank. Never import this into governedQuestions
// until every item and its linked procedure have completed clinical and jurisdictional review.
import { procedures as catalogue } from '../../data.js';
import { draftProcedures as basicDraftProcedures } from './basic-procedures.js';
import { advancedDraftProcedures } from './advanced-procedures.js';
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

const sourceFor = id => sourceRegistry.find(source => source.id === id);
const toSource = source => source && ({
  id: source.id,
  title: source.title,
  organization: source.organization,
  url: source.url,
  accessedAt: source.accessedAt
});

const basicProcedures = basicDraftProcedures;
const advancedCatalogOnly = catalogue
  .filter(item => item.level === 'Advanced' && /^A-00[1-9]$|^A-01[0-3]$/.test(item.id))
  .map(item => ({
    id: item.id,
    title: item.title,
    track: 'Advanced',
    population: 'Adults aged 18 years and over',
    evidenceClaims: [],
    learningOutcomes: []
  }));
const advancedProcedures = [...advancedCatalogOnly, ...advancedDraftProcedures]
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

const variants = [
  {
    stem: procedure => `For ${procedure.title.toLowerCase()}, which principle is best supported by the mapped nursing evidence?`,
    wrong: [
      'Apply one fixed technique to every patient, device and care setting.',
      'Proceed without checking the current plan when the procedure is familiar.',
      'Continue the action despite unexpected resistance or patient deterioration.'
    ]
  },
  {
    stem: procedure => `A nurse is preparing to provide ${procedure.title.toLowerCase()}. Which action best reflects safe, evidence-informed practice?`,
    wrong: [
      'Treat the procedure title as sufficient authorization to perform it.',
      'Use remembered settings instead of checking the current prescription and device instructions.',
      'Delay escalation until the planned procedure has been completed.'
    ]
  },
  {
    stem: procedure => `Which statement should guide a learner reviewing ${procedure.title.toLowerCase()}?`,
    wrong: [
      'Local policy and device instructions can be disregarded if a technique is widely taught.',
      'A lack of immediate symptoms proves that no reassessment is needed.',
      'The same steps are appropriate regardless of patient-specific contraindications.'
    ]
  }
];

function makeQuestion(procedure, claim, index, trackIndex) {
  const variant = variants[index % variants.length];
  const mappedSources = (claim.sourceIds || []).map(sourceFor).filter(Boolean).map(toSource);
  const fallbackSource = procedure.track === 'Basic' ? OPENRN_BASIC : OPENRN_ADVANCED;\n  const sources = mappedSources.length ? mappedSources : [fallbackSource];
  const sourceLabel = mappedSources.length
    ? 'Adapted from the procedure-specific online evidence sources listed below; not reproduced verbatim.'
    : 'Adapted as a draft safety-learning item from the corresponding Open RN nursing skills reference; exact topic-level source mapping remains a review requirement.';
  const distractors = variant.wrong.map((text, i) => ({
    id: ['b', 'c', 'd'][i],
    text,
    rationale: 'This option conflicts with patient-specific assessment, authorization, current policy or safe escalation requirements.'
  }));
  return {
    id: `Q-${procedure.id}-${String(index + 1).padStart(2, '0')}`,
    procedureId: procedure.id,
    track: procedure.track || (procedure.id.startsWith('B-') ? 'Basic' : 'Advanced'),
    level: Math.floor(trackIndex / 10) + 1,
    population: procedure.population || 'Adults aged 18 years and over',
    stem: variant.stem(procedure),
    options: [
      {
        id: 'a',
        text: claim.claim,
        rationale: 'This is the source-mapped principle selected for this topic and must still be checked by a qualified clinical reviewer.'
      },
      ...distractors
    ],
    correctOptionId: 'a',
    explanation: `${claim.claim} This item is a draft educational adaptation, not an approved clinical instruction. Confirm current jurisdictional guidance, facility policy, patient-specific orders and exact device instructions before practice.`,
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
      status: 'draft',
      reviewerRole: null,
      approvedAt: null,
      version: '0.1-draft',
      nextReviewAt: null,
      outstanding: [
        'Verify that the cited source directly supports the keyed answer and all distractors.',
        'Clinical subject-matter review and jurisdiction/facility reconciliation.',
        'Check reading level, ambiguity, answer uniqueness and alignment to the linked procedure.',
        'Approve before importing into the governed scored-question registry.'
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
  status: 'draft_only',
  learnerVisible: false,
  publicationLocked: true,
  clinicalApprovalRequired: true,
  note: 'These 200 questions are a source-mapped working bank. Do not expose them in scored learner quizzes until every question and its linked procedure has passed clinical, jurisdictional and facility review. The first 13 Advanced catalogue topics currently have only broad Open RN source mapping and require topic-specific evidence review.'
};
