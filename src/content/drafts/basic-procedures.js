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
  }
];

export function getDraftProcedure(id) {
  return draftProcedures.find(procedure => procedure.id === id) || null;
}
