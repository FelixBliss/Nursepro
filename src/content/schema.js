const PROCEDURE_LEVELS = new Set(['Basic', 'Advanced']);
const REVIEW_STATUSES = new Set(['draft', 'in_review', 'approved', 'rejected', 'retired']);
const isText = value => typeof value === 'string' && value.trim().length > 0;
const isHttpUrl = value => { if (!isText(value)) return false; try { return ['http:', 'https:'].includes(new URL(value).protocol); } catch { return false; } };
const hasPopulation = value => isText(value) && !['all', 'everyone', 'general'].includes(value.trim().toLowerCase());
const hasSource = source => isText(source?.title) && isText(source?.organization) && isHttpUrl(source?.url) && isText(source?.accessedAt);
const hasDistinctRationales = options => Array.isArray(options) && options.every(option => isText(option?.rationale)) && new Set(options.map(option => option.rationale.trim().toLowerCase())).size === options.length;
const hasNumericClaim = question => {
  const text = [question?.stem, question?.explanation, ...(question?.options || []).flatMap(option => [option?.text, option?.rationale])].filter(isText).join(' ');
  return /(?:^|\s)\d+(?:\.\d+)?\s*(?:%|mmhg|mm\s*hg|bpm|°c|°f|seconds?|secs?|minutes?|mins?|hours?|hrs?|ml|l|mg|mcg|g|kg|cm|mm|\/)(?=\s|$|[),.;])/i.test(text) || /\b(?:less than|greater than|at least|more than|below|above|within)\s+\d/i.test(text);
};
const genericStemPatterns = [
  /^which step comes next\??$/i,
  /^what is the nurse'?s role\??$/i,
  /^which of the following is important\??$/i,
  /^what should the nurse do\??$/i,
  /^what is the next step\??$/i,
  /^which action is correct\??$/i,
  /^what is important when .+\??$/i
];
function normalizeText(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
}
function tokenSimilarity(a, b) {
  const left = new Set(normalizeText(a).split(' ').filter(token => token.length > 2));
  const right = new Set(normalizeText(b).split(' ').filter(token => token.length > 2));
  if (!left.size || !right.size) return 0;
  let intersection = 0;
  for (const token of left) if (right.has(token)) intersection++;
  return intersection / (left.size + right.size - intersection);
}
export function validateProcedure(procedure) {
  const errors = [];
  if (!procedure || typeof procedure !== 'object' || Array.isArray(procedure)) return ['Procedure must be an object.'];
  for (const field of ['id', 'title', 'summary', 'category']) if (!isText(procedure[field])) errors.push('Procedure ' + field + ' is required.');
  if (!PROCEDURE_LEVELS.has(procedure.level)) errors.push('Procedure level must be Basic or Advanced.');
  if (!REVIEW_STATUSES.has(procedure.review?.status)) errors.push('Procedure review status is invalid.');
  if (procedure.review?.status === 'approved') {
    for (const field of ['intendedLearner', 'scope', 'indications', 'contraindications', 'equipment', 'preparation', 'infectionPrevention', 'monitoring', 'documentation', 'aftercare', 'complications', 'stopCriteria', 'escalation']) {
      if (!isText(procedure[field]) && !(Array.isArray(procedure[field]) && procedure[field].length > 0)) errors.push('Approved procedure requires ' + field + '.');
    }
    if (!hasPopulation(procedure.population)) errors.push('Approved procedure requires an explicit population label.');
    if (!Array.isArray(procedure.steps) || procedure.steps.length === 0) errors.push('Approved procedure requires ordered procedural steps.');
    if (!isText(procedure.author)) errors.push('Approved procedure requires an author.');
    if (!isText(procedure.review.reviewerRole)) errors.push('Approved content requires a qualified reviewer role.');
    if (!isText(procedure.review.approvedAt)) errors.push('Approved content requires an approval date.');
    if (!isText(procedure.review.version)) errors.push('Approved content requires a content version.');
    if (!isText(procedure.review.nextReviewAt)) errors.push('Approved content requires a next review date.');
    if (!Array.isArray(procedure.sources) || procedure.sources.length === 0) errors.push('Approved content requires at least one source.');
  }
  if (!Array.isArray(procedure.sources)) errors.push('Procedure sources must be an array.');
  else procedure.sources.forEach((source, i) => {
    if (!isText(source.title)) errors.push('Source ' + (i + 1) + ' requires a title.');
    if (!isText(source.organization)) errors.push('Source ' + (i + 1) + ' requires an issuing organization.');
    if (!isHttpUrl(source.url)) errors.push('Source ' + (i + 1) + ' requires a valid HTTP(S) URL.');
    if (!isText(source.accessedAt)) errors.push('Source ' + (i + 1) + ' requires an access date.');
  });
  if (!Array.isArray(procedure.steps)) errors.push('Procedure steps must be an array.');
  return errors;
}

export function validateQuizQuestion(question, procedures = []) {
  const errors = [];
  if (!question || typeof question !== 'object' || Array.isArray(question)) return ['Quiz question must be an object.'];
  for (const field of ['id', 'procedureId', 'stem', 'explanation']) if (!isText(question[field])) errors.push('Quiz question ' + field + ' is required.');
  if (!procedures.some(item => item.id === question.procedureId)) errors.push('Quiz question must reference an existing procedure.');
  if (!Number.isInteger(question.level) || question.level < 1 || question.level > 10) errors.push('Quiz level must be an integer from 1 to 10.');
  if (!PROCEDURE_LEVELS.has(question.track)) errors.push('Quiz track must be Basic or Advanced.');
  if (!Array.isArray(question.options) || question.options.length < 2) errors.push('Quiz question requires at least two answer options.');
  else {
    const ids = question.options.map(option => option?.id);
    if (ids.some(id => !isText(id)) || new Set(ids).size !== ids.length) errors.push('Answer option IDs must be present and unique.');
    if (question.options.some(option => !isText(option?.text))) errors.push('Every answer option requires text.');
    if (!isText(question.correctOptionId) || !ids.includes(question.correctOptionId)) errors.push('Correct answer must reference one of the available options.');
  }
  if (!REVIEW_STATUSES.has(question.review?.status)) errors.push('Quiz review status is invalid.');
  if (question.review?.status === 'approved') {
    if (!hasPopulation(question.population)) errors.push('Approved quiz questions require an explicit population label.');
    if (!isText(question.competencyId)) errors.push('Approved quiz questions require a competency ID.');
    if (!isText(question.procedureSection)) errors.push('Approved quiz questions require an exact procedure section reference.');
    if (!Array.isArray(question.sources) || question.sources.length === 0 || question.sources.some(source => !hasSource(source))) errors.push('Approved quiz questions require complete source attribution.');
    if (!isText(question.review.reviewerRole) || !isText(question.review.approvedAt) || !isText(question.review.version) || !isText(question.review.nextReviewAt)) errors.push('Approved quiz questions require reviewer role, approval date, version and next review date.');
    if (!hasDistinctRationales(question.options)) errors.push('Approved quiz questions require a distinct rationale for every answer option.');
    if (genericStemPatterns.some(pattern => pattern.test(question.stem.trim()))) errors.push('Approved quiz question uses a generic stem; specify the clinical context and decision.');
    if (hasNumericClaim(question) && (!isText(question.thresholdApproval?.authority) || !isText(question.thresholdApproval?.reference) || !isText(question.thresholdApproval?.approvedAt) || !hasPopulation(question.thresholdApproval?.population))) errors.push('Numeric clinical claims require an approved population-specific threshold reference and approval metadata.');
  }
  return errors;
}

export function analyzeQuizQuestion(question, existingQuestions = []) {
  const warnings = [];
  if (!question || typeof question !== 'object') return ['Question cannot be analyzed because it is not an object.'];
  if (genericStemPatterns.some(pattern => pattern.test(String(question.stem || '').trim()))) warnings.push('Generic stem: replace with a specific procedural decision and relevant context.');
  if (!isText(question.competencyId)) warnings.push('Missing competency ID; map the item to one measurable competency.');
  if (!isText(question.procedureSection)) warnings.push('Missing procedure section reference.');
  if (!hasPopulation(question.population)) warnings.push('Missing or overly broad population label.');
  if (Array.isArray(question.options) && !hasDistinctRationales(question.options)) warnings.push('Option rationales are missing or not distinct.');
  if (hasNumericClaim(question) && !question.thresholdApproval) warnings.push('Numeric claim detected; verify population-specific approval and source before publication.');
  for (const other of existingQuestions) {
    if (!other || other.id === question.id) continue;
    const sameCompetency = isText(question.competencyId) && question.competencyId === other.competencyId;
    const similarity = tokenSimilarity(question.stem, other.stem);
    if (normalizeText(question.stem) === normalizeText(other.stem)) warnings.push('Duplicate stem detected: ' + other.id + '.');
    else if (sameCompetency && similarity >= 0.42) warnings.push('Possible near-duplicate with ' + other.id + ' (same competency and highly similar stem); human review required.');
  }
  return [...new Set(warnings)];
}

export function validateContentCollection({ procedures = [], questions = [] } = {}) {
  const errors = [];
  const procedureIds = procedures.map(item => item?.id).filter(isText);
  const questionIds = questions.map(item => item?.id).filter(isText);
  if (new Set(procedureIds).size !== procedureIds.length) errors.push('Procedure IDs must be unique.');
  if (new Set(questionIds).size !== questionIds.length) errors.push('Quiz question IDs must be unique.');
  procedures.forEach((item, i) => validateProcedure(item).forEach(error => errors.push('Procedure ' + (i + 1) + ': ' + error)));
  questions.forEach((item, i) => {
    validateQuizQuestion(item, procedures).forEach(error => errors.push('Question ' + (i + 1) + ': ' + error));
    analyzeQuizQuestion(item, questions).forEach(warning => {
      if (warning.startsWith('Duplicate stem detected:')) errors.push('Question ' + (i + 1) + ': ' + warning);
    });
  });
  return errors;
}
export function isPublishableProcedure(item) { return validateProcedure(item).length === 0 && item.review.status === 'approved'; }
export function isPublishableQuestion(item, procedures) { return validateQuizQuestion(item, procedures).length === 0 && item.review.status === 'approved'; }
const APPROVED_VIDEO_HOSTS = new Set(['www.youtube-nocookie.com', 'youtube-nocookie.com', 'www.youtube.com', 'youtube.com', 'player.vimeo.com', 'video.publications.aap.org']);
export function validateVideo(video, procedures = []) {
  const errors = [];
  if (!video || typeof video !== 'object' || Array.isArray(video)) return ['Video record must be an object.'];
  for (const field of ['id', 'title', 'procedureId', 'embedUrl']) if (!isText(video[field])) errors.push('Video ' + field + ' is required.');
  if (!PROCEDURE_LEVELS.has(video.track)) errors.push('Video track must be Basic or Advanced.');
  if (!procedures.some(item => item.id === video.procedureId)) errors.push('Video must reference an existing procedure.');
  let host = '';
  try { const parsed = new URL(video.embedUrl); if (parsed.protocol !== 'https:') errors.push('Video embed URL must use HTTPS.'); host = parsed.hostname; }
  catch { errors.push('Video embed URL must be valid.'); }
  if (host && !APPROVED_VIDEO_HOSTS.has(host)) errors.push('Video embed host is not on the approved publisher allowlist.');
  if (video.review?.status !== 'approved') errors.push('Video must have approved review status.');
  if (video.review?.status === 'approved') {
    if (!isText(video.review.reviewerRole) || !isText(video.review.approvedAt) || !isText(video.review.version)) errors.push('Approved video requires reviewer role, approval date and version.');
    if (!Array.isArray(video.sources) || video.sources.length === 0 || video.sources.some(source => !hasSource(source))) errors.push('Approved video requires complete source attribution.');
    if (!isText(video.rightsStatus) || video.rightsStatus !== 'cleared') errors.push('Video usage rights must be cleared before publication.');
  }
  return errors;
}
export function isPublishableVideo(video, procedures) { return validateVideo(video, procedures).length === 0; }
