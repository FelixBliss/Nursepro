// Draft-only procedure content. This collection is not imported by the learner UI.
export const draftProcedures = [
  {
    id: 'B-001',
    title: 'Clinical hand hygiene',
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: {
      status: 'draft',
      reviewerRole: null,
      reviewerOrganization: null,
      approvedAt: null,
      nextReviewAt: null,
      version: '0.1-draft'
    },
    availability: {
      status: 'unavailable',
      jurisdictions: [],
      subregions: [],
      facilityRequired: true,
      facilityIds: []
    },
    learningOutcomes: [
      'Identify the healthcare moments when hand hygiene is required.',
      'Distinguish alcohol-based handrub from soap-and-water handwashing under the adopted local policy.',
      'Demonstrate the complete technique approved for the selected jurisdiction and product.',
      'Explain why gloves do not replace hand hygiene.',
      'Locate local guidance for products, skin care and additional precautions.'
    ],
    evidenceClaims: [
      {
        id: 'B001-C01',
        claim: 'Hand hygiene is required at defined points before and after patient contact, aseptic tasks, body-fluid exposure risk and contact with the patient environment.',
        sourceIds: ['who-standard-precautions-2022', 'who-hand-hygiene-healthcare-2009', 'ghana-moh-ipc-policy-2015'],
        status: 'evidence_mapped_local_review_required'
      },
      {
        id: 'B001-C02',
        claim: 'Alcohol-based handrub and soap-and-water handwashing are distinct methods with different indications and techniques.',
        sourceIds: ['who-standard-precautions-2022', 'who-hand-hygiene-healthcare-2009'],
        status: 'evidence_mapped_local_review_required'
      },
      {
        id: 'B001-C03',
        claim: 'Gloves do not replace hand hygiene.',
        sourceIds: ['who-standard-precautions-2022', 'ghana-moh-ipc-policy-2015'],
        status: 'evidence_mapped_local_review_required'
      }
    ],
    unresolvedConflicts: [
      {
        id: 'B001-CONFLICT-01',
        topic: 'Handwashing technique duration',
        sources: ['who-standard-precautions-2022', 'ghana-moh-ipc-policy-2015'],
        resolution: 'Do not publish a universal duration. Obtain an authorized Ghana IPC decision and maintain separate jurisdiction-specific variants where recommendations differ.',
        blocksPublication: true
      }
    ],
    excludedContent: [
      'Surgical hand antisepsis and operating-theatre scrub',
      'Specialist isolation protocols not mapped to the selected jurisdiction',
      'Treatment of occupational hand dermatitis',
      'Product-specific technique not supported by the exact manufacturer instructions'
    ],
    proposedSections: [
      'Purpose and indications',
      'Healthcare hand-hygiene moments',
      'Alcohol-based handrub method',
      'Soap-and-water method',
      'Glove use and hand hygiene',
      'Skin integrity and product considerations',
      'Documentation and audit where locally required',
      'Common errors and competency checklist'
    ],
    videoCandidateIds: [
      'who-handwashing-demonstration-b001',
      'cdc-hand-hygiene-foundations-b001',
      'who-five-moments-hand-hygiene-b001'
    ],
    releaseRequirements: [
      'Current jurisdiction-specific IPC policy verified',
      'Handwashing-duration conflict resolved for the relevant jurisdiction',
      'Product and facility workflow approved',
      'Complete practical videos clinically reviewed and rights-cleared for intended use',
      'Qualified adult nursing and IPC review recorded',
      'Competency checklist approved',
      'Governed jurisdiction/facility profile active'
    ]
  },

  {
    id: 'B-002',
    title: 'Donning task-appropriate personal protective equipment',
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: [
      'Explain how the task and anticipated exposure determine PPE selection.',
      'Identify the PPE ensemble required by the current local policy.',
      'Demonstrate the complete donning method for the exact approved ensemble.',
      'Check product integrity and fit under the relevant manufacturer instructions.',
      'Identify when respiratory protection fit testing or specialist training is required.'
    ],
    evidenceClaims: [
      { id: 'B002-C01', claim: 'PPE selection is based on anticipated exposure, task and applicable precautions.', sourceIds: ['who-standard-precautions-2022', 'cdc-core-infection-prevention-practices', 'phac-routine-practices-additional-precautions'], status: 'evidence_mapped_local_review_required' },
      { id: 'B002-C02', claim: 'There is no single PPE ensemble or donning sequence for every task, organism and jurisdiction.', sourceIds: ['who-standard-precautions-2022', 'nhs-england-nipcm-chapter-1', 'phac-routine-practices-additional-precautions'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [
      { id: 'B002-CONFLICT-01', topic: 'PPE selection matrices and donning sequence', sources: ['who-standard-precautions-2022', 'nhs-england-nipcm-chapter-1', 'phac-routine-practices-additional-precautions'], resolution: 'Maintain a separate current PPE matrix and sequence for each jurisdiction/facility and task. Do not create a global universal sequence.', blocksPublication: true }
    ],
    proposedSections: ['Risk assessment and precaution selection', 'PPE ensemble identification', 'Product checks and preparation', 'Local donning sequence', 'Respiratory protection and fit testing', 'Common errors and competency checklist'],
    videoCandidateIds: ['paho-ppe-donning-covid-b002', 'dvids-ppe-donning-doffing-simulation-b002-b003'],
    releaseRequirements: ['Current local PPE matrix verified', 'Exact PPE product IFUs reviewed', 'Respiratory protection/fit-testing requirements mapped', 'Practical video fully reviewed and rights cleared', 'Qualified IPC reviewer and competency assessor recorded', 'Governed facility profile active']
  },
  {
    id: 'B-003',
    title: 'Doffing personal protective equipment safely',
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: [
      'Explain why PPE removal is a high-risk point for self-contamination.',
      'Identify clean/contaminated zones and the local disposal/reprocessing pathway.',
      'Demonstrate the approved doffing sequence for the exact PPE ensemble.',
      'Perform hand hygiene at the points required by the approved local protocol.',
      'Recognize contamination or exposure and activate the local response pathway.'
    ],
    evidenceClaims: [
      { id: 'B003-C01', claim: 'Safe PPE removal and hand hygiene are required within the infection-prevention framework.', sourceIds: ['who-standard-precautions-2022', 'cdc-core-infection-prevention-practices'], status: 'evidence_mapped_local_review_required' },
      { id: 'B003-C02', claim: 'Doffing sequence, clean/contaminated zones and disposal/reprocessing are ensemble- and facility-specific.', sourceIds: ['who-standard-precautions-2022', 'nhs-england-nipcm-chapter-1', 'phac-routine-practices-additional-precautions'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [
      { id: 'B003-CONFLICT-01', topic: 'Doffing sequence and observer requirements', sources: ['who-standard-precautions-2022', 'nhs-england-nipcm-chapter-1', 'phac-routine-practices-additional-precautions'], resolution: 'Use the exact current local ensemble-specific sequence. Observer/buddy roles apply only where the local protocol requires them.', blocksPublication: true }
    ],
    proposedSections: ['Exact PPE ensemble and applicable policy', 'Doffing area preparation', 'Local doffing sequence and hand-hygiene points', 'Waste/reprocessing pathway', 'Exposure/contamination response', 'Common errors and observed competency checklist'],
    videoCandidateIds: ['paho-ppe-doffing-covid-b003', 'dvids-ppe-donning-doffing-simulation-b002-b003'],
    releaseRequirements: ['Current local doffing policy verified', 'Exact PPE and reprocessing IFUs reviewed', 'Observer/contamination-zone requirements mapped', 'Practical video fully reviewed and rights cleared', 'Qualified IPC reviewer and competency assessor recorded', 'Governed facility profile active']
  },

];

export function getDraftProcedure(id) {
  return draftProcedures.find(procedure => procedure.id === id) || null;
}
