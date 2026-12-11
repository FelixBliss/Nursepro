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


  {
    id: 'B-004',
    title: 'Safe sharps handling and disposal',
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: [
      'Identify sharps and occupational exposure risks.',
      'Use safety-engineered devices and approved safe-work practices within role.',
      'Dispose of used sharps using the approved point-of-use container and local waste pathway.',
      'Recognize unsafe, damaged or overfilled containers and escalate.',
      'Locate the facility needlestick/sharps injury reporting and post-exposure pathway.'
    ],
    evidenceClaims: [
      { id: 'B004-C01', claim: 'Sharps safety requires engineering and work-practice controls, staff training and approved disposal containers.', sourceIds: ['who-standard-precautions-2022', 'osha-bloodborne-pathogens-1910-1030', 'cdc-sharps-safety-healthcare-professionals'], status: 'evidence_mapped_local_review_required' },
      { id: 'B004-C02', claim: 'Sharps container placement, closure, fill-line, colour/labelling and final waste disposal are governed by local rules and product instructions.', sourceIds: ['osha-bloodborne-pathogens-1910-1030', 'ghana-moh-ipc-policy-2015'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [
      { id: 'B004-CONFLICT-01', topic: 'Container fill line, colour coding and waste pathway', sources: ['osha-bloodborne-pathogens-1910-1030', 'ghana-moh-ipc-policy-2015'], resolution: 'Do not export US OSHA waste colours or container rules. Use the exact local regulation, facility waste SOP, vendor process and container IFU.', blocksPublication: true }
    ],
    proposedSections: ['Sharps hazard recognition', 'Safety-engineered devices', 'Local safe handling rules', 'Approved point-of-use container', 'Container inspection/replacement and waste route', 'Exposure response and reporting'],
    videoCandidateIds: [],
    releaseRequirements: ['Current national/facility sharps and waste policy verified', 'Exact container and safety-device IFUs reviewed', 'Exposure response pathway approved', 'Original practical video produced or rights-cleared healthcare demonstration reviewed', 'IPC/waste management reviewer and competency assessor recorded', 'Governed facility profile active']
  },
  {
    id: 'B-005',
    title: 'Healthcare equipment cleaning and disinfection between patients',
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: [
      'Distinguish cleaning, disinfection and sterilization.',
      'Identify the staff role responsible for each item of shared patient-care equipment.',
      'Match the product and process to the device IFU, organism risk and facility policy.',
      'Demonstrate the approved between-patient process for a named equipment type.',
      'Recognize equipment that requires specialist reprocessing or removal from service.'
    ],
    evidenceClaims: [
      { id: 'B005-C01', claim: 'Shared non-critical patient-care equipment requires cleaning/disinfection between patient use according to the equipment IFU and facility policy.', sourceIds: ['cdc-environmental-cleaning-procedures-healthcare', 'cdc-core-infection-prevention-practices', 'nhs-england-nipcm-chapter-1'], status: 'evidence_mapped_local_review_required' },
      { id: 'B005-C02', claim: 'Critical and semi-critical devices require separate validated reprocessing pathways and must not be treated as routine surface cleaning.', sourceIds: ['cdc-environmental-cleaning-procedures-healthcare', 'who-environmental-cleaning-training-2023'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [
      { id: 'B005-CONFLICT-01', topic: 'Product selection, dilution/contact time and staff responsibility', sources: ['cdc-environmental-cleaning-procedures-healthcare', 'nhs-england-nipcm-chapter-1'], resolution: 'Use named device IFUs, approved disinfectant labels and the facility responsibility matrix. No universal product, concentration or contact time.', blocksPublication: true }
    ],
    proposedSections: ['Equipment classification and intended use', 'Role/responsibility matrix', 'Device IFU and approved product', 'Between-patient process by named equipment', 'Contact time and material compatibility', 'Documentation and removal from service'],
    videoCandidateIds: ['nurse-jenny-stethoscope-cleaning-b005'],
    releaseRequirements: ['Current facility equipment cleaning matrix verified', 'Named equipment and IFUs selected', 'Approved disinfectant label/contact time confirmed', 'Practical demonstration matched to exact device/product and rights cleared', 'IPC/biomedical/environmental services reviewer recorded', 'Governed facility profile active']
  },
  {
    id: 'B-006',
    title: 'Blood and body-fluid spill management',
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: [
      'Recognize a blood/body-fluid spill and protect the area.',
      'Select the response pathway based on spill type, size, organism risk, setting and role.',
      'Use the approved spill kit, PPE, disinfectant and waste route.',
      'Demonstrate safe cleanup under the facility-approved protocol.',
      'Escalate sharps, broken glass, exposure and other hazards.'
    ],
    evidenceClaims: [
      { id: 'B006-C01', claim: 'Blood and potentially infectious material spills require prompt cleanup/decontamination under facility policy and product instructions.', sourceIds: ['cdc-core-infection-prevention-practices', 'cdc-environmental-cleaning-procedures-healthcare', 'who-environmental-cleaning-training-2023'], status: 'evidence_mapped_local_review_required' },
      { id: 'B006-C02', claim: 'Spill-kit chemistry and waste handling are product- and jurisdiction-specific; a product demonstration is not a universal protocol.', sourceIds: ['gv-health-biohazard-spill-training-video-2021', 'nes-blood-body-fluid-spillage-training-2018', 'ghana-moh-ipc-policy-2015'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [
      { id: 'B006-CONFLICT-01', topic: 'Spill type, disinfectant chemistry, concentration/contact time and waste route', sources: ['cdc-environmental-cleaning-procedures-healthcare', 'gv-health-biohazard-spill-training-video-2021', 'ghana-moh-ipc-policy-2015'], resolution: 'Use the current facility spill algorithm, exact kit/disinfectant IFU and local waste regulation. Do not generalize proprietary kit chemistry.', blocksPublication: true }
    ],
    proposedSections: ['Area control and risk assessment', 'Spill classification', 'Approved spill kit and PPE', 'Local cleanup/disinfection process', 'Waste and equipment reprocessing', 'Exposure/incident escalation'],
    videoCandidateIds: ['gv-health-spill-cleanup-b006'],
    releaseRequirements: ['Current local spill policy and waste pathway verified', 'Exact kit/disinfectant IFU reviewed', 'Spill-size/organism escalation rules approved', 'Practical video reviewed against exact local kit and rights cleared', 'IPC/environmental services reviewer recorded', 'Governed facility profile active']
  },
  {
    id: 'B-007',
    title: 'Preparation of a clean bedside procedure area',
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: [
      'Assess the bedside environment for avoidable contamination risks.',
      'Select the approved aseptic approach based on procedure risk and key-parts/key-sites.',
      'Prepare a clean work surface/field and organize equipment without compromising asepsis.',
      'Distinguish Standard-ANTT and Surgical-ANTT where adopted by local policy.',
      'Recognize and respond to contamination of the field or key parts.'
    ],
    evidenceClaims: [
      { id: 'B007-C01', claim: 'ANTT uses key-part/key-site protection and distinguishes Standard-ANTT from Surgical-ANTT.', sourceIds: ['antt-clinical-practice-framework-2024', 'who-standard-precautions-2022'], status: 'evidence_mapped_local_review_required' },
      { id: 'B007-C02', claim: 'The aseptic field and technique must be selected according to procedure risk and local policy; one setup is not appropriate for every procedure.', sourceIds: ['antt-clinical-practice-framework-2024', 'nhs-england-nipcm-chapter-1'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [
      { id: 'B007-CONFLICT-01', topic: 'Field type, PPE, sterile equipment and staff competency', sources: ['antt-clinical-practice-framework-2024', 'nhs-england-nipcm-chapter-1'], resolution: 'Use the current local ANTT framework and procedure-specific policy. Do not publish one generic bedside setup sequence for all invasive procedures.', blocksPublication: true }
    ],
    proposedSections: ['Environmental risk assessment', 'Procedure-specific aseptic risk classification', 'Key-parts/key-sites identification', 'Field selection and equipment layout', 'Aseptic maintenance and contamination response', 'Observed competency checklist'],
    videoCandidateIds: ['antt-asap-reviewed-practical-video-b007'],
    releaseRequirements: ['Current facility ANTT/aseptic policy verified', 'Procedure-specific field type and equipment confirmed', 'Exact tray/surface products and IFUs reviewed', 'Practical video reviewed against ANTT Framework 2024 and local procedure', 'Qualified IPC/clinical reviewer and competency assessor recorded', 'Governed facility profile active']
  },

];

export function getDraftProcedure(id) {
  return draftProcedures.find(procedure => procedure.id === id) || null;
}
