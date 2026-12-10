const PROCEDURE_LEVELS = new Set(['Basic', 'Advanced']);
const REVIEW_STATUSES = new Set(['draft', 'in_review', 'approved', 'rejected', 'retired']);
const isText = value => typeof value === 'string' && value.trim().length > 0;
const isHttpUrl = value => { if (!isText(value)) return false; try { return ['http:', 'https:'].includes(new URL(value).protocol); } catch { return false; } };
const hasPopulation = value => isText(value) && !['all', 'everyone', 'general'].includes(value.trim().toLowerCase());
const sameText = (a, b) => isText(a) && isText(b) && a.trim().toLowerCase() === b.trim().toLowerCase();
const hasSource = source => isText(source?.id) && isText(source?.title) && isText(source?.organization) && isHttpUrl(source?.url) && isText(source?.accessedAt);
const hasDistinctRationales = options => Array.isArray(options) && options.every(option => isText(option?.rationale)) && new Set(options.map(option => option.rationale.trim().toLowerCase())).size === options.length;
const hasNumericClaim = question => {
  const text = [question?.stem, question?.explanation, ...(question?.options || []).flatMap(option => [option?.text, option?.rationale])].filter(isText).join(' ');
  return /(?:^|\s)\d+(?:\.\d+)?\s*(?:%|mmhg|mm\s*hg|bpm|°c|°f|seconds?|secs?|minutes?|mins?|hours?|hrs?|ml|l|mg|mcg|g|kg|cm|mm|\/)(?=\s|$|[),.;])/i.test(text) || /\b(?:less than|greater than|at least|more than|below|above|within)\s+\d/i.test(text);
};
const genericStemPatterns = [/^which step comes next\??$/i,/^what is the nurse'?s role\??$/i,/^which of the following is important\??$/i,/^what should the nurse do(?: next| in this situation)?\??$/i,/^what is the next step\??$/i,/^which action is correct\??$/i,/^what is important when .+\??$/i,/^what should be done\??$/i,/^which statement is correct\??$/i];
function normalizeText(value) { return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' '); }
function tokenSimilarity(a, b) {
  const left = new Set(normalizeText(a).split(' ').filter(token => token.length > 2));
  const right = new Set(normalizeText(b).split(' ').filter(token => token.length > 2));
  if (!left.size || !right.size) return 0;
  let intersection = 0; for (const token of left) if (right.has(token)) intersection++;
  return intersection / (left.size + right.size - intersection);
}
const claimsFor = procedure => Array.isArray(procedure?.evidenceClaims) ? procedure.evidenceClaims : [];
const sourceById = (procedure, id) => Array.isArray(procedure?.sources) ? procedure.sources.find(source => source.id === id) : undefined;
function validateEvidenceClaims(procedure) {
  const errors = [], claims = claimsFor(procedure), ids = claims.map(claim => claim?.id).filter(isText);
  if (!claims.length) return ['Approved procedure requires evidence claims linked to source IDs.'];
  if (ids.length !== claims.length || new Set(ids).size !== ids.length) errors.push('Procedure evidence claim IDs must be present and unique.');
  claims.forEach((claim, i) => {
    if (!isText(claim?.id) || !isText(claim?.section) || !hasPopulation(claim?.population) || !isText(claim?.statement)) errors.push('Evidence claim ' + (i + 1) + ' requires ID, exact section, population and supported statement.');
    const source = sourceById(procedure, claim?.sourceId);
    if (!source || !hasSource(source)) errors.push('Evidence claim ' + (i + 1) + ' must reference a complete source in the procedure source list.');
    if (!sameText(claim?.population, procedure.population)) errors.push('Evidence claim ' + (i + 1) + ' population must match the procedure population.');
  });
  return errors;
}
export function validateProcedure(procedure) {
  const errors = [];
  if (!procedure || typeof procedure !== 'object' || Array.isArray(procedure)) return ['Procedure must be an object.'];
  for (const field of ['id','title','summary','category']) if (!isText(procedure[field])) errors.push('Procedure ' + field + ' is required.');
  if (!PROCEDURE_LEVELS.has(procedure.level)) errors.push('Procedure level must be Basic or Advanced.');
  if (!REVIEW_STATUSES.has(procedure.review?.status)) errors.push('Procedure review status is invalid.');
  if (procedure.review?.status === 'approved') {
    for (const field of ['intendedLearner','scope','indications','contraindications','equipment','preparation','infectionPrevention','monitoring','documentation','aftercare','complications','stopCriteria','escalation']) if (!isText(procedure[field]) && !(Array.isArray(procedure[field]) && procedure[field].length)) errors.push('Approved procedure requires ' + field + '.');
    if (!hasPopulation(procedure.population)) errors.push('Approved procedure requires an explicit population label.');
    if (!Array.isArray(procedure.steps) || !procedure.steps.length) errors.push('Approved procedure requires ordered procedural steps.');
    if (!isText(procedure.author)) errors.push('Approved procedure requires an author.');
    for (const field of ['reviewerRole','approvedAt','version','nextReviewAt']) if (!isText(procedure.review[field])) errors.push('Approved content requires ' + field + '.');
    if (!Array.isArray(procedure.sources) || !procedure.sources.length) errors.push('Approved content requires at least one source.');
    errors.push(...validateEvidenceClaims(procedure));
  }
  if (!Array.isArray(procedure.sources)) errors.push('Procedure sources must be an array.');
  else procedure.sources.forEach((source,i) => {
    for (const [field,label] of [['id','stable source ID'],['title','title'],['organization','issuing organization'],['accessedAt','access date']]) if (!isText(source[field])) errors.push('Source ' + (i+1) + ' requires a ' + label + '.');
    if (!isHttpUrl(source.url)) errors.push('Source ' + (i+1) + ' requires a valid HTTP(S) URL.');
  });
  if (!Array.isArray(procedure.steps)) errors.push('Procedure steps must be an array.');
  return [...new Set(errors)];
}
export function validateQuizQuestion(question, procedures = []) {
  const errors = [];
  if (!question || typeof question !== 'object' || Array.isArray(question)) return ['Quiz question must be an object.'];
  for (const field of ['id','procedureId','stem','explanation']) if (!isText(question[field])) errors.push('Quiz question ' + field + ' is required.');
  const procedure = procedures.find(item => item?.id === question.procedureId);
  if (!procedure) errors.push('Quiz question must reference an existing procedure.');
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
    if (!Array.isArray(question.evidenceClaimIds) || !question.evidenceClaimIds.length || question.evidenceClaimIds.some(id => !isText(id)) || new Set(question.evidenceClaimIds).size !== question.evidenceClaimIds.length) errors.push('Approved quiz questions require unique evidence claim IDs.');
    if (!Array.isArray(question.sources) || !question.sources.length || question.sources.some(source => !hasSource(source))) errors.push('Approved quiz questions require complete source attribution with stable source IDs.');
    for (const field of ['reviewerRole','approvedAt','version','nextReviewAt']) if (!isText(question.review[field])) errors.push('Approved quiz questions require reviewer role, approval date, version and next review date.');
    if (!hasDistinctRationales(question.options)) errors.push('Approved quiz questions require a distinct rationale for every answer option.');
    if (genericStemPatterns.some(pattern => pattern.test(question.stem.trim()))) errors.push('Approved quiz question uses a generic stem; specify the clinical context and decision.');
    if (!procedure || procedure.review?.status !== 'approved' || validateProcedure(procedure).length) errors.push('Approved quiz question must reference a fully valid approved procedure.');
    if (procedure?.review?.status === 'approved' && !validateProcedure(procedure).length) {
      if (!sameText(question.population, procedure.population)) errors.push('Quiz question population must match its approved procedure population.');
      if (question.track !== procedure.level) errors.push('Quiz question track must match its approved procedure level.');
      const claims = claimsFor(procedure), selected = (question.evidenceClaimIds || []).map(id => claims.find(claim => claim.id === id));
      if (selected.some(claim => !claim)) errors.push('Every quiz evidence claim ID must exist on the linked approved procedure.');
      selected.filter(Boolean).forEach(claim => {
        if (!sameText(claim.population, question.population)) errors.push('Quiz evidence claim population must match the question population.');
        if (!sameText(claim.section, question.procedureSection)) errors.push('Quiz procedure section must match the linked evidence claim section.');
      });
      const sourceIds = new Set(selected.filter(Boolean).map(claim => claim.sourceId));
      if (Array.isArray(question.sources) && question.sources.some(source => {
        const linked = sourceById(procedure, source.sourceId || source.id);
        return !linked || !sourceIds.has(linked.id) || source.url !== linked.url || source.title !== linked.title || source.organization !== linked.organization;
      })) errors.push('Quiz sources must match the exact procedure sources supporting its selected evidence claims.');
      if (Array.isArray(question.sources) && question.sources.length && !question.sources.some(source => sourceIds.has(source.sourceId || source.id))) errors.push('Quiz question must cite at least one source that supports its selected evidence claims.');
    }
    if (hasNumericClaim(question)) {
      const approval = question.thresholdApproval, ids = new Set(question.evidenceClaimIds || []);
      if (!isText(approval?.authority) || !isText(approval?.reference) || !isText(approval?.approvedAt) || !sameText(approval?.population, question.population) || !ids.has(approval?.claimId) || !isText(approval?.sourceId)) errors.push('Numeric clinical claims require an approved population-matched threshold authority, reference, date and linked evidence claim/source.');
      else if (procedure && !claimsFor(procedure).some(claim => claim.id === approval.claimId && claim.sourceId === approval.sourceId)) errors.push('Numeric threshold approval must point to the selected procedure evidence claim and its source.');
    }
  }
  return [...new Set(errors)];
}
export function analyzeQuizQuestion(question, existingQuestions = []) {
  const warnings = [];
  if (!question || typeof question !== 'object') return ['Question cannot be analyzed because it is not an object.'];
  if (genericStemPatterns.some(pattern => pattern.test(String(question.stem || '').trim()))) warnings.push('Generic stem: replace with a specific procedural decision and relevant context.');
  if (!isText(question.competencyId)) warnings.push('Missing competency ID; map the item to one measurable competency.');
  if (!isText(question.procedureSection)) warnings.push('Missing procedure section reference.');
  if (!hasPopulation(question.population)) warnings.push('Missing or overly broad population label.');
  if (!Array.isArray(question.evidenceClaimIds) || !question.evidenceClaimIds.length) warnings.push('Missing evidence claim linkage; identify the exact approved claim(s) supporting the item.');
  if (Array.isArray(question.options) && !hasDistinctRationales(question.options)) warnings.push('Option rationales are missing or not distinct.');
  if (hasNumericClaim(question) && !question.thresholdApproval) warnings.push('Numeric claim detected; verify population-specific approval and source before publication.');
  for (const other of existingQuestions) {
    if (!other || other.id === question.id) continue;
    const sameCompetency = isText(question.competencyId) && question.competencyId === other.competencyId, similarity = tokenSimilarity(question.stem, other.stem);
    if (normalizeText(question.stem) === normalizeText(other.stem)) warnings.push('Duplicate stem detected: ' + other.id + '.');
    else if (sameCompetency && similarity >= 0.42) warnings.push('Possible near-duplicate with ' + other.id + ' (same competency and highly similar stem); human review required.');
  }
  return [...new Set(warnings)];
}
export function validateContentCollection({ procedures = [], questions = [] } = {}) {
  const errors = [], procedureIds = procedures.map(item => item?.id).filter(isText), questionIds = questions.map(item => item?.id).filter(isText);
  if (new Set(procedureIds).size !== procedureIds.length) errors.push('Procedure IDs must be unique.');
  if (new Set(questionIds).size !== questionIds.length) errors.push('Quiz question IDs must be unique.');
  procedures.forEach((item,i) => validateProcedure(item).forEach(error => errors.push('Procedure ' + (i+1) + ': ' + error)));
  questions.forEach((item,i) => {
    validateQuizQuestion(item,procedures).forEach(error => errors.push('Question ' + (i+1) + ': ' + error));
    analyzeQuizQuestion(item,questions).forEach(warning => { if (warning.startsWith('Duplicate stem detected:')) errors.push('Question ' + (i+1) + ': ' + warning); });
  });
  return [...new Set(errors)];
}
export function isPublishableProcedure(item) { return validateProcedure(item).length === 0 && item.review.status === 'approved'; }
export function isPublishableQuestion(item,procedures) { return validateQuizQuestion(item,procedures).length === 0 && item.review.status === 'approved'; }
const APPROVED_VIDEO_HOSTS = new Set(['www.youtube-nocookie.com','youtube-nocookie.com','www.youtube.com','youtube.com','player.vimeo.com','video.publications.aap.org']);
export function validateVideo(video,procedures = []) {
  const errors = [];
  if (!video || typeof video !== 'object' || Array.isArray(video)) return ['Video record must be an object.'];
  for (const field of ['id','title','procedureId','embedUrl']) if (!isText(video[field])) errors.push('Video ' + field + ' is required.');
  if (!PROCEDURE_LEVELS.has(video.track)) errors.push('Video track must be Basic or Advanced.');
  const procedure = procedures.find(item => item?.id === video.procedureId);
  if (!procedure || procedure.review?.status !== 'approved' || validateProcedure(procedure).length) errors.push('Video must reference a fully valid approved procedure.');
  let host = '';
  try { const parsed = new URL(video.embedUrl); if (parsed.protocol !== 'https:') errors.push('Video embed URL must use HTTPS.'); host = parsed.hostname; } catch { errors.push('Video embed URL must be valid.'); }
  if (host && !APPROVED_VIDEO_HOSTS.has(host)) errors.push('Video embed host is not on the approved publisher allowlist.');
  if (video.review?.status !== 'approved') errors.push('Video must have approved review status.');
  if (video.review?.status === 'approved') {
    for (const field of ['reviewerRole','approvedAt','version','nextReviewAt']) if (!isText(video.review[field])) errors.push('Approved video requires ' + field + '.');
    if (!Array.isArray(video.sources) || !video.sources.length || video.sources.some(source => !hasSource(source))) errors.push('Approved video requires complete source attribution.');
    if (video.rightsStatus !== 'cleared') errors.push('Video usage rights must be cleared before publication.');
    if (procedure?.review?.status === 'approved' && !validateProcedure(procedure).length) {
      if (!sameText(video.population,procedure.population)) errors.push('Video population must match its approved procedure population.');
      if (video.track !== procedure.level) errors.push('Video track must match its approved procedure level.');
    }
  }
  return [...new Set(errors)];
}
export function isPublishableVideo(video,procedures) { return validateVideo(video,procedures).length === 0; }
