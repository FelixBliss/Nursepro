import { procedures as catalogue } from '../data.js';
import { advancedCoreProcedures } from './advanced-core-procedures.js';
import { draftProcedures as basicProcedures } from './drafts/basic-procedures.js';
import { advancedDraftProcedures } from './drafts/advanced-procedures.js';
import { draftQuestionBank, quizBankCoverage } from './drafts/quiz-question-bank.js';
import { sourceRegistry } from './registry.js';
import { videoResourceCandidates } from './video-resources.js';
import { rgnProcedureImports } from './rgn-procedure-imports.js';
import { referenceProcedureImports } from './reference-procedure-imports.js';
import { practicalSkillAdditions } from './practical-skills-additions.js';

const advancedCatalogue = advancedCoreProcedures;

const allProcedureRecords = [
  ...basicProcedures.filter(item => item.id.startsWith('B-')),
  ...advancedCatalogue,
  ...advancedDraftProcedures,
  ...rgnProcedureImports,
  ...referenceProcedureImports,
  ...practicalSkillAdditions
].filter(item => item.id !== 'B-073').sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));

const sourceById = id => sourceRegistry.find(source => source.id === id);
const asSourceLink = source => source && ({
  id: source.id,
  title: source.title,
  organization: source.organization,
  url: source.url,
  accessedAt: source.accessedAt
});

function sourcesFor(record, content) {
  const ids = new Set([
    ...(content?.evidenceSourceIds || []),
    ...(record.evidenceClaims || []).flatMap(claim => claim.sourceIds || []),
    ...(record.sourceIds || [])
  ]);
  return [...ids].map(sourceById).filter(Boolean).map(asSourceLink);
}

function videoResourcesFor(record, content) {
  const directlyLinked = videoResourceCandidates
    .filter(video => video.procedureId === record.id)
    .map(video => video.id);
  const ids = new Set([
    ...(record.videoCandidateIds || []),
    ...(content?.videoCandidateIds || []),
    ...directlyLinked
  ]);
  return [...ids]
    .map(id => videoResourceCandidates.find(video => video && video.id === id))
    .filter(video => video && (video.url || video.externalUrl || video.link))
    .map(video => ({ ...video, procedureId: record.id, procedureIds: [record.id], track: record.id.startsWith('B-') ? 'Basic' : 'Advanced' }));
}

export const learningProcedures = allProcedureRecords.map(record => {
  const catalogueItem = catalogue.find(item => item.id === record.id);
  const content = record.workingDraft || null;
  const contentReady = Boolean(
    content?.purpose &&
    content?.indications?.length &&
    content?.equipment?.length &&
    content?.steps?.length &&
    content?.safetyPrecautions?.length
  );
  const evidenceSources = sourcesFor(record, content);
  const videoResources = videoResourcesFor(record, content);
  return {
    id: record.id,
    title: record.title,
    level: record.id.startsWith('B-') ? 'Basic' : record.id.startsWith('A-') ? 'Advanced' : (record.track || catalogueItem?.level || 'Basic'),
    category: catalogueItem?.category || (record.id.startsWith('B-') ? 'Basic nursing procedures' : 'Advanced nursing procedures'),
    icon: catalogueItem?.icon || 'activity',
    duration: contentReady ? 'Structured guide' : 'Content being populated',
    summary: content?.purpose || catalogueItem?.summary || record.learningOutcomes?.[0] || 'Procedure topic in the Nursepro learning catalogue.',
    population: record.population || 'Adults aged 18 years and over',
    contentReady,
    contentStatus: contentReady ? 'populated' : 'not_started',
    reviewStatus: 'owner_review',
    publicationStatus: 'educational_content',
    content,
    learningOutcomes: record.learningOutcomes || [],
    evidenceClaims: record.evidenceClaims || [],
    sources: evidenceSources,
    videoResources,
    contentStatus: contentReady ? 'populated' : 'not_started'
  };
});

export const learningQuestions = draftQuestionBank;
export { quizBankCoverage };

export const learningContentCoverage = {
  procedureCount: learningProcedures.length,
  basicProcedureCount: learningProcedures.filter(item => item.level === 'Basic').length,
  advancedProcedureCount: learningProcedures.filter(item => item.level === 'Advanced').length,
  proceduresWithFullGuide: learningProcedures.filter(item => item.contentReady).length,
  basicGuidesWithFullContent: learningProcedures.filter(item => item.level === 'Basic' && item.contentReady).length,
  advancedGuidesWithFullContent: learningProcedures.filter(item => item.level === 'Advanced' && item.contentReady).length,
  proceduresAwaitingStepContent: learningProcedures.filter(item => !item.contentReady).map(item => item.id),
  questionCount: learningQuestions.length,
  basicQuestionCount: learningQuestions.filter(item => item.track === 'Basic').length,
  advancedQuestionCount: learningQuestions.filter(item => item.track === 'Advanced').length,
  videosLinked: learningProcedures.filter(item => item.videoResources.length).length
};
