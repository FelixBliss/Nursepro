const PROCEDURE_LEVELS = new Set(['Basic', 'Advanced']);
const REVIEW_STATUSES = new Set(['draft', 'in_review', 'approved', 'rejected', 'retired']);
const isText = value => typeof value === 'string' && value.trim().length > 0;
const isHttpUrl = value => { if (!isText(value)) return false; try { return ['http:', 'https:'].includes(new URL(value).protocol); } catch { return false; } };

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
    if (!Array.isArray(question.sources) || question.sources.length === 0 || question.sources.some(source => !isText(source?.title) || !isText(source?.organization) || !isHttpUrl(source?.url) || !isText(source?.accessedAt))) errors.push('Approved quiz questions require complete source attribution.');
    if (!isText(question.review.reviewerRole) || !isText(question.review.approvedAt) || !isText(question.review.version)) errors.push('Approved quiz questions require reviewer role, approval date and version.');
    if (!Array.isArray(question.sources) || question.sources.length === 0) errors.push('Approved quiz questions require at least one source.');
  }
  return errors;
}

export function validateContentCollection({ procedures = [], questions = [] } = {}) {
  const errors = [];
  const procedureIds = procedures.map(item => item?.id).filter(isText);
  const questionIds = questions.map(item => item?.id).filter(isText);
  if (new Set(procedureIds).size !== procedureIds.length) errors.push('Procedure IDs must be unique.');
  if (new Set(questionIds).size !== questionIds.length) errors.push('Quiz question IDs must be unique.');
  procedures.forEach((item, i) => validateProcedure(item).forEach(error => errors.push('Procedure ' + (i + 1) + ': ' + error)));
  questions.forEach((item, i) => validateQuizQuestion(item, procedures).forEach(error => errors.push('Question ' + (i + 1) + ': ' + error)));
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
  try { const parsed = new URL(video.embedUrl); if (!['https:', 'http:'].includes(parsed.protocol)) errors.push('Video embed URL must use HTTP(S).'); host = parsed.hostname; }
  catch { errors.push('Video embed URL must be valid.'); }
  if (host && !APPROVED_VIDEO_HOSTS.has(host)) errors.push('Video embed host is not on the approved publisher allowlist.');
  if (video.review?.status !== 'approved') errors.push('Video must have approved review status.');
  if (video.review?.status === 'approved') {
    if (!isText(video.review.reviewerRole) || !isText(video.review.approvedAt) || !isText(video.review.version)) errors.push('Approved video requires reviewer role, approval date and version.');
    if (!Array.isArray(video.sources) || video.sources.length === 0 || video.sources.some(source => !isText(source?.title) || !isText(source?.organization) || !isHttpUrl(source?.url) || !isText(source?.accessedAt))) errors.push('Approved video requires complete source attribution.');
    if (!isText(video.rightsStatus) || video.rightsStatus !== 'cleared') errors.push('Video usage rights must be cleared before publication.');
  }
  return errors;
}
export function isPublishableVideo(video, procedures) { return validateVideo(video, procedures).length === 0; }
