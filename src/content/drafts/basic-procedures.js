// Structured Basic procedure content. The learner content adapter loads these guides for owner-led review during deployment. They remain educational references and do not claim independent clinical approval.
export const draftProcedures = [
  {
    id: 'B-001',
    title: 'Clinical hand hygiene',
    workingDraft: {
          "purpose": "Reduce transmission of microorganisms by cleaning hands at the moments required by the current infection-prevention policy and by using the correct method for the task and exposure.",
          "indications": [
                "Before touching a patient and before a clean or aseptic task.",
                "After body-fluid exposure risk, after touching a patient and after touching the patient's immediate environment.",
                "Whenever hands are visibly soiled and when local policy or organism-specific precautions require soap and water."
          ],
          "equipment": [
                "Alcohol-based handrub approved by the facility and suitable for the care setting.",
                "Access to a handwashing sink, liquid soap and disposable towels when soap-and-water washing is indicated.",
                "Hand-care products approved for clinical use where needed.",
                "PPE appropriate to the task; gloves do not replace hand hygiene."
          ],
          "steps": [
                "Identify the indication for hand hygiene and choose alcohol-based handrub or soap and water according to visible soil, organism-specific precautions and current local policy.",
                "Remove hand and wrist items that are not permitted by the local hand-hygiene policy. Check hands for cuts or dermatitis and report skin problems that affect safe practice.",
                "For alcohol-based handrub, apply the product to dry hands in the amount specified by the product instructions. Cover palms, backs of hands, between fingers, thumbs, fingertips and around nails, rubbing until dry.",
                "For soap-and-water washing, wet hands, apply liquid soap and systematically rub all hand surfaces, including palms, backs, interdigital spaces, thumbs, fingertips and wrists as required by local policy.",
                "Rinse thoroughly under running water without touching the sink basin. Dry with a clean disposable towel and use the towel to turn off manual taps where required.",
                "Allow hands to dry fully before donning gloves or undertaking a task where wet hands could compromise asepsis or glove integrity.",
                "Perform hand hygiene again at the next indicated moment, including after glove removal. Dispose of towels and maintain the handwashing area according to facility policy."
          ],
          "safetyPrecautions": [
                "Gloves do not replace hand hygiene; perform hand hygiene before donning and after removing gloves as indicated.",
                "Use soap and water when hands are visibly soiled and when required by the organism-specific or local infection-prevention policy.",
                "Do not apply alcohol handrub to wet hands or use it as a substitute when the policy requires washing.",
                "Use only approved products and follow the exact product instructions; do not combine products unless approved.",
                "Avoid touching the sink basin or contaminated surfaces after washing. Recontamination requires repeating hand hygiene.",
                "Do not specify one universal duration for every product and method; follow the current local policy and manufacturer instructions.",
                "Report dermatitis, skin breakdown or product intolerance and use the approved occupational-health pathway."
          ],
          "evidenceSourceIds": [
                "who-standard-precautions-2022",
                "who-hand-hygiene-healthcare-2009",
                "ghana-moh-ipc-policy-2015"
          ],
          "videoCandidateIds": [
                "who-handwashing-demonstration-b001",
                "cdc-hand-hygiene-foundations-b001",
                "who-five-moments-hand-hygiene-b001"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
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
    videoCandidateIds: ['who-handwashing-demonstration-b001',
      'cdc-hand-hygiene-foundations-b001',
      'who-five-moments-hand-hygiene-b001', 'registerednurserern-hand-hygiene-b001'],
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
    workingDraft: {
          "purpose": "Prepare and don task-appropriate personal protective equipment (PPE) to reduce exposure to infectious material, chemicals or other workplace hazards according to the task and required precautions.",
          "indications": [
                "Before entering a care area or undertaking a task where anticipated exposure requires PPE.",
                "When transmission-based precautions or a procedure-specific risk assessment specifies a particular PPE ensemble.",
                "When respiratory protection or other specialist PPE is required under the current local policy."
          ],
          "equipment": [
                "Current local PPE matrix or task-specific risk assessment.",
                "PPE specified for the task, which may include gloves, gown/apron, medical mask or respirator, eye protection and head/foot protection.",
                "Fit-tested respirator of the required model where respiratory protection is indicated.",
                "Hand hygiene supplies and a clean area for preparation.",
                "Mirror or trained observer where required to check fit and correct donning."
          ],
          "steps": [
                "Identify the task, anticipated exposure, transmission precautions and exact PPE ensemble required by the current local policy. Do not assume one ensemble suits every task.",
                "Check that each item is the correct type, size, intact, in date where applicable and compatible with other PPE. Confirm respirator fit-testing requirements where relevant.",
                "Remove or secure personal items as required by local policy and perform hand hygiene before handling clean PPE.",
                "Don the required gown or apron using the sequence specified by the local PPE matrix. Ensure coverage and secure fastenings without compromising movement.",
                "Apply the required mask or respirator according to its manufacturer instructions. For a respirator, perform the required user seal check; a seal check does not replace formal fit testing.",
                "Apply eye or face protection without contaminating the inner surface and ensure it is compatible with the mask/respirator.",
                "Don gloves last where the local sequence requires it, ensuring cuffs overlap the gown sleeves when indicated and that gloves are the correct size.",
                "Ask a trained observer to check the ensemble where required. Confirm that vision, movement, communication and access to emergency equipment remain adequate before patient contact."
          ],
          "safetyPrecautions": [
                "PPE selection and donning sequence vary by task, organism, product and jurisdiction; follow the current local matrix rather than a universal sequence.",
                "A respirator must be the correct model and size and meet fit-testing requirements; a user seal check alone is not fit testing.",
                "Do not use torn, wet, damaged, expired or incompatible PPE.",
                "Avoid touching the face or adjusting contaminated PPE during care; follow the approved doffing pathway if adjustment is necessary.",
                "Gloves are task-specific and do not replace hand hygiene.",
                "If PPE is unavailable, damaged or cannot be fitted correctly, stop and escalate before entering the exposure area unless an emergency response protocol directs otherwise."
          ],
          "evidenceSourceIds": [
                "who-standard-precautions-2022",
                "cdc-core-infection-prevention-practices",
                "phac-routine-practices-additional-precautions",
                "nhs-england-nipcm-chapter-1"
          ],
          "videoCandidateIds": [
                "paho-ppe-donning-covid-b002",
                "dvids-ppe-donning-doffing-simulation-b002-b003"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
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
    videoCandidateIds: ['paho-ppe-donning-covid-b002', 'dvids-ppe-donning-doffing-simulation-b002-b003', 'registerednurserern-ppe-donning-doffing-b002'],
    releaseRequirements: ['Current local PPE matrix verified', 'Exact PPE product IFUs reviewed', 'Respiratory protection/fit-testing requirements mapped', 'Practical video fully reviewed and rights cleared', 'Qualified IPC reviewer and competency assessor recorded', 'Governed facility profile active']
  },
  {
    id: 'B-003',
    title: 'Doffing personal protective equipment safely',
    workingDraft: {
          "purpose": "Remove PPE in a controlled manner that minimizes self-contamination, environmental contamination and exposure to infectious material.",
          "indications": [
                "After completing care in an area where PPE has been worn.",
                "When leaving a designated isolation or contaminated care zone according to local workflow.",
                "When PPE becomes damaged, heavily contaminated or requires replacement under the exposure response policy."
          ],
          "equipment": [
                "Current local doffing sequence and designated clean/contaminated zones.",
                "Appropriate waste and linen receptacles, including regulated waste where required.",
                "Hand hygiene supplies and any approved disinfectant for reusable eye protection.",
                "Trained observer or doffing assistant where required by the risk level or local policy."
          ],
          "steps": [
                "Before removing PPE, identify the designated doffing location and the current sequence for the exact ensemble and precaution category.",
                "Avoid touching the face, clothing or clean surfaces with contaminated gloves. If a trained observer is required, confirm their role and instructions.",
                "Remove the most contaminated outer item first according to the local sequence, using the designated technique and avoiding contact with skin or clothing.",
                "Remove gloves using the approved glove-removal method. Perform hand hygiene at the points specified by the local sequence before handling clean PPE surfaces.",
                "Remove gown or apron by the approved method, turning contaminated surfaces inward and disposing of or segregating it through the correct waste/linen pathway.",
                "Remove eye protection by handling only the designated arms, strap or rear attachment. Place reusable items in the approved reprocessing container.",
                "Remove mask or respirator only at the designated stage and location. Handle straps or ties rather than the front surface; keep respiratory protection in place until outside the contaminated area if local policy requires.",
                "Perform hand hygiene immediately after removal and between steps wherever the local sequence specifies. Complete any additional hand/face washing required by the exposure policy.",
                "If contamination of skin, clothing or mucous membranes is suspected, stop the routine sequence and activate the occupational exposure pathway.",
                "Clean and store reusable PPE according to its manufacturer instructions and facility reprocessing policy. Report damaged equipment and document exposure incidents."
          ],
          "safetyPrecautions": [
                "Doffing sequence depends on the exact PPE ensemble and isolation protocol; use the current local sequence and observer support where required.",
                "Treat the front of masks, eye protection, gowns and gloves as potentially contaminated; avoid touching these surfaces.",
                "Do not remove a respirator inside a contaminated area when local policy requires it to remain on until the safe zone.",
                "Perform hand hygiene at the specified points and immediately after the full sequence.",
                "Do not reuse single-use PPE or place reusable PPE into ordinary waste unless the local policy directs it.",
                "If PPE tears or contamination occurs, stop and follow the exposure response pathway rather than improvising."
          ],
          "evidenceSourceIds": [
                "who-standard-precautions-2022",
                "cdc-core-infection-prevention-practices",
                "nhs-england-nipcm-chapter-1",
                "phac-routine-practices-additional-precautions"
          ],
          "videoCandidateIds": [
                "paho-ppe-doffing-covid-b003",
                "dvids-ppe-donning-doffing-simulation-b002-b003"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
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
    videoCandidateIds: ['paho-ppe-doffing-covid-b003', 'dvids-ppe-donning-doffing-simulation-b002-b003', 'registerednurserern-ppe-donning-doffing-b003'],
    releaseRequirements: ['Current local doffing policy verified', 'Exact PPE and reprocessing IFUs reviewed', 'Observer/contamination-zone requirements mapped', 'Practical video fully reviewed and rights cleared', 'Qualified IPC reviewer and competency assessor recorded', 'Governed facility profile active']
  },


  {
    id: 'B-004',
    title: 'Safe sharps handling and disposal',
    workingDraft: {
          "purpose": "Prevent sharps injuries and bloodborne pathogen exposure through safe device selection, handling, immediate disposal and prompt exposure reporting.",
          "indications": [
                "Whenever a needle, lancet, scalpel or other sharp instrument is prepared, used, transported or discarded.",
                "When handling sharps containers or responding to an unsafe or damaged sharps device.",
                "After any needlestick, cut or splash exposure requiring immediate occupational-health response."
          ],
          "equipment": [
                "Safety-engineered sharps devices appropriate to the procedure.",
                "Approved puncture-resistant, leak-resistant sharps container positioned close to the point of use.",
                "PPE appropriate to the procedure and anticipated exposure.",
                "Approved sharps injury/exposure reporting pathway and first-aid supplies."
          ],
          "steps": [
                "Before the procedure, select a safety-engineered device where available and check the sharps container is approved, accessible, stable and not beyond its fill line.",
                "Prepare a clear work area and plan where the sharp will be placed immediately after use. Avoid passing exposed sharps hand-to-hand where a neutral zone is feasible.",
                "Use the sharp only for its intended purpose and maintain awareness of the device tip and other team members throughout the task.",
                "Activate the device's safety feature immediately after use, using the manufacturer's method and without directing the sharp toward another person.",
                "Dispose of the sharp immediately at the point of use into the approved sharps container. Do not carry an exposed sharp across the room or leave it on a bed, trolley or work surface.",
                "Never recap, bend, break, detach or manually manipulate a used needle unless a specific approved device or exceptional local protocol explicitly requires a safe method.",
                "Keep sharps containers upright, secured and within reach. Close and replace the container at the manufacturer's fill line or local replacement trigger; do not force items into an overfilled container.",
                "If a sharp is found loose or protruding, do not reach into the container or attempt to retrieve it. Restrict access and notify the responsible waste/infection-prevention team.",
                "After a sharps injury, stop the task, provide immediate first aid according to the exposure policy, report promptly and attend the designated occupational-health assessment without delay.",
                "Document device failure, near misses and exposures through the facility reporting system and participate in review of preventable causes."
          ],
          "safetyPrecautions": [
                "Never place hands or fingers inside a sharps container or attempt to retrieve a discarded sharp.",
                "Do not recap, bend, break or manually detach used needles as a routine practice.",
                "Use safety-engineered devices and the correct container; never overfill or force sharps into a container.",
                "Do not leave sharps unattended or pass an exposed sharp without an agreed safe handover method.",
                "After exposure, follow the immediate first-aid and occupational-health pathway; do not wait for symptoms or the end of the shift.",
                "Report faulty safety mechanisms and near misses so equipment and workflow risks can be addressed."
          ],
          "evidenceSourceIds": [
                "who-standard-precautions-2022",
                "osha-bloodborne-pathogens-1910-1030",
                "cdc-sharps-safety-healthcare-professionals",
                "ghana-moh-ipc-policy-2015"
          ],
          "videoCandidateIds": [
                "hssc-needle-stick-injury-prevention-disposal-b004"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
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
    videoCandidateIds: ['hssc-needle-stick-injury-prevention-disposal-b004'],
    releaseRequirements: ['Current national/facility sharps and waste policy verified', 'Exact container and safety-device IFUs reviewed', 'Exposure response pathway approved', 'Original practical video produced or rights-cleared healthcare demonstration reviewed', 'IPC/waste management reviewer and competency assessor recorded', 'Governed facility profile active']
  },
  {
    id: 'B-005',
    title: 'Healthcare equipment cleaning and disinfection between patients',
    workingDraft: {
          "purpose": "Reduce cross-transmission by cleaning and disinfecting shared patient-care equipment between patients and whenever visibly contaminated, using the correct product and reprocessing pathway.",
          "indications": [
                "After use of shared non-critical patient-care equipment and before it is used for another patient.",
                "When equipment is visibly soiled or contaminated during patient care.",
                "When the device instructions or local infection-prevention policy specifies cleaning/disinfection or specialist reprocessing."
          ],
          "equipment": [
                "Exact equipment manufacturer's cleaning and disinfection instructions.",
                "Facility-approved detergent/disinfectant compatible with the device and organism risk.",
                "Appropriate PPE and hand hygiene supplies.",
                "Clean cloths/wipes and approved waste receptacle.",
                "Labelled clean/dirty equipment storage areas or transport containers."
          ],
          "steps": [
                "Identify the equipment, its patient-contact category, contamination risk and the responsible cleaning/reprocessing role.",
                "Check the exact device instructions for compatible cleaning agents, disassembly, immersion restrictions, required contact time and drying method.",
                "Perform hand hygiene and apply PPE appropriate to the chemical and biological exposure risk.",
                "Remove visible soil using the approved cleaning method before disinfection when required; organic material can reduce disinfectant effectiveness.",
                "Apply the approved product to all required surfaces, including handles, controls and high-touch areas, while avoiding electrical openings and materials that the manufacturer excludes.",
                "Keep the surface visibly wet for the full product-specified contact time. Do not shorten the time or assume all products share the same contact time.",
                "Rinse, dry or reassemble only as required by the device and product instructions. Ensure the equipment is safe and fully dry before use where required.",
                "Inspect for damage, residue, missing parts or malfunction. Remove defective equipment from service and report it.",
                "Store the cleaned item in the designated clean area and prevent contact with contaminated equipment during transport or storage.",
                "Document cleaning or reprocessing when required by the equipment, facility policy or audit process."
          ],
          "safetyPrecautions": [
                "Cleaning, low/intermediate/high-level disinfection and sterilization are not interchangeable; follow the equipment's intended reprocessing category.",
                "Never mix cleaning chemicals or use an unapproved product; follow the safety data sheet and manufacturer instructions.",
                "Contact time, dilution and compatibility are product-specific; do not use universal numeric values.",
                "Do not immerse electrical equipment or damage-sensitive devices unless the IFU explicitly permits it.",
                "Equipment requiring high-level disinfection or sterilization must go through the designated specialist reprocessing service.",
                "Use PPE for chemical exposure and ensure adequate ventilation where required.",
                "If cleaning cannot be completed safely or the device is damaged, remove it from use and obtain a replacement."
          ],
          "evidenceSourceIds": [
                "cdc-environmental-cleaning-procedures-healthcare",
                "cdc-core-infection-prevention-practices",
                "nhs-england-nipcm-chapter-1",
                "who-environmental-cleaning-training-2023"
          ],
          "videoCandidateIds": [
                "nurse-jenny-stethoscope-cleaning-b005"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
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
    workingDraft: {
          "purpose": "Contain and safely remove blood or body-fluid spills to protect patients, staff and visitors and reduce environmental contamination, using the approved spill kit and local waste pathway.",
          "indications": [
                "A blood or body-fluid spill is identified in a patient-care or clinical environment.",
                "A spill contains potentially infectious material or presents a slip, splash, sharps or chemical hazard.",
                "A spill exceeds the staff member's training, available equipment or local cleanup authorization."
          ],
          "equipment": [
                "Facility-approved spill kit suitable for the spill type and size.",
                "PPE specified by the spill policy and anticipated splash/aerosol risk.",
                "Approved absorbent materials, detergent and disinfectant compatible with the surface and organism risk.",
                "Puncture-resistant sharps container if broken glass or sharps are present and staff are authorized to manage them.",
                "Approved clinical waste bags/containers and hand hygiene supplies."
          ],
          "steps": [
                "Prevent access to the affected area and warn others of slip, splash or exposure hazards. Call the designated cleaning or infection-prevention team if the spill is outside your role.",
                "Identify the material and approximate extent of the spill without touching it. Consider blood/body fluid, chemical co-contamination, broken glass, sharps and high-risk infectious material.",
                "Check the local spill policy and spill-kit instructions to select the correct PPE, absorbent materials, disinfectant and waste route.",
                "Perform hand hygiene and put on the specified PPE before approaching the spill. Add face/eye protection where splash risk exists.",
                "If sharps or broken glass are present, do not pick them up by hand. Use the approved mechanical collection tool only if trained and authorized; otherwise isolate the area and summon the responsible team.",
                "Cover and absorb the spill using the kit's approved materials, working from the outside toward the centre where directed by the local procedure and avoiding splashing or aerosol generation.",
                "Remove visible organic material using the approved detergent/cleaning process. Apply the designated disinfectant in accordance with its label, surface compatibility and required contact time.",
                "Dispose of absorbents, PPE and contaminated materials using the local clinical waste classification. Do not compress waste by hand or overfill containers.",
                "Clean reusable equipment according to its IFU, remove PPE using the approved doffing sequence and perform hand hygiene.",
                "Report exposure, injury, large spill, equipment failure or suspected high-risk contamination through the local pathway. Document the incident where required."
          ],
          "safetyPrecautions": [
                "Do not clean a spill beyond your training, authorization or available PPE; isolate the area and call the appropriate team.",
                "Never handle broken glass or sharps directly by hand.",
                "Avoid splashing, spraying or dry sweeping contaminated material.",
                "Use only the disinfectant, concentration and contact time specified by the spill policy and product label; do not invent a universal recipe.",
                "Do not mix chlorine products with acids, ammonia or other chemicals.",
                "Follow the correct waste stream and exposure reporting pathway.",
                "If a splash reaches eyes, mouth, broken skin or clothing, initiate the relevant first-aid and occupational exposure protocol immediately."
          ],
          "evidenceSourceIds": [
                "cdc-core-infection-prevention-practices",
                "cdc-environmental-cleaning-procedures-healthcare",
                "who-environmental-cleaning-training-2023",
                "ghana-moh-ipc-policy-2015"
          ],
          "videoCandidateIds": [
                "gv-health-spill-cleanup-b006"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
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
    workingDraft: {
          "purpose": "Prepare a clean bedside work area and aseptic field that protects key parts and key sites during a procedure, reducing avoidable contamination and infection risk.",
          "indications": [
                "Before a procedure requiring an aseptic technique or clean field.",
                "When preparing equipment and supplies for wound care, vascular access, catheter care or another task requiring protection of key parts/sites.",
                "Whenever contamination of the work surface or field is suspected."
          ],
          "equipment": [
                "Current procedure plan and local aseptic non-touch technique (ANTT) policy.",
                "Clean trolley or bedside work surface and approved surface disinfectant.",
                "Sterile or clean equipment appropriate to the procedure and ANTT approach.",
                "Sterile field or tray where the procedure requires Surgical-ANTT.",
                "Hand hygiene supplies, PPE and waste receptacle.",
                "Labels or packaging needed to maintain traceability and sterile integrity."
          ],
          "steps": [
                "Confirm the procedure and identify the key parts and key sites that must remain protected from contamination.",
                "Select the aseptic approach required by the procedure and local policy. Standard-ANTT and Surgical-ANTT are distinct approaches; do not downgrade a procedure that requires a critical aseptic field.",
                "Gather all required equipment before starting and check packaging integrity, expiry, compatibility and sterility where applicable.",
                "Perform hand hygiene and apply task-appropriate PPE. Clean and disinfect the trolley or work surface using the approved product and its specified contact time; allow it to dry as directed.",
                "Arrange equipment in a logical sequence, separating clean/sterile items from used or contaminated items. Avoid placing key parts directly on unprotected surfaces.",
                "Open sterile packages using the approved aseptic method and establish the required field without reaching across or touching key parts or key sites.",
                "Handle key parts only with sterile gloves or an approved non-touch method. If direct contact or contamination occurs, replace the contaminated item or re-establish the field.",
                "Maintain the field throughout the procedure. Keep unnecessary personnel and movement away and prevent the field from becoming wet, touched or compromised.",
                "If contamination occurs, stop the procedure when safe, identify the contaminated item/area and replace or re-establish the field according to local policy.",
                "Dispose of waste safely, clean the area and reprocess equipment as required. Perform hand hygiene and document the procedure and any contamination event."
          ],
          "safetyPrecautions": [
                "Identify key parts and key sites before opening equipment; asepsis is not achieved by simply placing items on a sterile drape.",
                "Use the ANTT approach specified by the procedure and local policy; do not treat Standard-ANTT and Surgical-ANTT as interchangeable.",
                "Do not use damaged, wet, opened or expired sterile packs.",
                "If the field or a key part is contaminated, stop and replace it; do not attempt to restore sterility by wiping a sterile item.",
                "Do not leave a prepared field unattended or expose it to avoidable traffic and splash.",
                "Use exact surface-disinfectant instructions and contact time; allow the surface to dry as directed."
          ],
          "evidenceSourceIds": [
                "antt-clinical-practice-framework-2024",
                "who-standard-precautions-2022",
                "nhs-england-nipcm-chapter-1"
          ],
          "videoCandidateIds": [
                "antt-asap-reviewed-practical-video-b007"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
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


  {
    id: 'B-008',
    title: 'Measurement of adult body temperature',
    workingDraft: {
          "purpose": "Obtain and document an adult body-temperature measurement using a route and device appropriate to the patient's condition, the clinical question and the manufacturer's instructions.",
          "indications": [
                "When temperature measurement is prescribed or required by the observation plan.",
                "When the patient reports fever, chills, feeling unusually hot or cold, or has a clinical change that warrants measurement.",
                "When monitoring response to treatment or assessing a possible infection, using the same route/device where appropriate for trending."
          ],
          "equipment": [
                "Approved clinical thermometer suitable for the intended measurement route.",
                "Compatible single-use probe covers or sensor consumables specified by the manufacturer.",
                "PPE and hand hygiene supplies as indicated.",
                "Observation chart or electronic record."
          ],
          "steps": [
                "Verify patient identity and explain the measurement. Select the route and device appropriate to the patient, age, consciousness, clinical condition, contraindications and local policy.",
                "Check the thermometer model, calibration/maintenance status, battery, probe and compatible single-use cover according to the manufacturer instructions.",
                "Perform hand hygiene and apply PPE if required. Inspect the intended measurement site for contraindications, injury, recent surgery, device interference or other factors that could affect accuracy.",
                "Apply the probe cover or sensor as directed by the device instructions. Use the selected route correctly; do not substitute an oral, tympanic, temporal, axillary or other method without checking route-specific technique.",
                "Keep the probe in the required position until the device indicates completion. Avoid movement or poor contact that could produce an unreliable result.",
                "Remove the device carefully and discard the single-use cover into the appropriate waste stream. Clean the thermometer according to the manufacturer's instructions and local policy.",
                "Record the value, route, device/context and time. Use the same route and device for trends when clinically appropriate and document any change in method.",
                "Compare the result with the patient's condition and the local observation/escalation pathway. Repeat an unexpected or implausible reading using the approved method and escalate clinical concerns."
          ],
          "safetyPrecautions": [
                "Route selection and technique affect the result; always document the route and use the device as intended.",
                "Do not use a route that is contraindicated by recent surgery, injury, altered consciousness or the patient's condition.",
                "Do not reuse single-use probe covers or use a contaminated probe.",
                "Clean and disinfect reusable thermometers between patients using the exact IFU and local policy.",
                "Consider factors that affect measurement reliability, including recent intake, environmental exposure and device limitations, where relevant to the route.",
                "Do not rely on a single temperature value when the patient is clinically deteriorating; assess and escalate the whole clinical picture."
          ],
          "evidenceSourceIds": [
                "openstax-vital-signs-2023",
                "ncbi-temperature-documentation-ch7"
          ],
          "videoCandidateIds": [
                "leveluprn-temperature-measurement-b008"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Select an approved measurement route and device for the patient/context.', 'Use the exact thermometer and consumable IFU.', 'Document route, device/context and result.', 'Recognize factors affecting measurement reliability and escalate.'],
    evidenceClaims: [
      { id: 'B008-C01', claim: 'Temperature route and technique must match patient context, device design and local policy.', sourceIds: ['openstax-vital-signs-2023', 'ncbi-temperature-documentation-ch7'], status: 'evidence_mapped_local_review_required' },
      { id: 'B008-C02', claim: 'Oral, axillary, tympanic, temporal and rectal measurements are not interchangeable and should not be converted using a universal offset.', sourceIds: ['openstax-vital-signs-2023', 'ncbi-temperature-documentation-ch7'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B008-CONFLICT-01', topic: 'Approved route, device and route-specific interpretation', sources: ['openstax-vital-signs-2023', 'ncbi-temperature-documentation-ch7'], resolution: 'Select the exact local device/route policy; do not publish fixed route-conversion values or universal route preferences.', blocksPublication: true }],
    proposedSections: ['Measurement purpose and route selection', 'Device and probe-cover checks', 'Route-specific demonstration', 'Result recording', 'Measurement limitations and escalation'],
    videoCandidateIds: ['leveluprn-temperature-measurement-b008', 'registerednurserern-vital-signs-b008'],
    releaseRequirements: ['Local temperature route/device policy verified', 'Exact thermometer IFU reviewed', 'Adult nursing reviewer recorded', 'Practical video matched to device and rights cleared', 'Competency checklist approved', 'Governed facility profile active']
  },
  {
    id: 'B-009',
    title: 'Manual radial pulse assessment',
    workingDraft: {
          "purpose": "Assess an adult radial pulse for rate, rhythm and character as appropriate to the clinical question, and recognize when a peripheral pulse is insufficient or unreliable.",
          "indications": [
                "As part of routine observations or a prescribed cardiovascular assessment.",
                "When the patient reports palpitations, dizziness, weakness, chest discomfort or another symptom requiring pulse assessment.",
                "Before and after an intervention when pulse monitoring is included in the care plan."
          ],
          "equipment": [
                "Clock or timer with a seconds display.",
                "Observation chart or electronic record.",
                "Stethoscope or alternative assessment equipment if a central/apical pulse is required by the clinical situation and within scope.",
                "Hand hygiene supplies."
          ],
          "steps": [
                "Verify patient identity, explain the assessment and position the arm comfortably with the wrist supported and relaxed.",
                "Perform hand hygiene and locate the radial artery on the thumb side of the wrist using the pads of the index and middle fingers. Do not use your thumb because it has its own palpable pulse.",
                "Apply gentle pressure until the pulse is clearly felt. If the pulse is difficult to locate, adjust finger position and pressure rather than compressing the artery firmly.",
                "Assess rate using the timing method required by the local observation policy. If the rhythm is irregular or the pulse is weak, follow the policy for a longer assessment and obtain an apical/central assessment if indicated and authorized.",
                "Assess rhythm for regularity and pulse character/volume or strength using the local documentation terminology.",
                "Compare the pulse with the patient's symptoms, skin perfusion, blood pressure and overall condition. A palpable radial pulse does not by itself establish adequate perfusion.",
                "If the pulse is absent, unexpectedly weak, irregular or associated with deterioration, obtain immediate assistance and follow the clinical escalation pathway.",
                "Document rate, rhythm, character/volume where required, assessment site, symptoms and any escalation."
          ],
          "safetyPrecautions": [
                "Do not use the thumb to palpate the radial pulse.",
                "Avoid excessive pressure that can obliterate a weak pulse.",
                "An irregular rhythm or an unexpectedly weak/absent radial pulse requires further assessment; do not rely on the radial pulse alone in an unstable patient.",
                "If cardiac arrest is suspected, follow the current resuscitation protocol rather than spending time on routine pulse counting.",
                "Document the assessment method and escalate symptoms or abnormal findings according to local policy."
          ],
          "evidenceSourceIds": [
                "openstax-vital-signs-2023",
                "torontomu-radial-pulse-oer-video"
          ],
          "videoCandidateIds": [
                "registerednurserern-radial-pulse-b009",
                "torontomu-radial-pulse-b009"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Assess radial pulse rate, rhythm and volume/strength within role.', 'Recognize when a radial pulse is inadequate for the clinical question.', 'Document findings using local terminology and escalate concerns.'],
    evidenceClaims: [
      { id: 'B009-C01', claim: 'Pulse assessment includes more than rate; rhythm and pulse character/volume are also documented where required.', sourceIds: ['openstax-vital-signs-2023', 'torontomu-radial-pulse-oer-video'], status: 'evidence_mapped_local_review_required' },
      { id: 'B009-C02', claim: 'Pulse grading and counting approaches vary across references and local charts.', sourceIds: ['openstax-vital-signs-2023', 'torontomu-radial-pulse-oer-video'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B009-CONFLICT-01', topic: 'Pulse strength grading and count method', sources: ['openstax-vital-signs-2023', 'torontomu-radial-pulse-oer-video'], resolution: 'Use the facility-approved terminology and counting policy; do not publish a universal grading scale or normal range.', blocksPublication: true }],
    proposedSections: ['Patient/context factors', 'Radial pulse palpation demonstration', 'Rate/rhythm/volume documentation', 'When to escalate or use another assessment', 'Common errors and competency checklist'],
    videoCandidateIds: ['registerednurserern-radial-pulse-b009', 'torontomu-radial-pulse-b009', 'registerednurserern-vital-signs-b009'],
    releaseRequirements: ['Current local observation chart and pulse terminology verified', 'Qualified adult nursing review recorded', 'Practical video checked against local technique', 'Competency checklist approved', 'Governed facility profile active']
  },
  {
    id: 'B-010',
    title: 'Adult respiratory rate measurement',
    workingDraft: {
          "purpose": "Measure an adult respiratory rate and observe respiratory pattern, depth and effort so that early respiratory deterioration is recognized rather than relying on rate alone.",
          "indications": [
                "As part of routine vital-sign observations or an early-warning observation set.",
                "When the patient reports breathlessness, chest discomfort, dizziness or a change in respiratory symptoms.",
                "When monitoring a patient with respiratory illness or after an intervention that may affect breathing."
          ],
          "equipment": [
                "Clock or timer with a seconds display.",
                "Observation chart or electronic record.",
                "Pulse oximeter or other monitoring only when indicated by the observation plan.",
                "Hand hygiene supplies."
          ],
          "steps": [
                "Verify patient identity and explain the observation in a way that does not cause the patient to deliberately alter breathing. Position the patient comfortably.",
                "Perform hand hygiene. Observe chest or abdominal movement discreetly while the patient is at rest, if clinically appropriate.",
                "Count each complete respiratory cycle using the timing method required by the local observation policy. If breathing is irregular, shallow or interrupted, follow the policy for a longer count.",
                "Observe rhythm, depth, pattern and work of breathing, including accessory muscle use, nasal flaring, posture, ability to speak and signs of fatigue.",
                "Note audible wheeze, stridor, noisy breathing, cough, pauses or other abnormal sounds where present. Do not delay urgent assessment to complete a routine count if distress is evident.",
                "Correlate the rate and pattern with oxygenation, pulse, consciousness, skin colour, symptoms and the patient's baseline. Oxygen saturation alone does not assess ventilation or work of breathing.",
                "If there is acute respiratory distress, exhaustion, cyanosis, altered consciousness or rapidly worsening observations, call for urgent help and follow the emergency pathway.",
                "Document rate, rhythm/pattern, depth/effort, position, symptoms and any escalation according to local policy."
          ],
          "safetyPrecautions": [
                "Do not rely on respiratory rate alone; assess pattern, depth, effort and the patient's overall condition.",
                "Avoid telling the patient that you are counting respirations if this would alter their breathing, unless explanation is needed for consent or cooperation.",
                "Do not delay escalation for a routine measurement when respiratory distress or deterioration is obvious.",
                "Use the timing method and escalation thresholds in the current local observation policy; do not transfer universal thresholds between systems.",
                "Pulse oximetry does not replace direct assessment of respiratory effort, ventilation or mental status."
          ],
          "evidenceSourceIds": [
                "ncbi-respiratory-assessment-ch10",
                "jocn-respiratory-rate-integrative-review-2022",
                "openstax-vital-signs-2023",
                "nice-adult-acute-observations-cg50"
          ],
          "videoCandidateIds": [
                "nurseminder-respiratory-rate-b010",
                "uab-vital-signs-b010"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Assess respiratory rate, rhythm, depth/pattern and work of breathing.', 'Recognize signs of increased work of breathing.', 'Document findings and escalate according to local observation policy.', 'Distinguish measurement from early-warning score calculation.'],
    evidenceClaims: [
      { id: 'B010-C01', claim: 'Respiratory assessment includes rate, rhythm, depth/pattern and effort rather than rate alone.', sourceIds: ['ncbi-respiratory-assessment-ch10', 'jocn-respiratory-rate-integrative-review-2022', 'openstax-vital-signs-2023'], status: 'evidence_mapped_local_review_required' },
      { id: 'B010-C02', claim: 'Early-warning scoring systems are jurisdiction-specific and must not be blended.', sourceIds: ['rcp-news2-2017', 'nice-adult-acute-observations-cg50'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B010-CONFLICT-01', topic: 'Counting method and escalation score', sources: ['jocn-respiratory-rate-integrative-review-2022', 'rcp-news2-2017', 'nice-adult-acute-observations-cg50'], resolution: 'Use the local respiratory observation policy and locally adopted early-warning system. NEWS2 is UK-specific; do not export it as a global score.', blocksPublication: true }],
    proposedSections: ['Respiratory assessment components', 'Rate measurement demonstration', 'Work-of-breathing observations', 'Documentation and local escalation', 'Measurement pitfalls and competency checklist'],
    videoCandidateIds: ['nurseminder-respiratory-rate-b010', 'uab-vital-signs-b010', 'registerednurserern-respiratory-rate-b010'],
    releaseRequirements: ['Current jurisdiction/facility observation policy verified', 'Local early-warning system identified', 'Qualified adult nursing/respiratory review recorded', 'Practical video fully reviewed', 'Competency checklist approved', 'Governed facility profile active']
  },
  {
    id: 'B-011',
    title: 'Manual adult blood pressure measurement',
    workingDraft: {
          "purpose": "Obtain a reliable adult blood pressure using an appropriate manual cuff and auscultatory technique, and document the result with the measurement context.",
          "indications": [
                "As part of routine observations or a prescribed cardiovascular assessment.",
                "When the patient reports symptoms or has a clinical change that warrants blood pressure measurement.",
                "When confirming an unexpected automated reading or monitoring response to an intervention, as directed by local policy."
          ],
          "equipment": [
                "Validated and maintained manual sphygmomanometer with an appropriate cuff size.",
                "Stethoscope with functioning earpieces and diaphragm/bell.",
                "Chair or bed that allows supported positioning and arm placement.",
                "Observation chart or electronic record."
          ],
          "steps": [
                "Verify patient identity, explain the measurement and ask about factors that may affect the selected arm or reading, including vascular access, injury, surgery or discomfort.",
                "Allow the patient to rest and position them according to local measurement policy. Support the back and arm, keep the arm at the required reference level and avoid talking during measurement.",
                "Select a cuff with a bladder size appropriate to the arm circumference and the device instructions. Do not use a cuff that is too small or too large.",
                "Expose the upper arm without constricting clothing. Wrap the cuff snugly with its artery marker positioned as indicated by the manufacturer.",
                "Palpate the brachial artery and estimate the systolic level using the locally taught method when required, especially if an auscultatory gap is possible.",
                "Position the stethoscope over the brachial artery without placing it beneath the cuff. Inflate and deflate the cuff using the manual technique taught by the facility and device instructions.",
                "Identify the systolic and diastolic points from the Korotkoff sounds according to the approved technique. If sounds are unclear or the result is implausible, reassess positioning, cuff size and technique before repeating.",
                "Remove the cuff and ensure the patient is comfortable. Compare the result with symptoms, previous readings and the wider clinical picture.",
                "Document the values, arm/site, patient position, cuff/device context and any relevant difficulty. Escalate abnormal or symptomatic findings according to the local observation pathway."
          ],
          "safetyPrecautions": [
                "Use the correct cuff size and a validated device; incorrect cuff selection can produce misleading readings.",
                "Avoid measuring on a limb where local policy or patient-specific factors prohibit it, such as an active vascular access site or relevant surgical/vascular restriction.",
                "Do not place the cuff over clothing or allow clothing to constrict the arm.",
                "Positioning, rest, talking, movement and pain can affect the reading; document relevant context.",
                "Do not delay urgent assessment when the patient is symptomatic or deteriorating.",
                "Use local escalation thresholds and clinical context; no universal treatment threshold is supplied."
          ],
          "evidenceSourceIds": [
                "nice-adult-acute-observations-cg50",
                "openstax-vital-signs-2023",
                "bihs-auscultatory-bp-measurement-tutorials"
          ],
          "videoCandidateIds": [
                "bihs-manual-bp-tutorials-b011",
                "nottingham-manual-bp-video-b011"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Select the approved cuff and device for the patient.', 'Prepare and position the patient/limb under local measurement policy.', 'Demonstrate manual auscultatory measurement with the exact equipment.', 'Recognize sources of error and document context.'],
    evidenceClaims: [
      { id: 'B011-C01', claim: 'Manual BP accuracy depends on patient preparation, cuff/device selection, positioning and technique.', sourceIds: ['nice-adult-acute-observations-cg50', 'openstax-vital-signs-2023', 'bihs-auscultatory-bp-measurement-tutorials'], status: 'evidence_mapped_local_review_required' },
      { id: 'B011-C02', claim: 'Manual and automated readings are not interchangeable in every clinical context.', sourceIds: ['nice-adult-acute-observations-cg50', 'bihs-auscultatory-bp-measurement-tutorials'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B011-CONFLICT-01', topic: 'Measurement standard, cuff selection and recording context', sources: ['nice-adult-acute-observations-cg50', 'bihs-auscultatory-bp-measurement-tutorials'], resolution: 'Use the current jurisdiction/facility BP measurement standard and exact validated cuff/device IFU. Do not publish universal BP targets or cuff rules.', blocksPublication: true }],
    proposedSections: ['Measurement method selection', 'Patient preparation and positioning', 'Cuff/device selection', 'Manual auscultatory demonstration', 'Documentation and common errors'],
    videoCandidateIds: ['bihs-manual-bp-tutorials-b011', 'nottingham-manual-bp-video-b011', 'registerednurserern-manual-bp-b011'],
    releaseRequirements: ['Current local BP measurement policy verified', 'Exact sphygmomanometer/cuff IFU reviewed', 'Qualified clinical measurement reviewer recorded', 'Practical video fully reviewed', 'Competency checklist approved', 'Governed facility profile active']
  },
  {
    id: 'B-012',
    title: 'Non-invasive oxygen saturation measurement',
    workingDraft: {
          "purpose": "Measure and interpret adult peripheral oxygen saturation using a pulse oximeter while checking signal reliability and correlating the result with the patient's clinical condition.",
          "indications": [
                "When oxygenation monitoring is prescribed or included in the observation plan.",
                "When a patient reports breathlessness or develops respiratory/circulatory symptoms.",
                "When monitoring response to oxygen therapy or another intervention, using the prescribed target and local pathway."
          ],
          "equipment": [
                "Approved pulse oximeter and compatible sensor appropriate to the patient and measurement site.",
                "Compatible probe cover or disposable sensor if required by the device.",
                "Hand hygiene supplies and observation chart.",
                "Additional monitoring or clinical assessment equipment as indicated by the patient's condition."
          ],
          "steps": [
                "Verify patient identity, explain the measurement and check the prescribed oxygen target or monitoring plan where applicable.",
                "Select a sensor and site suitable for the patient and exact device. Check for injury, poor perfusion, movement, nail products or other factors that may interfere with the reading.",
                "Apply the sensor as directed by the manufacturer, ensuring correct alignment and fit without excessive pressure.",
                "Allow the device to obtain a stable signal. Check the pulse indicator/waveform and compare the displayed pulse rate with the patient's observed pulse when appropriate.",
                "If the signal is poor or the result is inconsistent with the patient, reposition the sensor, address movement or cold/perfusion issues and try an alternative approved site/device if appropriate.",
                "Assess the patient's respiratory effort, work of breathing, colour, consciousness and symptoms. Do not rely on SpO2 alone to assess ventilation or clinical stability.",
                "Record the saturation, oxygen delivery device/flow or prescribed setting, measurement site and any signal limitations according to local policy.",
                "Escalate a result outside the patient's prescribed target, an unexpected trend, poor signal with clinical concern or any respiratory deterioration using the local pathway."
          ],
          "safetyPrecautions": [
                "Pulse oximetry is an estimate and can be affected by poor perfusion, movement, sensor fit, nail products, skin temperature, ambient light and device limitations.",
                "Some dyshemoglobins and other clinical factors can make readings misleading; correlate with clinical assessment and obtain further testing when indicated by the responsible clinician.",
                "Do not change oxygen delivery or prescribed targets independently unless authorized by the patient's plan and local policy.",
                "A normal SpO2 does not exclude hypoventilation, respiratory fatigue or clinical deterioration.",
                "Use the correct sensor for the device and patient; avoid pressure injury from prolonged or tight placement.",
                "Follow the prescribed target range and escalation policy; do not apply one universal target to every patient."
          ],
          "evidenceSourceIds": [
                "fda-pulse-oximeter-basics",
                "fda-pulse-oximeter-draft-guidance-2025",
                "rch-oxygen-delivery",
                "bts-adult-oxygen-guideline"
          ],
          "videoCandidateIds": [
                "who-pulse-oximeter-setup-b012"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Select and check an approved pulse oximeter/sensor.', 'Assess signal reliability and measurement context.', 'Recognize device and patient factors that affect accuracy.', 'Interpret SpO2 alongside clinical assessment and prescribed oxygen plan.', 'Escalate unexpected or unreliable readings.'],
    evidenceClaims: [
      { id: 'B012-C01', claim: 'Pulse oximeter accuracy can be affected by device, perfusion, movement, skin pigmentation and other patient/context factors.', sourceIds: ['fda-pulse-oximeter-basics', 'fda-pulse-oximeter-draft-guidance-2025'], status: 'evidence_mapped_local_review_required' },
      { id: 'B012-C02', claim: 'Pulse oximetry must be interpreted with clinical assessment and device limitations; it cannot independently exclude all causes of hypoxaemia or abnormal haemoglobin.', sourceIds: ['fda-pulse-oximeter-basics', 'rch-oxygen-delivery', 'bts-adult-oxygen-guideline'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B012-CONFLICT-01', topic: 'Device accuracy, sensor choice and target interpretation', sources: ['fda-pulse-oximeter-basics', 'fda-pulse-oximeter-draft-guidance-2025', 'bts-adult-oxygen-guideline'], resolution: 'Use exact device/sensor IFU and the prescribed patient-specific oxygen target under local policy; no global SpO2 target is published.', blocksPublication: true }],
    proposedSections: ['Device/sensor selection', 'Signal acquisition and quality', 'Accuracy limitations', 'Clinical interpretation boundary', 'Documentation and escalation'],
    videoCandidateIds: ['who-pulse-oximeter-setup-b012', 'registerednurserern-vital-signs-b012'],
    releaseRequirements: ['Current local oxygen/observation policy verified', 'Exact oximeter/sensor IFU reviewed', 'Accuracy limitation review completed', 'Practical video matched to device', 'Qualified adult nursing/respiratory reviewer recorded', 'Governed facility profile active']
  },
  {
    id: 'B-013',
    title: 'Adult pain assessment using an approved scale',
    workingDraft: {
          "purpose": "Assess and document an adult patient's pain using self-report whenever possible, an appropriate validated scale and a structured description of impact and response to treatment.",
          "indications": [
                "When a patient reports pain or discomfort.",
                "As part of routine assessment and reassessment after an intervention or analgesic administration.",
                "When a clinical condition, procedure or change in function may be associated with pain."
          ],
          "equipment": [
                "Validated pain assessment scale appropriate to the patient's language, communication and cognitive status.",
                "Interpreter or communication aids where needed.",
                "Observation chart/electronic record and current pain-management plan.",
                "Privacy and a comfortable environment for discussion."
          ],
          "steps": [
                "Introduce the assessment, verify patient identity and ask the patient whether they are experiencing pain. Use self-report whenever the patient can communicate reliably.",
                "Select a validated scale appropriate to the patient's language, age, cognition and communication needs. Explain how to use the scale and check understanding.",
                "Ask the patient to describe the pain in their own words, including site, onset, character, radiation, associated symptoms and what makes it better or worse.",
                "Assess severity using the selected scale and ask how the pain affects movement, breathing, sleep, mood or other relevant function.",
                "Review relevant history, allergies, previous analgesia, current orders and patient preferences within the scope of the nursing assessment.",
                "If self-report is not possible, use an approved behavioural/observational tool appropriate to the clinical context and document why it was selected. Do not treat a proxy score as equivalent to self-report.",
                "Communicate the findings and any red flags or severe/uncontrolled pain to the responsible clinician using the local escalation pathway.",
                "After an intervention, reassess pain and function at the time required by the treatment plan and local policy. Document the scale, result, intervention, response and adverse effects."
          ],
          "safetyPrecautions": [
                "Self-report is the preferred source when the patient can communicate; do not dismiss pain because behaviour or vital signs appear normal.",
                "Use a validated tool suitable for the patient and document the tool used; do not compare scores from different scales as if they were identical.",
                "New severe pain, chest pain, acute abdominal pain, pain with neurological change or other red flags require prompt clinical assessment.",
                "Do not administer or alter analgesia outside the current prescription and medication authorization.",
                "Consider language, culture, cognition, communication disability and prior experiences when interpreting pain reports.",
                "Reassess after interventions and escalate inadequate relief or adverse effects."
          ],
          "evidenceSourceIds": [
                "nmc-adult-pain-assessment-marking-criteria",
                "iasp-pain-assessment-measurements",
                "eusem-acute-pain-guideline-2025"
          ],
          "videoCandidateIds": [
                "thatnursingprof-pain-assessment-b013"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Elicit and document self-reported pain when possible.', 'Select a validated scale for language, cognition, communication and care setting.', 'Use an approved observational tool when self-report is not possible.', 'Reassess and communicate changes under the local care plan.', 'Distinguish assessment from prescribing or administering analgesia.'],
    evidenceClaims: [
      { id: 'B013-C01', claim: 'Pain assessment requires patient-centred communication, an appropriate assessment tool, reassessment and documentation.', sourceIds: ['nmc-adult-pain-assessment-marking-criteria'], status: 'evidence_mapped_local_review_required' },
      { id: 'B013-C02', claim: 'Self-report and behavioral pain tools are not interchangeable; tool selection must match communication ability and clinical setting.', sourceIds: ['nmc-adult-pain-assessment-marking-criteria', 'iasp-pain-assessment-measurements', 'eusem-acute-pain-guideline-2025'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B013-CONFLICT-01', topic: 'Pain scale selection and observational tool validation', sources: ['nmc-adult-pain-assessment-marking-criteria', 'iasp-pain-assessment-measurements', 'eusem-acute-pain-guideline-2025'], resolution: 'Select validated language- and population-appropriate tools per facility policy; no single pain scale is mandatory globally.', blocksPublication: true }],
    proposedSections: ['Patient-centred pain interview', 'Self-report tool selection', 'Behavioral assessment when self-report unavailable', 'Reassessment and documentation', 'Communication and escalation'],
    videoCandidateIds: ['thatnursingprof-pain-assessment-b013'],
    releaseRequirements: ['Current facility pain assessment policy and approved scales verified', 'Language/accessibility variants mapped', 'Pain specialist/adult nursing reviewer recorded', 'Practical video reviewed for scope and cultural/language access', 'Competency checklist approved', 'Governed facility profile active']
  },
  {
    id: 'B-014',
    title: 'Adult level-of-consciousness assessment using an approved tool',
    workingDraft: {
          "purpose": "Assess and document an adult's level of consciousness using the Glasgow Coma Scale (GCS) or another tool specified by the clinical plan, recording component findings and changes over time.",
          "indications": [
                "When altered consciousness, head injury, neurological change or reduced responsiveness is suspected.",
                "As part of a prescribed neurological observation plan.",
                "When monitoring response to treatment or identifying deterioration in an adult patient."
          ],
          "equipment": [
                "Current neurological observation plan and approved GCS chart/reference.",
                "Adequate lighting and access to the patient.",
                "Communication aids, interpreter or hearing/vision aids where relevant.",
                "Observation chart/electronic record and escalation pathway."
          ],
          "steps": [
                "Verify patient identity where possible, explain the assessment and review baseline neurological status, communication ability, language, sensory impairment, sedation and other factors that may affect the response.",
                "Observe spontaneous eye opening and response to voice before applying a stimulus. Use the least intrusive appropriate stimulus first.",
                "Assess the eye response using the approved GCS method and record the component result, including if it cannot be assessed and why.",
                "Assess verbal response using the approved method, taking account of language, hearing, speech impairment, intubation, tracheostomy or other barriers. Record 'not testable' or the locally approved notation when appropriate rather than inventing a score.",
                "Assess motor response using the standardized GCS method and appropriate command or stimulus. Use the least harmful stimulus and follow the official assessment method.",
                "Record eye, verbal and motor components separately, the total score where appropriate, the stimulus used and any factors that limit interpretation.",
                "Compare findings with the patient's baseline and previous observations. A change in any component may be clinically important even if the total score changes little.",
                "Escalate a new reduction in consciousness, new focal deficit, seizure, unequal pupils or other neurological deterioration immediately according to the emergency pathway.",
                "Document time, component findings, total if used, limitations, trend, associated observations and escalation."
          ],
          "safetyPrecautions": [
                "Use the official standardized GCS method and record components separately; do not rely on the total score alone.",
                "Do not apply painful stimuli that are not part of the approved assessment method or continue stimulation unnecessarily.",
                "Sedation, paralysis, intoxication, language barriers, hearing loss, facial injury, intubation and pre-existing disability can affect testability; document these factors.",
                "Do not interpret an untestable component as a normal response or assign an assumed value.",
                "Any acute deterioration requires prompt escalation; do not wait for a repeat score if the patient is unstable.",
                "Use the tool and escalation pathway specified by the current local neurological observation policy."
          ],
          "evidenceSourceIds": [
                "glasgow-coma-scale-official-assessment-video",
                "nice-adult-acute-observations-cg50"
          ],
          "videoCandidateIds": [
                "glasgow-coma-scale-assessment-b014"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Select the consciousness tool required by local policy.', 'Demonstrate the structured assessment for the selected tool.', 'Document component findings and trends accurately.', 'Recognize deterioration and activate local escalation.', 'Distinguish assessment from diagnosis/management of the cause.'],
    evidenceClaims: [
      { id: 'B014-C01', claim: 'The Glasgow Coma Scale uses a structured assessment and component-level documentation to communicate neurological status and trends.', sourceIds: ['glasgow-coma-scale-official-assessment-video'], status: 'evidence_mapped_local_review_required' },
      { id: 'B014-C02', claim: 'GCS, AVPU/ACVPU and other neurological observation tools are not interchangeable; use the locally adopted tool and chart.', sourceIds: ['glasgow-coma-scale-official-assessment-video', 'nice-adult-acute-observations-cg50'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B014-CONFLICT-01', topic: 'Approved consciousness tool and escalation pathway', sources: ['glasgow-coma-scale-official-assessment-video', 'nice-adult-acute-observations-cg50'], resolution: 'Select the tool and chart adopted by the jurisdiction/facility. Do not blend GCS components with AVPU/ACVPU.', blocksPublication: true }],
    proposedSections: ['Tool selection and scope', 'Structured assessment demonstration', 'Component-level documentation', 'Trend recognition and escalation', 'Common errors and competency checklist'],
    videoCandidateIds: ['glasgow-coma-scale-assessment-b014'],
    releaseRequirements: ['Current local neurological observation policy verified', 'Approved tool/chart selected', 'Adult nursing/neurology reviewer recorded', 'Practical video matched to tool', 'Competency checklist approved', 'Governed facility profile active']
  },


  {
    id: 'B-015',
    title: 'Peripheral IV cannula flushing and patency assessment',
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Confirm the continuing indication and authorized plan for peripheral IV access.","Assess the site, limb and device before accessing the cannula.","Use the approved aseptic access and flushing method for the exact device.","Recognize resistance, infiltration, extravasation, phlebitis, infection and dislodgement."],
    workingDraft: {
          "purpose": "Maintain an established adult peripheral IV cannula safely when flushing or patency assessment is indicated by the care plan, while detecting complications early and avoiding forceful manipulation.",
          "indications": [
                "An adult has an established peripheral IV cannula with a documented ongoing indication for access.",
                "A prescribed infusion or medication requires access assessment before administration, or local policy requires a device-specific maintenance check.",
                "A trained and authorized practitioner is responsible for routine access and flushing of the exact peripheral device."
          ],
          "equipment": [
                "Current IV access plan, medication/infusion order and exact catheter/connector manufacturer instructions.",
                "Hand hygiene supplies and task-appropriate PPE.",
                "Approved antiseptic hub/disinfection product and sterile compatible access device.",
                "Prescribed or policy-approved compatible flush solution and syringe appropriate to the device.",
                "Clean tray/work surface and waste receptacle.",
                "Observation chart and escalation pathway."
          ],
          "steps": [
                "Verify patient identity, continuing indication for IV access, device type/site, current orders and authorization to access or flush the cannula.",
                "Explain the procedure and assess the patient for pain, tenderness, swelling, redness, leakage, coolness, blanching, palpable cord or other signs of complication before touching the device.",
                "Inspect the dressing, securement, extension set, connector and visible insertion site. Do not use a cannula with suspected infiltration, extravasation, phlebitis, infection, dislodgement or damage.",
                "Perform hand hygiene and apply PPE. Prepare the approved flush product and compatible syringe according to the device instructions and local policy; check solution identity, integrity and expiry.",
                "Disinfect the needleless connector using the approved product and technique, then allow it to dry fully for the contact/drying period specified by local policy and the product instructions.",
                "Access the connector using aseptic non-touch technique. Maintain a closed system and avoid touching cleaned connection surfaces.",
                "If flushing is authorized, use the solution, syringe and method specified for the exact device and current policy. Apply only gentle pressure and observe the site and patient throughout.",
                "Stop immediately if resistance, pain, swelling, leakage, blanching or other abnormal response occurs. Never force a flush or attempt to overcome an obstruction; disconnect safely if indicated and escalate.",
                "After a successful authorized flush, secure the connector/cap and extension system according to the exact device instructions. Reassess the site and patient and confirm the line remains secured.",
                "Document site findings, patency assessment, solution and device details required by policy, patient response, intervention and any escalation. Reassess ongoing need for the cannula."
          ],
          "safetyPrecautions": [
                "Do not flush a cannula with suspected infiltration, extravasation, phlebitis, infection, dislodgement or mechanical damage.",
                "Never force fluid against resistance; this may cause catheter damage, infiltration or tissue injury.",
                "Flush solution, volume, syringe size, frequency and technique are device- and policy-specific. Do not copy a numeric value from a video or another institution.",
                "Maintain aseptic non-touch technique and allow the connector disinfectant to dry as directed.",
                "Do not access a line when the medication/infusion order, compatibility or practitioner authorization is unclear.",
                "Escalate pain, swelling, leakage, resistance, erythema, discharge or systemic signs of infection promptly."
          ],
          "evidenceSourceIds": [
                "who-peripheral-intravascular-catheter-guideline-2024",
                "acsqhc-pivc-clinical-care-standard-2024",
                "cdc-intravascular-catheter-infection-prevention"
          ],
          "videoCandidateIds": [
                "b015-pivc-flushing-video"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    evidenceClaims: [
          {
                "id": "B015-C01",
                "claim": "Peripheral IV catheter maintenance requires ongoing assessment of the site, device integrity, indication and patient symptoms before access or flushing.",
                "sourceIds": [
                      "who-peripheral-intravascular-catheter-guideline-2024",
                      "acsqhc-pivc-clinical-care-standard-2024",
                      "cdc-intravascular-catheter-infection-prevention"
                ],
                "status": "evidence_mapped_local_review_required"
          },
          {
                "id": "B015-C02",
                "claim": "Flushing solution, volume, syringe, frequency and technique depend on the device, prescribed plan and local policy; resistance must never be overcome by force.",
                "sourceIds": [
                      "who-peripheral-intravascular-catheter-guideline-2024",
                      "acsqhc-pivc-clinical-care-standard-2024"
                ],
                "status": "evidence_mapped_local_review_required"
          }
    ],
    unresolvedConflicts: [
          {
                "id": "B015-CONFLICT-01",
                "topic": "Flush solution, volume, syringe, technique and frequency",
                "sources": [
                      "who-peripheral-intravascular-catheter-guideline-2024",
                      "acsqhc-pivc-clinical-care-standard-2024"
                ],
                "resolution": "Follow the exact catheter/connector IFU, prescribed plan and current facility policy. No universal flush volume, syringe size or interval is published in this guide.",
                "blocksPublication": true
          }
    ],
    proposedSections: ["Indication and authorization","Pre-access site and patient assessment","Aseptic hub access","Device-specific flushing and patency assessment","Stop criteria and escalation"],
    videoCandidateIds: ["b015-pivc-flushing-video"],
    releaseRequirements: ['Use current local vascular-access policy and exact device IFU', 'Confirm role authorization and competency', 'Confirm practical video applicability and accessibility'],
    excludedContent: ['Central venous catheter care', 'Insertion of a new peripheral IV cannula', 'Treatment of established IV complications']
  },
  {
    id: 'B-016',
    title: 'Peripheral IV cannula dressing change and securement care',
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Identify when a peripheral IV dressing requires replacement under local policy.","Prepare the correct dressing and securement materials for the exact device.","Maintain aseptic technique while protecting the insertion site and catheter.","Recognize infection, infiltration, dislodgement and skin injury."],
    workingDraft: {
          "purpose": "Maintain a clean, dry, intact and secure dressing over an established adult peripheral IV cannula while preserving site visibility and reducing infection, dislodgement and skin injury.",
          "indications": [
                "The existing dressing is loose, wet, visibly soiled, damaged or no longer maintaining catheter securement.",
                "A dressing change is required by the current device instructions or facility vascular-access policy.",
                "A clinician has assessed the site and determined that dressing replacement is appropriate and within the practitioner's competency."
          ],
          "equipment": [
                "Current IV access plan and exact catheter/dressing/securement instructions.",
                "Hand hygiene supplies and task-appropriate PPE.",
                "Clean gloves for removal and sterile gloves or approved ANTT supplies for the new dressing, according to local policy.",
                "Approved skin antiseptic and compatible transparent semipermeable or other prescribed dressing.",
                "Compatible stabilization/securement device and label where required.",
                "Waste receptacle and documentation chart."
          ],
          "steps": [
                "Verify patient identity, indication for dressing change, catheter type/site and local policy. Explain the procedure and obtain consent.",
                "Assess the patient and limb for pain, swelling, redness, leakage, discharge, coolness, blanching, tenderness or other signs of complication before changing the dressing.",
                "Perform hand hygiene, prepare a clean work area and gather all equipment. Check dressing and antiseptic compatibility with the device and patient's skin.",
                "Apply clean gloves and gently remove the old dressing while stabilizing the catheter hub. Avoid pulling or dislodging the cannula; remove securement components only when the approved plan requires it.",
                "Inspect the insertion site, catheter position/visible marking, surrounding skin and securement. If infection, infiltration, extravasation, phlebitis, dislodgement or damage is suspected, stop routine dressing replacement and follow the complication pathway.",
                "Remove gloves and perform hand hygiene. Establish the aseptic field and apply sterile gloves or the local approved ANTT method before handling the prepared site and key parts.",
                "Cleanse the site using the approved antiseptic and technique for the exact product and policy. Allow the site to dry completely as directed; do not blot or fan the area.",
                "Apply the compatible dressing without obscuring the insertion site. Secure the catheter using the approved stabilization method without excessive tension or pressure.",
                "Label the dressing with the information required by local policy. Ensure the extension tubing and connector are supported and the limb can move without pulling on the catheter.",
                "Reassess comfort, site visibility and securement. Dispose of waste, remove PPE and perform hand hygiene. Document the reason for change, site findings, dressing/product used, patient tolerance and escalation."
          ],
          "safetyPrecautions": [
                "Do not routinely change an intact, clean and dry dressing earlier than required by the local policy or manufacturer instructions.",
                "Maintain catheter stability during removal and replacement; accidental dislodgement can cause harm and require replacement.",
                "Use aseptic non-touch technique and allow antiseptic to dry completely as directed.",
                "Do not cover a site with suspected infection, infiltration, extravasation or phlebitis and continue using the line; stop and escalate according to policy.",
                "Use products compatible with the catheter, dressing and patient's skin; avoid excessive tension or circumferential constriction.",
                "Do not apply a dressing that prevents site visibility unless the device and local policy specifically require an alternative."
          ],
          "evidenceSourceIds": [
                "who-peripheral-intravascular-catheter-guideline-2024",
                "acsqhc-pivc-clinical-care-standard-2024",
                "cdc-intravascular-catheter-infection-prevention"
          ],
          "videoCandidateIds": [
                "b016-pivc-dressing-change-video"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    evidenceClaims: [
          {
                "id": "B016-C01",
                "claim": "Peripheral IV dressings should remain clean, dry, intact and visible; replacement is indicated by local policy and when the dressing is loose, wet, soiled or compromised.",
                "sourceIds": [
                      "who-peripheral-intravascular-catheter-guideline-2024",
                      "acsqhc-pivc-clinical-care-standard-2024",
                      "cdc-intravascular-catheter-infection-prevention"
                ],
                "status": "evidence_mapped_local_review_required"
          },
          {
                "id": "B016-C02",
                "claim": "Dressing change and securement must use an aseptic technique and products compatible with the catheter and skin; the insertion site should remain observable.",
                "sourceIds": [
                      "who-peripheral-intravascular-catheter-guideline-2024",
                      "acsqhc-pivc-clinical-care-standard-2024"
                ],
                "status": "evidence_mapped_local_review_required"
          }
    ],
    unresolvedConflicts: [
          {
                "id": "B016-CONFLICT-01",
                "topic": "Dressing product, replacement interval, antiseptic and securement method",
                "sources": [
                      "who-peripheral-intravascular-catheter-guideline-2024",
                      "acsqhc-pivc-clinical-care-standard-2024"
                ],
                "resolution": "Use the exact catheter and dressing IFU plus the facility vascular-access policy. No universal dressing replacement interval or antiseptic product is specified.",
                "blocksPublication": true
          }
    ],
    proposedSections: ["Indication for dressing change","Equipment and preparation","Aseptic dressing removal and site inspection","Skin antisepsis and drying","New dressing and securement","Documentation and escalation"],
    videoCandidateIds: ["b016-pivc-dressing-change-video"],
    releaseRequirements: ['Use current local vascular-access policy and exact device IFU', 'Confirm role authorization and competency', 'Confirm practical video applicability and accessibility'],
    excludedContent: ['Central venous catheter care', 'Insertion of a new peripheral IV cannula', 'Treatment of established IV complications']
  },
  {
    id: 'B-017',
    title: 'Capillary blood glucose measurement',
    workingDraft: {
          "purpose": "Obtain an adult capillary blood glucose measurement using an approved point-of-care testing system, maintaining patient identification, infection prevention, device quality control and appropriate result escalation.",
          "indications": [
                "When a capillary glucose test is prescribed or included in the patient's monitoring plan.",
                "When symptoms or clinical conditions suggest hypo- or hyperglycaemia and local policy authorizes point-of-care testing.",
                "When monitoring response to treatment according to the current diabetes or acute-care plan."
          ],
          "equipment": [
                "Approved professional point-of-care glucose meter with current quality-control status.",
                "Compatible in-date test strips and manufacturer-approved control solutions where required.",
                "Single-use safety lancet and appropriate sharps container.",
                "Gloves, hand hygiene supplies, gauze and approved skin antiseptic if required by local policy.",
                "Patient identification and point-of-care documentation system."
          ],
          "steps": [
                "Verify patient identity, test request/indication, timing and any patient-specific instructions. Check whether the meter is assigned to the correct clinical area and quality-control status is current.",
                "Check the meter, strip type, expiry, storage conditions, coding/calibration requirements and manufacturer's instructions before testing.",
                "Perform hand hygiene and apply gloves. Select an appropriate fingertip site and inspect for injury, poor perfusion, contamination or other reasons to choose an alternative approved site.",
                "Prepare the meter and strip according to the exact device instructions. Clean the site using the approved method and allow it to dry completely if antiseptic is used.",
                "Use a single-use safety lancet on the side of the fingertip as taught by the local protocol. Avoid excessive squeezing or milking that may dilute or contaminate the sample.",
                "Apply the blood sample to the strip exactly as directed by the meter instructions. Wait for the result and check for error messages or inadequate sample indicators.",
                "Dispose of the lancet immediately into the sharps container. Apply gauze and ensure bleeding has stopped; remove gloves and perform hand hygiene.",
                "Record the result, time, meter identification if required, symptoms and relevant treatment context. Compare the result with the patient's prescribed plan and local escalation pathway.",
                "If the result is unexpected, inconsistent with symptoms or outside the meter's reportable range, follow the local confirmation pathway and notify the responsible clinician promptly. Do not delay treatment of a clinically unstable patient while repeating routine testing."
          ],
          "safetyPrecautions": [
                "Use a professional meter and quality-control process approved for the clinical setting; personal/home meters may not be suitable for hospital point-of-care testing.",
                "Do not share fingerstick devices or reuse lancets. Use single-use safety-engineered lancets and clean the meter between patients as directed.",
                "Poor perfusion, shock, dehydration, haematocrit variation, contamination and device/strip limitations can affect accuracy; confirm results through the approved laboratory pathway when indicated.",
                "Do not squeeze the finger excessively or apply blood to a strip in a way that conflicts with the device instructions.",
                "Follow local thresholds and the patient's treatment plan; do not invent universal treatment doses or thresholds.",
                "Report device errors, quality-control failures and results inconsistent with the patient's condition."
          ],
          "evidenceSourceIds": [
                "aacc-ada-laboratory-analysis-diabetes-2023",
                "ndss-capillary-blood-glucose-health-professionals-2025",
                "canada-point-of-care-testing-quality-assurance",
                "clsi-poct12-professional-blood-glucose-2013",
                "jbds-dtn-inpatient-diabetes-technology-2025",
                "ada-diabetes-care-hospital-standards-2025",
                "clsi-gp42-capillary-blood-specimens",
                "fda-prescription-poc-glucose-guidance-2020"
          ],
          "videoCandidateIds": [
                "leveluprn-capillary-glucose-b017",
                "registerednurserern-capillary-glucose-b017"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Confirm test request and patient identity under POCT policy.', 'Use the exact professional meter, strip, lancet and consumables under IFU.', 'Obtain and document a valid result.', 'Recognize operator authorization, QC and device-error requirements.', 'Escalate results/symptoms without independently diagnosing diabetes.'],
    evidenceClaims: [
      { id: 'B017-C01', claim: 'Professional capillary glucose testing requires a governed POCT program with operator training/competency, quality control, maintenance and audit.', sourceIds: ['aacc-ada-laboratory-analysis-diabetes-2023', 'ndss-capillary-blood-glucose-health-professionals-2025', 'canada-point-of-care-testing-quality-assurance', 'clsi-poct12-professional-blood-glucose-2013', 'jbds-dtn-inpatient-diabetes-technology-2025'], status: 'evidence_mapped_local_review_required' },
      { id: 'B017-C02', claim: 'Point-of-care glucose meters are not a stand-alone method for diagnosing diabetes; diagnostic testing and bedside monitoring are distinct.', sourceIds: ['aacc-ada-laboratory-analysis-diabetes-2023', 'ada-diabetes-care-hospital-standards-2025'], status: 'evidence_mapped_local_review_required' },
      { id: 'B017-C03', claim: 'Capillary blood collection method and device requirements must follow a current capillary collection standard and exact meter/strip IFU.', sourceIds: ['clsi-gp42-capillary-blood-specimens', 'ndss-capillary-blood-glucose-health-professionals-2025', 'fda-prescription-poc-glucose-guidance-2020'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B017-CONFLICT-01', topic: 'Meter model, sampling, QC, operator authorization and result escalation', sources: ['aacc-ada-laboratory-analysis-diabetes-2023', 'ndss-capillary-blood-glucose-health-professionals-2025', 'canada-point-of-care-testing-quality-assurance', 'clsi-poct12-professional-blood-glucose-2013', 'clsi-poct17-glucose-critically-ill-2016', 'fda-prescription-poc-glucose-guidance-2020'], resolution: 'Use facility POCT governance, exact meter/strip IFU, laboratory-approved QC and local escalation; no universal sample volume, lancet setting, QC frequency or glucose target.', blocksPublication: true }],
    proposedSections: ['POCT authorization and patient identification', 'Meter/strip/lancet checks', 'Approved capillary sample method', 'QC and error handling', 'Result documentation and escalation'],
    videoCandidateIds: ['leveluprn-capillary-glucose-b017', 'registerednurserern-capillary-glucose-b017'],
    releaseRequirements: ['Facility POCT policy and operator authorization verified', 'Exact professional meter/strip/lancet IFUs reviewed', 'QC/maintenance and laboratory oversight approved', 'Practical video matched to exact device and rights cleared', 'Laboratory/diabetes reviewer and competency assessor recorded', 'Governed facility profile active']
  },
  {
    id: 'B-018',
    title: 'Peripheral perfusion and capillary refill assessment',
    workingDraft: {
          "purpose": "Assess peripheral perfusion and capillary refill as one part of a broader circulatory assessment, recognizing factors that affect the finding and escalating signs of impaired perfusion.",
          "indications": [
                "When assessing circulation after injury, illness, surgery or a clinical change.",
                "When evaluating a limb with pain, swelling, temperature or colour change, or suspected vascular compromise.",
                "As part of a broader peripheral vascular or neurological observation plan."
          ],
          "equipment": [
                "Adequate lighting and a comfortable environment.",
                "Clock/timer if required by the local assessment method.",
                "Observation chart and hand hygiene supplies."
          ],
          "steps": [
                "Verify patient identity, explain the assessment and compare with the patient's baseline and the unaffected limb where appropriate.",
                "Inspect the hand, fingers or selected site for colour, temperature, swelling, injury, nail products or other factors that may affect assessment.",
                "Choose the site and method specified by local policy. Apply gentle pressure to the nail bed or approved skin site until blanching occurs, then release.",
                "Observe return of colour using the locally taught method. Consider ambient temperature, patient temperature, site selection and lighting when interpreting the finding.",
                "Assess other perfusion indicators, including skin colour/temperature, peripheral pulses, sensation, movement, pain and overall haemodynamic status as clinically indicated.",
                "Compare findings between limbs and with previous observations. Document the site and any limitations rather than recording a single isolated number without context.",
                "Escalate delayed or absent refill, new pallor/cyanosis, coolness, severe pain, sensory/motor change or other evidence of impaired perfusion promptly."
          ],
          "safetyPrecautions": [
                "Capillary refill is affected by temperature, age, site, lighting and technique; it is not a standalone test of circulation.",
                "Do not use a single universal time threshold without reference to the current local assessment policy and clinical context.",
                "Assess pulses, skin temperature, colour, pain, sensation and movement when vascular compromise is suspected.",
                "Do not delay urgent escalation for a limb with acute ischaemic signs or rapidly worsening perfusion.",
                "Document factors that limit reliability, including cold extremities, nail products or injury."
          ],
          "evidenceSourceIds": [
                "openstax-peripheral-edema-assessment",
                "torontomu-capillary-refill-oer-video",
                "openstax-vital-signs-2023"
          ],
          "videoCandidateIds": [
                "registerednurserern-capillary-refill-b018",
                "torontomu-capillary-refill-b018"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Assess peripheral perfusion as part of a broader clinical examination.', 'Perform the locally approved capillary refill assessment.', 'Consider temperature, site and patient/context factors.', 'Document findings and associated limb/patient observations.', 'Escalate poor perfusion or deterioration.'],
    evidenceClaims: [
      { id: 'B018-C01', claim: 'Capillary refill is one component of peripheral perfusion assessment and is influenced by patient temperature and context.', sourceIds: ['openstax-peripheral-edema-assessment', 'torontomu-capillary-refill-oer-video', 'openstax-vital-signs-2023'], status: 'evidence_mapped_local_review_required' },
      { id: 'B018-C02', claim: 'Cold hands and other patient/context factors can affect capillary refill and must be considered during interpretation.', sourceIds: ['openstax-peripheral-edema-assessment', 'torontomu-capillary-refill-oer-video'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B018-CONFLICT-01', topic: 'Assessment site, technique and threshold', sources: ['openstax-peripheral-edema-assessment', 'torontomu-capillary-refill-oer-video'], resolution: 'Select the locally approved adult assessment method and interpret in clinical context; do not publish a universal numeric cut-off.', blocksPublication: true }],
    proposedSections: ['Peripheral perfusion context', 'Capillary refill demonstration', 'Associated limb findings', 'Documentation and escalation', 'Common limitations'],
    videoCandidateIds: ['registerednurserern-capillary-refill-b018', 'torontomu-capillary-refill-b018'],
    releaseRequirements: ['Local adult observation/perfusion policy verified', 'Approved assessment site/terminology selected', 'Adult nursing/critical-care reviewer recorded', 'Practical video reviewed for threshold/context claims', 'Competency checklist approved', 'Governed facility profile active']
  },
  {
    id: 'B-019',
    title: 'Adult peripheral oedema assessment',
    workingDraft: {
          "purpose": "Assess and document adult peripheral oedema by describing its location, distribution, symmetry, character and associated findings, and escalating new or worsening changes.",
          "indications": [
                "When swelling is reported or observed in a limb or dependent area.",
                "As part of cardiovascular, renal, vascular or postoperative monitoring when oedema assessment is included in the plan.",
                "When monitoring response to an intervention or change in fluid status."
          ],
          "equipment": [
                "Adequate lighting and privacy.",
                "Approved local oedema assessment/grading tool if used by the facility.",
                "Measuring tape only if a prescribed or locally approved measurement method is required.",
                "Observation chart and hand hygiene supplies."
          ],
          "steps": [
                "Verify patient identity, explain the assessment and ask about onset, progression, pain, breathlessness, recent injury, mobility and other associated symptoms.",
                "Inspect both limbs or relevant body areas for symmetry, distribution, skin colour, temperature, wounds, tightness or skin changes.",
                "Palpate the affected area gently and assess whether swelling is pitting or non-pitting using the local method. Avoid causing pain or injury.",
                "If a grading scale is used, apply the specific scale adopted by the facility and document which scale was used; do not assume different grading systems are interchangeable.",
                "Assess relevant associated findings such as peripheral pulses, capillary refill, skin temperature, pain, mobility and respiratory symptoms as indicated by the clinical context.",
                "Review trends and compare with previous findings, weight/fluid-balance records or other relevant observations where available and within role.",
                "Escalate sudden unilateral swelling, pain, redness, warmth, acute breathlessness, chest pain, rapid progression or signs of impaired perfusion promptly.",
                "Document location, laterality, distribution, pitting/non-pitting, scale used, associated findings, patient symptoms and escalation."
          ],
          "safetyPrecautions": [
                "Oedema is a clinical finding, not a diagnosis; do not infer a cause from appearance alone.",
                "Use one locally approved grading method consistently and identify the scale in documentation.",
                "Sudden unilateral swelling, pain or warmth may indicate an urgent vascular problem and requires prompt assessment.",
                "Bilateral oedema with breathlessness or other acute symptoms requires urgent clinical review.",
                "Avoid excessive pressure over painful, fragile or injured tissue.",
                "Do not use measurements or grading values as a substitute for full patient assessment."
          ],
          "evidenceSourceIds": [
                "aafp-peripheral-edema-evaluation-2022",
                "openstax-peripheral-edema-assessment"
          ],
          "videoCandidateIds": [
                "medbridge-peripheral-edema-b019",
                "geekymedics-peripheral-edema-b019"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Assess onset, laterality, location, distribution and associated symptoms.', 'Distinguish pitting from non-pitting oedema within local policy.', 'Document skin condition, tenderness and associated observations.', 'Recognize acute change/concerning findings and escalate.', 'Avoid treating a grade as a diagnosis.'],
    evidenceClaims: [
      { id: 'B019-C01', claim: 'Peripheral oedema assessment should include onset, laterality, location and associated clinical features.', sourceIds: ['aafp-peripheral-edema-evaluation-2022', 'openstax-peripheral-edema-assessment'], status: 'evidence_mapped_local_review_required' },
      { id: 'B019-C02', claim: 'Pitting oedema grading scales and measurement approaches vary and are not universally interchangeable.', sourceIds: ['openstax-peripheral-edema-assessment', 'aafp-peripheral-edema-evaluation-2022'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B019-CONFLICT-01', topic: 'Oedema grade, pressure technique and measurement landmarks', sources: ['openstax-peripheral-edema-assessment', 'aafp-peripheral-edema-evaluation-2022'], resolution: 'Adopt one facility documentation framework and measurement method. Do not blend scales or use an oedema grade to diagnose cause.', blocksPublication: true }],
    proposedSections: ['Structured oedema history and inspection', 'Pitting/non-pitting assessment', 'Documentation framework', 'Associated symptoms and escalation', 'Diagnostic boundary and common errors'],
    videoCandidateIds: ['medbridge-peripheral-edema-b019', 'geekymedics-peripheral-edema-b019'],
    releaseRequirements: ['Local adult oedema documentation scale approved', 'Measurement landmarks/pressure method selected', 'Adult medical/nursing reviewer recorded', 'Practical video fully reviewed and rights/access verified', 'Competency checklist approved', 'Governed facility profile active']
  },


  {
    id: 'B-020',
    title: 'Recording oral and enteral fluid intake',
    workingDraft: {
          "purpose": "Measure and accurately record oral and enteral fluid intake as part of the adult fluid-balance record, distinguishing actual intake from estimated or unmeasured amounts.",
          "indications": [
                "When fluid intake/output monitoring is prescribed or required by the patient's care plan.",
                "When monitoring patients with fluid-balance concerns, renal/cardiac conditions, dehydration risk or enteral feeding.",
                "When evaluating response to fluid restriction, hydration or nutrition interventions."
          ],
          "equipment": [
                "Current fluid-balance chart or electronic record and patient-specific monitoring plan.",
                "Graduated drinking vessels or calibrated containers appropriate to the fluid.",
                "Enteral feeding/flush record and compatible measuring equipment where applicable.",
                "Hand hygiene supplies and documentation tools."
          ],
          "steps": [
                "Verify patient identity and check the current fluid-balance plan, prescribed restrictions and which intake categories must be recorded.",
                "Explain the recording process to the patient and caregiver where appropriate. Encourage them to report all oral drinks and enteral fluids that are included in the chart.",
                "Measure each oral fluid using a calibrated container where possible. Record the actual amount consumed, not merely the amount offered or served.",
                "For enteral feeding, record the amount actually delivered according to the pump or feeding record, including prescribed water flushes and other enteral fluids as required by local policy.",
                "Record the time, fluid type and amount promptly after intake. Avoid relying on memory at the end of the shift.",
                "If intake is spilled, vomited, refused or only partly consumed, record the amount actually taken and document the event according to local policy.",
                "Distinguish oral/enteral intake from prescribed parenteral fluids, which are recorded separately in the appropriate chart section.",
                "Add the totals using the chart's required units and check for omissions, duplication or implausible values. Communicate significant changes or concerns to the responsible nurse/clinician.",
                "Document limitations such as unmeasured drinks, missing records or patient/caregiver estimates and hand over unresolved discrepancies."
          ],
          "safetyPrecautions": [
                "Record actual intake rather than the amount offered; clearly identify estimates and unmeasured amounts.",
                "Do not double-count enteral feed, flushes or oral fluids recorded in another section.",
                "Follow the patient-specific fluid restriction and enteral prescription; do not independently alter volumes or rates.",
                "Use calibrated measuring vessels and the chart's required units consistently.",
                "Report poor intake, vomiting, inability to tolerate feeds or significant fluid-balance concerns promptly.",
                "Parenteral intake is recorded separately to avoid omission or double-counting."
          ],
          "evidenceSourceIds": [
                "sigma-ghana-fluid-balance-documentation-2017",
                "openstax-clinical-nursing-skills-fluid-balance",
                "worcestershire-adult-fluid-balance-policy-2024",
                "western-trust-adult-fluid-balance-policy-comparator"
          ],
          "videoCandidateIds": [
                "nursing-uk-fluid-balance-chart-b020",
                "osmosis-intake-output-b020"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Identify oral and enteral intake categories required by the local chart.', 'Measure and record actual intake using approved units.', 'Record timing and actual intake rather than amounts offered.', 'Account for formula and prescribed water/flush volumes under local policy.', 'Recognize incomplete records and escalate.'],
    evidenceClaims: [
      { id: 'B020-C01', claim: 'Oral and enteral fluid intake should be recorded using the local chart categories, units and time intervals.', sourceIds: ['sigma-ghana-fluid-balance-documentation-2017', 'openstax-clinical-nursing-skills-fluid-balance', 'worcestershire-adult-fluid-balance-policy-2024'], status: 'evidence_mapped_local_review_required' },
      { id: 'B020-C02', claim: 'Container volumes, ice-chip accounting, formula/flush treatment and charting frequency vary across local charts and policies.', sourceIds: ['western-trust-adult-fluid-balance-policy-comparator', 'worcestershire-adult-fluid-balance-policy-2024'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B020-CONFLICT-01', topic: 'Intake categories, conversions, flush accounting and charting intervals', sources: ['sigma-ghana-fluid-balance-documentation-2017', 'western-trust-adult-fluid-balance-policy-comparator', 'worcestershire-adult-fluid-balance-policy-2024'], resolution: 'Use the exact current facility chart/EHR and nutrition/fluid policy; do not publish universal conversions or categories.', blocksPublication: true }],
    proposedSections: ['Local chart categories', 'Oral intake measurement', 'Enteral formula and flush accounting', 'Time-stamped documentation', 'Incomplete data and escalation'],
    videoCandidateIds: ['nursing-uk-fluid-balance-chart-b020', 'osmosis-intake-output-b020'],
    releaseRequirements: ['Current facility fluid-balance chart verified', 'Oral/enteral category and conversion policy approved', 'Dietitian/nursing reviewer recorded', 'Practical video matched to local chart and rights cleared', 'Competency checklist approved', 'Governed facility profile active']
  },
  {
    id: 'B-021',
    title: 'Recording prescribed parenteral fluid intake',
    workingDraft: {
          "purpose": "Accurately record prescribed parenteral fluid actually delivered to an adult patient as part of the fluid-balance record, distinguishing prescribed volume from volume infused.",
          "indications": [
                "When IV fluids, blood components or other prescribed parenteral fluids are administered and fluid balance is being monitored.",
                "When reviewing cumulative intake, fluid restriction or response to treatment.",
                "When a pump, bag, syringe or infusion system is changed, paused or discontinued and delivered volume must be reconciled."
          ],
          "equipment": [
                "Current fluid prescription and administration record.",
                "Infusion pump or calibrated administration device used for the prescribed therapy.",
                "Fluid-balance chart/electronic record and approved method for determining actual delivered volume.",
                "Hand hygiene supplies and documentation tools."
          ],
          "steps": [
                "Verify patient identity, current prescription, fluid type, route, prescribed volume and monitoring plan before recording intake.",
                "Identify the infusion device and determine the actual volume delivered using the pump history, calibrated chamber, container markings or approved local method.",
                "Do not record the full bag or syringe volume as intake if some remains unused, was discarded, spilled or was not delivered.",
                "Record the actual volume delivered in the correct parenteral intake category, with time and fluid type as required by the chart.",
                "When an infusion is paused, changed or discontinued, reconcile the volume delivered to that point and avoid double-counting the same fluid during handover.",
                "Record blood components and other prescribed parenteral products in the appropriate dedicated chart as well as the fluid-balance system when local policy requires.",
                "Check the cumulative total and compare it with the prescription, patient condition and other intake/output records. Escalate significant discrepancies or unexpected delivery.",
                "Document interruptions, pump alarms, discarded volume, line changes and communication that affect the recorded intake."
          ],
          "safetyPrecautions": [
                "Record volume actually delivered, not the volume prescribed or originally hung.",
                "Do not alter pump settings or prescribed infusion rates to reconcile a chart; contact the responsible clinician if the prescription or device record is unclear.",
                "Avoid double-counting fluid during shift handover, bag changes or transfer between charts.",
                "Use the approved method for the exact infusion device; container markings may not provide an exact delivered volume.",
                "Escalate discrepancies, unexpected rapid delivery, pump malfunction or signs of fluid overload promptly.",
                "Blood products and medication infusions may require separate documentation in addition to fluid balance."
          ],
          "evidenceSourceIds": [
                "openstax-clinical-nursing-skills-fluid-balance",
                "sigma-ghana-fluid-balance-documentation-2017",
                "western-trust-adult-fluid-balance-policy-comparator",
                "worcestershire-adult-fluid-balance-policy-2024"
          ],
          "videoCandidateIds": [
                "englishmeded-parenteral-intake-b021"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Identify prescribed parenteral fluids and the authorized source of actual delivered volume.', 'Record fluid type, route, time and volume using the local chart/EHR.', 'Reconcile infusion documentation with prescribed plan and actual delivery.', 'Identify interruptions, residual volume and incomplete data for escalation.', 'Keep transfusion traceability in its separate workflow.'],
    evidenceClaims: [
      { id: 'B021-C01', claim: 'Parenteral intake recording must reflect actual delivered volume and local documentation categories, not merely the prescribed amount.', sourceIds: ['openstax-clinical-nursing-skills-fluid-balance', 'sigma-ghana-fluid-balance-documentation-2017', 'western-trust-adult-fluid-balance-policy-comparator'], status: 'evidence_mapped_local_review_required' },
      { id: 'B021-C02', claim: 'Pump/infusion records, medication carrier fluids, flushes and blood components require local reconciliation and separate traceability rules.', sourceIds: ['worcestershire-adult-fluid-balance-policy-2024', 'openstax-clinical-nursing-skills-fluid-balance'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B021-CONFLICT-01', topic: 'Parenteral volume reconciliation and blood-product accounting', sources: ['sigma-ghana-fluid-balance-documentation-2017', 'worcestershire-adult-fluid-balance-policy-2024'], resolution: 'Use the local pump/EHR/IV-fluid chart and transfusion traceability policy; do not double-count blood products or infer delivered volume from the prescription alone.', blocksPublication: true }],
    proposedSections: ['Prescribed versus actual intake', 'Pump and infusion documentation', 'Carrier fluids/flush accounting', 'Blood-product traceability boundary', 'Interruptions and escalation'],
    videoCandidateIds: ['englishmeded-parenteral-intake-b021'],
    releaseRequirements: ['Facility IV intake documentation policy verified', 'Pump/EHR workflow and device IFUs mapped', 'Transfusion service boundary approved', 'Practical video matched to local chart and rights cleared', 'Nursing/pharmacy reviewer recorded', 'Governed facility profile active']
  },
  {
    id: 'B-022',
    title: 'Measurement and recording of urine output',
    workingDraft: {
          "purpose": "Measure and document adult urine output accurately using the collection method in place, while maintaining infection prevention and recognizing changes that require escalation.",
          "indications": [
                "When urine output is part of routine observations or a prescribed fluid-balance plan.",
                "When monitoring patients with urinary catheterization, renal/cardiac concerns, acute illness or postoperative care.",
                "When a change in urine volume, colour or character is clinically relevant."
          ],
          "equipment": [
                "Graduated urine-measuring container or calibrated drainage-bag chamber.",
                "PPE and hand hygiene supplies.",
                "Fluid-balance chart/electronic record.",
                "Waste receptacle and approved cleaning supplies for reusable equipment."
          ],
          "steps": [
                "Verify patient identity and check the prescribed urine-output monitoring method and frequency.",
                "Explain the process and provide privacy. Use the patient's dedicated measuring container or the calibrated chamber on the existing drainage system.",
                "For a catheterized patient, inspect the closed drainage system and ensure the bag/chamber is positioned for safe measurement. Do not disconnect the catheter from the drainage tubing to measure output.",
                "Empty the drainage bag or chamber using the designated outlet into the measuring container, avoiding contact between the outlet and the container or other surfaces.",
                "Read the volume at eye level using the container markings and record the actual amount with the time and relevant observations.",
                "Observe urine colour, clarity, visible blood, sediment or unusual odour where clinically relevant. Do not diagnose infection from appearance alone.",
                "Dispose of urine and clean or discard the measuring container according to local infection-prevention policy. Perform hand hygiene.",
                "Review the trend and compare with the patient's clinical condition, intake and prescribed monitoring plan. Escalate unexpected reduction, absence, blood or other concerning changes.",
                "Document volume, time, method, urine characteristics and escalation."
          ],
          "safetyPrecautions": [
                "Maintain a closed urinary drainage system; do not disconnect the catheter to measure output.",
                "Use a patient-dedicated receptacle and avoid splash or contact with the drainage outlet.",
                "Record actual output and time; do not estimate when measurement is possible.",
                "Do not apply universal urine-output thresholds without the patient's context and local escalation policy.",
                "Escalate sudden absence or marked reduction in output, visible blood, clots, pain, bladder distension or clinical deterioration.",
                "Use PPE and hand hygiene when handling urine and drainage equipment."
          ],
          "evidenceSourceIds": [
                "openstax-clinical-nursing-skills-fluid-balance",
                "sigma-ghana-fluid-balance-documentation-2017",
                "geekymedics-urine-output-measurement-video-2023",
                "worcestershire-adult-fluid-balance-policy-2024",
                "western-trust-adult-fluid-balance-policy-comparator"
          ],
          "videoCandidateIds": [
                "geekymedics-urine-output-measurement-b022"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Select an appropriate urine collection/measurement method.', 'Measure and record output accurately with time and source.', 'Document relevant characteristics when required.', 'Recognize incomplete or unreliable measurements.', 'Escalate changes using the local clinical pathway.'],
    evidenceClaims: [
      { id: 'B022-C01', claim: 'Urine output should be measured and time-stamped using the approved collection method and local chart.', sourceIds: ['openstax-clinical-nursing-skills-fluid-balance', 'sigma-ghana-fluid-balance-documentation-2017', 'geekymedics-urine-output-measurement-video-2023'], status: 'evidence_mapped_local_review_required' },
      { id: 'B022-C02', claim: 'Urine-output escalation thresholds depend on the patient, clinical order and local observation policy.', sourceIds: ['worcestershire-adult-fluid-balance-policy-2024', 'western-trust-adult-fluid-balance-policy-comparator'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B022-CONFLICT-01', topic: 'Collection method, measurement interval and escalation threshold', sources: ['sigma-ghana-fluid-balance-documentation-2017', 'worcestershire-adult-fluid-balance-policy-2024'], resolution: 'Use local observation orders and charting policy; do not publish a universal urine-output threshold or schedule.', blocksPublication: true }],
    proposedSections: ['Collection method selection', 'Urine measurement equipment', 'Time/source documentation', 'Quality/reliability checks', 'Local escalation'],
    videoCandidateIds: ['geekymedics-urine-output-measurement-b022'],
    releaseRequirements: ['Local urine-output chart and threshold policy verified', 'Collection equipment and patient-dedicated receptacles specified', 'Adult nursing/renal reviewer recorded', 'Practical video reviewed for local chart match and rights', 'Competency checklist approved', 'Governed facility profile active']
  },
  {
    id: 'B-023',
    title: 'Adult fluid-balance chart completion',
    workingDraft: {
          "purpose": "Maintain an accurate adult fluid-balance record by reconciling all relevant intake and output categories, identifying gaps and communicating trends that may affect clinical care.",
          "indications": [
                "When a fluid-balance chart is prescribed or required by the patient's clinical plan.",
                "When monitoring patients with fluid restriction, fluid loss, renal/cardiac conditions or acute illness.",
                "At handover, transfer or review when cumulative intake/output needs reconciliation."
          ],
          "equipment": [
                "Current patient-specific fluid-balance plan and local chart/electronic record.",
                "Calibrated measuring containers and device records for relevant intake/output.",
                "Medication, infusion, enteral feeding and drainage documentation.",
                "Hand hygiene supplies and approved calculation/documentation tools."
          ],
          "steps": [
                "Verify patient identity and review the current fluid-balance order, chart categories, units and required recording frequency.",
                "Identify all intake sources relevant to the patient, including oral, enteral, prescribed parenteral fluids, blood products and other documented sources.",
                "Identify all output sources required by the chart, such as urine, vomit, drains, stoma output, diarrhoea or other measured losses.",
                "Reconcile each entry against the original observation, pump/device record or measured volume. Distinguish measured values from estimates and clearly document unmeasured losses.",
                "Enter each volume in the correct category with the correct time and unit. Avoid duplicate entries when the same volume appears in medication, infusion or enteral records.",
                "Calculate subtotals and the balance using the chart's approved method. Check arithmetic, unit conversion and the time period covered.",
                "Review the trend alongside patient assessment, prescribed plan, observations and relevant laboratory results available to the responsible team. Do not interpret a positive or negative balance in isolation.",
                "Identify missing entries, implausible values, sudden changes or discrepancies and seek clarification from the responsible nurse/clinician rather than inventing a value.",
                "Communicate clinically important trends or concerns during handover and document actions, escalation and unresolved data gaps."
          ],
          "safetyPrecautions": [
                "Do not fabricate or retrospectively guess missing volumes; label estimates and gaps clearly.",
                "Avoid double-counting fluids recorded in multiple systems or categories.",
                "Use consistent units and the local calculation method; check conversions before entering totals.",
                "A fluid balance is one part of assessment and does not independently diagnose fluid overload or depletion.",
                "Escalate unexpected trends, large losses, poor intake or clinical deterioration according to the patient's plan.",
                "Include the correct start/end time for cumulative totals and handover."
          ],
          "evidenceSourceIds": [
                "sigma-ghana-fluid-balance-documentation-2017",
                "openstax-clinical-nursing-skills-fluid-balance",
                "western-trust-adult-fluid-balance-policy-comparator",
                "worcestershire-adult-fluid-balance-policy-2024"
          ],
          "videoCandidateIds": [
                "nursing-uk-fluid-balance-chart-b020",
                "leveluprn-fluid-balance-calculation-b023"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Complete the local chart using approved categories and intervals.', 'Reconcile oral, enteral, parenteral and measured output without double-counting.', 'Calculate totals only according to the chart method.', 'Identify missing/unmeasured entries and communicate uncertainty.', 'Review balance with clinical context and prescribed plan.'],
    evidenceClaims: [
      { id: 'B023-C01', claim: 'Fluid-balance chart categories, totals, time windows and escalation rules vary by jurisdiction and facility.', sourceIds: ['sigma-ghana-fluid-balance-documentation-2017', 'openstax-clinical-nursing-skills-fluid-balance', 'western-trust-adult-fluid-balance-policy-comparator', 'worcestershire-adult-fluid-balance-policy-2024'], status: 'evidence_mapped_local_review_required' },
      { id: 'B023-C02', claim: 'A positive or negative balance figure alone does not diagnose fluid status or determine treatment.', sourceIds: ['openstax-clinical-nursing-skills-fluid-balance', 'worcestershire-adult-fluid-balance-policy-2024'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B023-CONFLICT-01', topic: 'Chart categories, totals, time periods and escalation thresholds', sources: ['sigma-ghana-fluid-balance-documentation-2017', 'western-trust-adult-fluid-balance-policy-comparator', 'worcestershire-adult-fluid-balance-policy-2024'], resolution: 'Use the current local chart/EHR and clinical review process. Do not copy thresholds or chart categories from another jurisdiction.', blocksPublication: true }],
    proposedSections: ['Chart structure and categories', 'Intake/output reconciliation', 'Totals and time periods', 'Missing data/uncertainty', 'Clinical review and escalation'],
    videoCandidateIds: ['nursing-uk-fluid-balance-chart-b020', 'leveluprn-fluid-balance-calculation-b023'],
    releaseRequirements: ['Current facility chart/EHR and calculation policy verified', 'Category/interval/threshold mapping approved', 'Adult nursing reviewer recorded', 'Practical video matched to local chart and rights cleared', 'Competency checklist approved', 'Governed facility profile active']
  },
  {
    id: 'B-024',
    title: 'Routine care of an existing indwelling urinary catheter and drainage system',
    workingDraft: {
          "purpose": "Provide routine nursing care of an established adult indwelling urinary catheter and closed drainage system to maintain unobstructed flow, reduce infection risk and identify complications early.",
          "indications": [
                "An adult has an indwelling urinary catheter that remains clinically indicated and has a documented care plan.",
                "Routine hygiene, securement, drainage-system observation or troubleshooting is required within the nurse's role."
          ],
          "equipment": [
                "Current catheter care plan and exact catheter/drainage-bag instructions.",
                "Hand hygiene supplies and task-appropriate PPE.",
                "Clean water and approved hygiene supplies for routine meatal/perineal care.",
                "Catheter securement device and replacement supplies only if indicated and authorized.",
                "Urine measuring equipment and documentation chart."
          ],
          "steps": [
                "Verify patient identity, catheter indication, catheter type, insertion date and any patient-specific restrictions or specialist instructions.",
                "Assess the patient for discomfort, bladder distension, leakage, bypassing, haematuria, fever or other signs of complication.",
                "Inspect the catheter and closed drainage system for securement, kinks, dependent loops, obstruction, leakage or disconnection. Keep the drainage bag below bladder level and off the floor.",
                "Provide routine perineal hygiene using the local policy and patient-appropriate method. Clean visible soiling and maintain skin integrity without unnecessary manipulation of the catheter.",
                "Secure the catheter to prevent traction while allowing movement. Check that tubing is not pulling, compressed or trapped beneath the patient.",
                "Maintain the closed drainage system. Avoid unnecessary disconnection, routine irrigation or antiseptic meatal cleaning unless specifically indicated by the care plan and local policy.",
                "Empty and measure the drainage bag using the dedicated receptacle and outlet method when required; maintain the outlet clean and avoid contact with the container.",
                "Review ongoing catheter necessity and prompt removal pathway during the required care-plan review. Escalate if the indication is no longer clear or complications are suspected.",
                "Document catheter type/site, system checks, hygiene, output where required, patient symptoms, ongoing indication and escalation."
          ],
          "safetyPrecautions": [
                "Maintain a closed drainage system and avoid unnecessary disconnection.",
                "Keep the drainage bag below bladder level and off the floor; prevent kinks and dependent loops.",
                "Do not routinely instill antiseptics, irrigate or disconnect the system unless ordered and authorized.",
                "Do not tug, pull or reposition the catheter by force; report pain, leakage, obstruction or suspected displacement.",
                "Use hand hygiene and PPE when handling the catheter or drainage system.",
                "Review ongoing indication and remove promptly when no longer required under the approved pathway."
          ],
          "evidenceSourceIds": [
                "cdc-cauti-summary-recommendations",
                "eaun-indwelling-catheter-adults-guideline",
                "eaun-catheter-equipment-drainage-bags",
                "cdc-cauti-summary-maintenance",
                "nice-qs61-urinary-catheter-quality-standard",
                "ghana-moh-ipc-catheter-policy-2015"
          ],
          "videoCandidateIds": [
                "osmosis-indwelling-catheter-care"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Assess an existing closed drainage system and patient comfort.', 'Maintain unobstructed flow and appropriate bag positioning.', 'Recognize disconnection, leakage, obstruction, contamination and infection concerns.', 'Perform approved hygiene/securement care for the exact device.', 'Distinguish routine care from emptying, insertion, removal and irrigation.'],
    evidenceClaims: [
      { id: 'B024-C01', claim: 'Routine catheter care includes maintaining a closed unobstructed drainage system, appropriate bag position and securement.', sourceIds: ['cdc-cauti-summary-recommendations', 'eaun-indwelling-catheter-adults-guideline', 'eaun-catheter-equipment-drainage-bags'], status: 'evidence_mapped_local_review_required' },
      { id: 'B024-C02', claim: 'Meatal hygiene wording/frequency differs between international and local guidance; routine bag changes or emptying frequency are not universal.', sourceIds: ['cdc-cauti-summary-maintenance', 'nice-qs61-urinary-catheter-quality-standard', 'ghana-moh-ipc-catheter-policy-2015'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B024-CONFLICT-01', topic: 'Meatal hygiene, bag position terminology and system maintenance frequency', sources: ['cdc-cauti-summary-maintenance', 'nice-qs61-urinary-catheter-quality-standard', 'ghana-moh-ipc-catheter-policy-2015'], resolution: 'Use current local catheter-care policy and exact device IFU; keep insertion, removal, irrigation and troubleshooting outside this basic competency.', blocksPublication: true }],
    proposedSections: ['Existing catheter/device assessment', 'Closed drainage and unobstructed flow', 'Bag position and securement', 'Approved hygiene and comfort care', 'Complication recognition and escalation', 'Documentation'],
    videoCandidateIds: ['osmosis-indwelling-catheter-care', 'wistech-openrn-catheter-care-b024'],
    releaseRequirements: ['Current facility catheter maintenance bundle verified', 'Exact catheter/bag/securement IFUs reviewed', 'Hygiene and bag positioning policy resolved', 'Adult IPC/urology reviewer recorded', 'Practical video reviewed for adult/professional fit and rights', 'Governed facility profile active']
  },
  {
    id: 'B-025',
    title: 'Emptying and measuring an existing urinary drainage bag',
    workingDraft: {
          "purpose": "Empty and measure an existing adult urinary drainage bag safely while maintaining the closed drainage system and accurately recording output.",
          "indications": [
                "A drainage bag or calibrated chamber requires emptying to maintain safe capacity and unobstructed flow.",
                "Urine output is being measured as part of the patient's observation or fluid-balance plan.",
                "The nurse is assigned to routine catheter drainage care within current policy."
          ],
          "equipment": [
                "PPE and hand hygiene supplies.",
                "Patient-dedicated graduated measuring container or calibrated chamber.",
                "Waste receptacle and approved cleaning supplies.",
                "Fluid-balance chart/electronic record."
          ],
          "steps": [
                "Verify patient identity and check whether output measurement is required and where it should be documented.",
                "Perform hand hygiene and apply gloves/PPE. Ensure the drainage bag remains below bladder level and supported during emptying.",
                "Position the measuring container beneath the drainage outlet without allowing the outlet to touch the container or another surface.",
                "Open the outlet using the manufacturer's instructions and drain urine into the container without disconnecting the catheter tubing from the bag.",
                "Close the outlet securely and check for leakage. Return the drainage bag to its supported position below bladder level and off the floor.",
                "Read the volume at eye level and record the amount and time in the correct fluid-balance section.",
                "Observe urine appearance and note visible blood, clots or unusual changes where clinically relevant. Report concerns according to local policy.",
                "Dispose of urine, clean or discard the measuring container and perform hand hygiene after removing PPE.",
                "Document volume, time, observations and any concerns or escalation."
          ],
          "safetyPrecautions": [
                "Do not disconnect the catheter from the drainage bag to empty it.",
                "Do not allow the outlet to touch the measuring container or floor; maintain outlet cleanliness.",
                "Keep the drainage bag below bladder level and prevent kinks or traction.",
                "Use a patient-dedicated container and avoid splashing.",
                "Escalate sudden changes in output, visible blood, clots, pain, leakage or obstruction.",
                "Follow the exact drainage-bag instructions and local infection-prevention policy."
          ],
          "evidenceSourceIds": [
                "apic-cauti-implementation-guide-2025",
                "cdc-cauti-summary-recommendations",
                "eaun-catheter-equipment-drainage-bags",
                "ahrq-cauti-ltc-catheter-care"
          ],
          "videoCandidateIds": [
                "openrn-emptying-drainage-bag-b025"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Use the correct patient-dedicated measuring receptacle.', 'Empty the bag without contaminating the outlet or disconnecting the closed system.', 'Measure, document and dispose of urine under local policy.', 'Clean/store or dispose of the receptacle as required.', 'Recognize abnormal drainage and escalate.'],
    evidenceClaims: [
      { id: 'B025-C01', claim: 'Only trained staff should empty the drainage bag using a clean patient-dedicated receptacle and avoiding outlet contamination.', sourceIds: ['apic-cauti-implementation-guide-2025', 'cdc-cauti-summary-recommendations', 'eaun-catheter-equipment-drainage-bags'], status: 'evidence_mapped_local_review_required' },
      { id: 'B025-C02', claim: 'Emptying frequency, bag fill level, receptacle cleaning/disinfection, waste disposal and PPE are facility-specific.', sourceIds: ['apic-cauti-implementation-guide-2025', 'eaun-catheter-equipment-drainage-bags', 'ahrq-cauti-ltc-catheter-care'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B025-CONFLICT-01', topic: 'Emptying frequency, fill level, receptacle and disposal process', sources: ['apic-cauti-implementation-guide-2025', 'eaun-catheter-equipment-drainage-bags', 'ahrq-cauti-ltc-catheter-care'], resolution: 'Use local facility policy and exact bag/receptacle IFU; do not publish universal fill percentages or emptying schedules.', blocksPublication: true }],
    proposedSections: ['Patient/receptacle identification', 'Outlet contamination prevention', 'Emptying and measurement workflow', 'Receptacle disposal/reprocessing', 'Documentation and escalation'],
    videoCandidateIds: ['openrn-emptying-drainage-bag-b025', 'nveta-measuring-urine-output-b025'],
    releaseRequirements: ['Facility drainage-bag emptying policy verified', 'Exact bag/receptacle IFUs and cleaning process reviewed', 'Waste route approved', 'Practical video full review and CC BY 4.0 attribution verified', 'Adult IPC/nursing reviewer recorded', 'Governed facility profile active']
  },


  {
    id: 'B-026',
    title: 'Midstream urine specimen collection',
    workingDraft: {
          "purpose": "Collect an adult midstream urine specimen using the correct clean-catch method and laboratory container to reduce contamination and support accurate testing.",
          "indications": [
                "A clinician has requested a urine test that requires a midstream specimen, such as urinalysis or culture.",
                "The patient is able to provide a clean-catch specimen or can be assisted using the approved method."
          ],
          "equipment": [
                "Laboratory-approved sterile or specified urine specimen container with secure lid.",
                "Patient instructions and appropriate cleansing supplies if required by the local laboratory protocol.",
                "PPE and hand hygiene supplies.",
                "Specimen label, request form and approved specimen transport bag."
          ],
          "steps": [
                "Verify patient identity, requested test, specimen type and receiving laboratory instructions. Check whether the laboratory requires a particular container, preservative or transport condition.",
                "Explain the clean-catch method and provide privacy. Use an interpreter or written instructions where needed.",
                "Perform hand hygiene and apply gloves if assisting with collection. Provide the patient with the correct container and clear instructions not to touch the inside of the container or lid.",
                "Ask the patient to begin voiding into the toilet, then collect the midstream portion in the container without interrupting the stream if the patient can do so safely.",
                "For patients requiring assistance, follow the approved cleansing and collection method for the patient's anatomy and local laboratory instructions. Avoid contamination from skin, stool or environmental surfaces.",
                "Secure the lid without touching the inside surfaces. Check the container exterior for contamination and clean it according to policy if needed.",
                "Label the specimen at the point of collection using the required patient identifiers, date/time and collector details. Complete the request form and record the collection method.",
                "Place the specimen in the approved transport bag and send it to the laboratory within the required timeframe and storage conditions. Document collection and any delay."
          ],
          "safetyPrecautions": [
                "Use the correct container and follow the receiving laboratory's instructions; different tests may require different specimens or preservatives.",
                "Do not touch the inside of the container or lid and avoid contamination with stool, toilet water or skin contact.",
                "Do not collect from a drainage bag for a culture specimen; catheter specimens require a separate approved sampling procedure.",
                "Label at the point of collection and ensure identifiers match the request.",
                "Use PPE and hand hygiene when assisting with collection.",
                "If the patient cannot provide a midstream specimen, contact the responsible clinician for an alternative approved method."
          ],
          "evidenceSourceIds": [
                "uksha-uti-urine-sampling-quick-reference",
                "who-afro-ipc-guideline-urine-stool-collection-2023",
                "idsa-asm-microbiology-laboratory-utilization-2024",
                "rcgp-target-adult-msu-collection-videos-2026",
                "cuh-laboratory-urine-collection-video-2024"
          ],
          "videoCandidateIds": [
                "rcgp-target-msu-adult-b026",
                "cuh-urine-collection-b026",
                "lecturio-clean-catch-urine-b026"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Confirm the requested test and receiving laboratory instructions.', 'Explain or assist with the locally approved MSU method while preserving dignity.', 'Use the correct sterile container/preservative and avoid contamination.', 'Label/package/transport according to the laboratory manual.', 'Distinguish MSU from catheter-port and first-void urine collection.'],
    evidenceClaims: [
      { id: 'B026-C01', claim: 'Midstream urine collection method, cleansing advice and specimen transport must match the requested test and receiving laboratory.', sourceIds: ['uksha-uti-urine-sampling-quick-reference', 'who-afro-ipc-guideline-urine-stool-collection-2023', 'idsa-asm-microbiology-laboratory-utilization-2024'], status: 'evidence_mapped_local_review_required' },
      { id: 'B026-C02', claim: 'Patient-collected MSU instructions are distinct from catheter-port sampling and other urine specimen types.', sourceIds: ['rcgp-target-adult-msu-collection-videos-2026', 'cuh-laboratory-urine-collection-video-2024', 'idsa-asm-microbiology-laboratory-utilization-2024'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B026-CONFLICT-01', topic: 'Cleansing sequence, container/preservative, specimen amount and transport conditions', sources: ['uksha-uti-urine-sampling-quick-reference', 'who-afro-ipc-guideline-urine-stool-collection-2023', 'ghana-moh-ipc-policy-2015'], resolution: 'Use the current receiving-laboratory specimen manual and local collection policy; do not publish a universal cleansing sequence, volume or transport window.', blocksPublication: true }],
    proposedSections: ['Test and container verification', 'Patient instruction and assistance', 'Male/female anatomy-specific collection support', 'Contamination prevention', 'Labeling, packaging and transport', 'Documentation'],
    videoCandidateIds: ['rcgp-target-msu-adult-b026', 'cuh-urine-collection-b026', 'lecturio-clean-catch-urine-b026'],
    releaseRequirements: ['Receiving laboratory manual and exact container verified', 'Test-specific collection method approved', 'Male/female and assisted collection variants reviewed', 'IPC/laboratory reviewer recorded', 'Practical video matched to laboratory policy and rights cleared', 'Governed facility profile active']
  },
  {
    id: 'B-027',
    title: 'Stool specimen collection',
    workingDraft: {
          "purpose": "Collect an adult stool specimen in the correct container while avoiding contamination and preserving the sample for the requested laboratory test.",
          "indications": [
                "A clinician has requested a stool test, such as microbiology, parasitology, occult blood or another laboratory investigation.",
                "The patient is able to provide a specimen or can be assisted using the approved collection method."
          ],
          "equipment": [
                "Laboratory-approved stool specimen container, spoon or collection device.",
                "Clean dry collection receptacle or disposable collection aid that prevents contact with toilet water.",
                "PPE, hand hygiene supplies and waste receptacle.",
                "Specimen label, laboratory request form and approved transport bag."
          ],
          "steps": [
                "Verify patient identity, requested test, specimen type and receiving laboratory instructions, including whether a specific container, preservative or timing is required.",
                "Explain the collection method and provide privacy. Instruct the patient to avoid contaminating the specimen with urine, toilet water, disinfectant or tissue.",
                "Perform hand hygiene and apply PPE if assisting. Prepare a clean, dry collection receptacle or approved collection aid.",
                "Ask the patient to pass stool into the clean receptacle. For assisted collection, use the approved method and avoid contact with the toilet bowl or other surfaces.",
                "Transfer the required portion into the laboratory container using the supplied spoon or collection device. Include visible abnormal material only if the laboratory instructions request it.",
                "Secure the lid and check that the outside of the container is clean. Do not add water, preservative or other material unless supplied or directed by the laboratory.",
                "Label the specimen at the point of collection with the required identifiers, date/time and collector details. Complete the laboratory request form.",
                "Place the specimen in the approved transport bag and send it to the laboratory within the required timeframe and storage conditions. Document collection and any delay.",
                "Dispose of collection materials safely, remove PPE and perform hand hygiene."
          ],
          "safetyPrecautions": [
                "Follow the laboratory-specific instructions because different stool tests may require different containers, amounts or transport conditions.",
                "Avoid contamination with urine, toilet water, disinfectant or tissue.",
                "Do not open or transfer specimens unnecessarily; secure the lid and use the approved transport bag.",
                "Use appropriate PPE and hand hygiene because stool may contain infectious organisms.",
                "Label at the point of collection and verify patient identifiers.",
                "Escalate inability to obtain a specimen or any collection/transport problem."
          ],
          "evidenceSourceIds": [
                "who-stool-specimen-processing-sop-2026",
                "cdc-dpdx-stool-specimen-collection",
                "who-afro-ipc-guideline-urine-stool-collection-2023",
                "nhs-stool-sample-patient-collection",
                "atu-clinic-sop-specimen-collection-2024",
                "osmosis-stool-specimen-collection-video"
          ],
          "videoCandidateIds": [
                "osmosis-stool-specimen-b027",
                "nhs-midlands-stool-sample-animation-b027"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Confirm the requested assay and receiving laboratory kit.', 'Support collection into the correct container without contamination.', 'Label and package the specimen safely.', 'Apply local transport/storage and IPC requirements.', 'Recognize test-specific requirements and unsuitable specimens.'],
    evidenceClaims: [
      { id: 'B027-C01', claim: 'Stool specimen container, collection method and transport depend on the requested assay and receiving laboratory SOP.', sourceIds: ['who-stool-specimen-processing-sop-2026', 'cdc-dpdx-stool-specimen-collection', 'who-afro-ipc-guideline-urine-stool-collection-2023'], status: 'evidence_mapped_local_review_required' },
      { id: 'B027-C02', claim: 'Patient-facing stool collection instructions are not automatically an inpatient nursing procedure or universal specimen schedule.', sourceIds: ['nhs-stool-sample-patient-collection', 'atu-clinic-sop-specimen-collection-2024', 'osmosis-stool-specimen-collection-video'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B027-CONFLICT-01', topic: 'Specimen amount, container/preservative, storage, transport and number of samples', sources: ['who-stool-specimen-processing-sop-2026', 'cdc-dpdx-stool-specimen-collection', 'who-afro-ipc-guideline-urine-stool-collection-2023'], resolution: 'Map separately to the requested assay and current laboratory manual. No universal amount, temperature, transport window or repeat-sample schedule.', blocksPublication: true }],
    proposedSections: ['Assay and kit verification', 'Patient assistance and privacy', 'Collection and contamination prevention', 'Labeling and packaging', 'Storage/transport and rejection criteria', 'Documentation and IPC'],
    videoCandidateIds: ['osmosis-stool-specimen-b027', 'nhs-midlands-stool-sample-animation-b027'],
    releaseRequirements: ['Requested assay and receiving laboratory manual verified', 'Exact collection kit and container selected', 'Transport/storage/rejection criteria approved', 'IPC/laboratory reviewer recorded', 'Practical video reviewed for professional fit and rights', 'Governed facility profile active']
  },
  {
    id: 'B-028',
    title: 'Adult skin inspection and documentation',
    workingDraft: {
          "purpose": "Perform a systematic adult skin and tissue inspection, documenting baseline findings and changes that may indicate pressure injury, infection, moisture damage or impaired perfusion.",
          "indications": [
                "On admission, transfer or change in clinical condition when a skin assessment is required.",
                "During routine care, hygiene, repositioning or device checks where skin integrity can be inspected.",
                "When the patient reports pain, itching, burning or discomfort or when a wound/device-related injury is suspected."
          ],
          "equipment": [
                "Adequate lighting and privacy.",
                "Gloves and PPE appropriate to anticipated contact.",
                "Approved skin assessment documentation tool and body map where used.",
                "Pressure-relieving equipment or wound-care supplies if already prescribed and indicated."
          ],
          "steps": [
                "Explain the assessment, obtain consent and preserve dignity. Identify areas that require focused inspection based on mobility, devices, wounds, moisture exposure and the patient's symptoms.",
                "Inspect the skin systematically, including pressure points, skin folds, heels, sacrum, bony prominences and areas beneath or around medical devices as appropriate.",
                "Observe colour, temperature, moisture, integrity, texture, swelling, bruising, non-blanching changes, blistering, open areas and signs of infection.",
                "Assess darker skin tones carefully using changes in temperature, firmness, tenderness, swelling and colour relative to surrounding tissue; do not rely only on visible redness.",
                "Palpate gently where appropriate to compare temperature, firmness, moisture and tenderness. Avoid pressure over fragile, painful or injured areas.",
                "Inspect existing wounds and dressings according to the wound-care plan. Do not remove a dressing solely for routine inspection unless the plan or local policy indicates it.",
                "Document location, size or other required descriptors, tissue appearance, surrounding skin, symptoms and device-related concerns using the approved terminology and body map.",
                "Escalate new pressure damage, non-blanching changes, skin breakdown, infection signs, rapidly worsening wounds or suspected device-related injury. Initiate the individualized prevention or wound-care plan as authorized.",
                "Reposition or offload pressure areas according to the patient's individualized plan and document interventions and response."
          ],
          "safetyPrecautions": [
                "Skin appearance varies with skin tone; assess temperature, firmness, tenderness and tissue changes rather than relying only on redness.",
                "Do not massage persistent erythema or areas of suspected pressure damage.",
                "Protect privacy and avoid unnecessary exposure; inspect under devices only when safe and authorized.",
                "Do not remove wound dressings or alter prescribed wound treatment outside the plan and scope.",
                "Escalate suspected deep tissue injury, infection, rapidly progressing damage or device-related injury promptly.",
                "Document objective findings and avoid unsupported staging or diagnosis unless trained and authorized."
          ],
          "evidenceSourceIds": [
                "international-pressure-injury-guideline-4e-2026",
                "rnao-pressure-injury-management-4e-2024",
                "npiap-epuap-pppia-2026-quick-reference",
                "anhi-skin-tone-pressure-injury-assessment-2026",
                "dark-skin-tone-skin-assessment-video-2023"
          ],
          "videoCandidateIds": [
                "anhi-diverse-skin-tone-assessment-b028",
                "sage-skin-assessment-b028",
                "dark-skin-assessment-b028"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Conduct systematic skin/tissue inspection appropriate to patient and setting.', 'Assess pressure points, folds, device-related sites and moisture/friction areas.', 'Recognize and document changes across diverse skin tones using inspection and palpation.', 'Record integrity, discomfort and relevant findings using local chart.', 'Escalate suspected pressure injury or deep tissue damage.'],
    evidenceClaims: [
      { id: 'B028-C01', claim: 'Skin/tissue assessment should be systematic and include pressure points, device-related sites and patient/context factors.', sourceIds: ['international-pressure-injury-guideline-4e-2026', 'rnao-pressure-injury-management-4e-2024'], status: 'evidence_mapped_local_review_required' },
      { id: 'B028-C02', claim: 'Assessment across diverse skin tones must not rely on visible redness alone; palpation, localized change and patient-reported symptoms are important.', sourceIds: ['npiap-epuap-pppia-2026-quick-reference', 'anhi-skin-tone-pressure-injury-assessment-2026', 'dark-skin-tone-skin-assessment-video-2023'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B028-CONFLICT-01', topic: 'Skin assessment terminology, staging and documentation chart', sources: ['international-pressure-injury-guideline-4e-2026', 'rnao-pressure-injury-management-4e-2024'], resolution: 'Use current local documentation and staging standards; skin inspection is not a substitute for specialist wound assessment or staging competency.', blocksPublication: true }],
    proposedSections: ['Systematic skin/tissue inspection', 'Pressure and device-related sites', 'Diverse skin tone assessment', 'Palpation and patient-reported symptoms', 'Documentation and escalation'],
    videoCandidateIds: ['anhi-diverse-skin-tone-assessment-b028', 'sage-skin-assessment-b028', 'dark-skin-assessment-b028'],
    releaseRequirements: ['Current local skin assessment/documentation policy verified', 'Diverse skin-tone guidance reviewed', 'Pressure injury staging boundary defined', 'Wound/IPC specialist reviewer recorded', 'Practical video reviewed for skin-tone representation and rights', 'Governed facility profile active']
  },
  {
    id: 'B-029',
    title: 'Adult pressure-injury risk assessment using an approved tool',
    workingDraft: {
          "purpose": "Use the pressure-injury risk tool adopted by the facility to identify risk factors and inform an individualized prevention plan, while combining the score with clinical judgment.",
          "indications": [
                "When the facility requires pressure-injury risk assessment on admission, transfer or at defined review points.",
                "When mobility, nutrition, perfusion, sensation, moisture exposure or clinical condition changes.",
                "When planning preventive interventions for an adult at risk of pressure injury."
          ],
          "equipment": [
                "Facility-approved validated pressure-injury risk tool and current instructions.",
                "Patient assessment record and individualized prevention/care plan.",
                "Skin inspection supplies and documentation tool.",
                "Pressure-redistributing mattress, cushion or heel offloading equipment when prescribed."
          ],
          "steps": [
                "Verify patient identity and review the local policy for the risk tool, assessment timing and staff responsibilities.",
                "Explain the assessment and obtain information from the patient, caregiver and record as appropriate.",
                "Assess each domain of the facility-approved tool using its definitions, including mobility/activity, sensory perception, moisture, nutrition, friction/shear or other tool-specific factors.",
                "Inspect the skin and consider medical devices, perfusion, clinical instability, age, existing injury and other risk factors that may not be fully represented by the tool.",
                "Score each domain according to the tool's instructions. Do not substitute another scale or use a score from memory.",
                "Interpret the result using the facility's adopted categories and combine it with clinical judgment and the patient's individual needs.",
                "Develop or update the prevention plan with appropriate interventions, such as individualized repositioning, pressure redistribution, heel offloading, moisture management, nutrition support and device checks.",
                "Communicate the plan to the patient, caregiver and care team. Document the tool/version, score, assessment findings, individualized actions and review triggers.",
                "Repeat the assessment when required by local policy or after a significant change in condition, mobility, skin status or treatment."
          ],
          "safetyPrecautions": [
                "Use the specific tool adopted by the facility; scales and thresholds are not interchangeable.",
                "A risk score does not replace skin inspection or clinical judgment and does not guarantee that pressure injury will or will not occur.",
                "Do not use one universal repositioning interval or equipment plan for all patients; individualize according to risk, tolerance, mobility and clinical condition.",
                "Include medical-device pressure risk and skin tone considerations.",
                "Escalate existing pressure injury or rapid skin deterioration through the wound-care pathway.",
                "Document the tool/version and actions taken, not only the score."
          ],
          "evidenceSourceIds": [
                "international-pressure-injury-guideline-4e-2026",
                "rnao-pressure-injury-management-4e-2024",
                "ahrq-pressure-injury-risk-assessment-training",
                "sekoia-waterlow-assessment-video",
                "npiap-epuap-pppia-2026-quick-reference"
          ],
          "videoCandidateIds": [
                "sekoia-waterlow-risk-assessment-b029",
                "ahrq-pressure-injury-risk-assessment-b029"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Select and complete the tool adopted by the facility.', 'Combine tool result with clinical judgement and comprehensive assessment.', 'Translate findings into an individualized prevention plan.', 'Reassess when condition or care context changes.', 'Document tool, findings, plan and reassessment.'],
    evidenceClaims: [
      { id: 'B029-C01', claim: 'Pressure-injury risk tools are part of a comprehensive prevention program and do not replace clinical judgement.', sourceIds: ['international-pressure-injury-guideline-4e-2026', 'rnao-pressure-injury-management-4e-2024', 'ahrq-pressure-injury-risk-assessment-training'], status: 'evidence_mapped_local_review_required' },
      { id: 'B029-C02', claim: 'Braden, Waterlow, Norton and other tools are not interchangeable; use the locally adopted instrument and population-specific validation.', sourceIds: ['international-pressure-injury-guideline-4e-2026', 'sekoia-waterlow-assessment-video', 'npiap-epuap-pppia-2026-quick-reference'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B029-CONFLICT-01', topic: 'Risk tool selection, scoring and threshold interpretation', sources: ['international-pressure-injury-guideline-4e-2026', 'rnao-pressure-injury-management-4e-2024'], resolution: 'Select one current validated facility tool for the population/setting; do not mix scores or apply thresholds from another jurisdiction.', blocksPublication: true }],
    proposedSections: ['Tool selection and purpose', 'Structured assessment demonstration', 'Clinical judgement integration', 'Individualized prevention plan', 'Reassessment and documentation'],
    videoCandidateIds: ['sekoia-waterlow-risk-assessment-b029', 'ahrq-pressure-injury-risk-assessment-b029'],
    releaseRequirements: ['Facility-approved risk tool and current version verified', 'Population/setting validation confirmed', 'Clinical reviewer recorded', 'Practical video matches exact tool and rights/access cleared', 'Competency checklist approved', 'Governed facility profile active']
  },
  {
    id: 'B-030',
    title: 'Repositioning an adult patient according to an approved care plan',
    workingDraft: {
          "purpose": "Reposition and support an adult patient according to an individualized mobility, comfort and pressure-injury prevention plan while protecting the patient, staff, lines and devices.",
          "indications": [
                "When repositioning is required for comfort, mobility, pressure redistribution, hygiene or clinical care.",
                "When a prescribed mobility or pressure-injury prevention plan requires assisted movement.",
                "When the patient cannot reposition independently or needs support to maintain a safe therapeutic position."
          ],
          "equipment": [
                "Current mobility/repositioning plan and manual-handling risk assessment.",
                "Appropriate number of trained staff for the patient's condition and movement.",
                "Slide sheets, transfer aids, hoist or other approved equipment suitable for the patient and task.",
                "Pillows, wedges, heel offloading and pressure-redistributing supports as prescribed.",
                "PPE and hand hygiene supplies where indicated."
          ],
          "steps": [
                "Verify patient identity, explain the movement and obtain consent or cooperation. Review the mobility plan, weight-bearing restrictions, pain, cognition, lines, drains, wounds and other relevant precautions.",
                "Assess the patient's ability to assist and determine the safest method, equipment and number of staff required. Do not attempt a manual lift beyond training or local safe-handling policy.",
                "Prepare the environment: clear obstacles, lock bed wheels, adjust bed height and ensure the destination surface and equipment are ready.",
                "Check and secure IV lines, catheters, drains, oxygen tubing and monitoring cables so they will not be pulled, kinked or disconnected during movement.",
                "Use the approved slide sheet, repositioning aid or hoist technique for the patient's ability and the task. Coordinate the movement with clear instructions and a designated team lead.",
                "Move the patient smoothly using safe body mechanics and the equipment instructions. Avoid dragging across the bed or pulling on limbs, skin, lines or devices.",
                "Position the patient according to the individualized plan, ensuring alignment, comfort, pressure redistribution and protection of bony prominences and medical devices.",
                "Reassess breathing, comfort, pain, skin pressure points, limb alignment and the security/function of lines and devices after the move.",
                "Ensure the call bell and needed items are within reach, bed safety measures follow the care plan and the patient understands how to request assistance.",
                "Document position, method/equipment, assistance required, tolerance, skin observations, any issues and the next planned review according to local policy."
          ],
          "safetyPrecautions": [
                "Do not apply a universal turning interval; follow the individualized plan and reassess based on risk, skin response, tolerance and clinical condition.",
                "Use appropriate slide sheets/hoists and sufficient trained staff; do not manually lift or drag a patient beyond safe-handling guidance.",
                "Check lines, drains, catheters and airway devices before and after movement.",
                "Stop and reassess if the patient develops pain, breathlessness, dizziness, distress or device displacement.",
                "Avoid shear and friction; use equipment rather than dragging the patient across bedding.",
                "Follow spinal, orthopaedic, post-operative and weight-bearing restrictions."
          ],
          "evidenceSourceIds": [
                "international-pressure-injury-guideline-4e-2026",
                "rnao-pressure-injury-management-4e-2024"
          ],
          "videoCandidateIds": [
                "homerton-moving-handling-practical-b030",
                "enfermagem-total-repositioning-b030",
                "rnao-western-nsw-repositioning-b030",
                "ttsh-bed-mobility-b030",
                "wounds-africa-repositioning-b030",
                "homerton-moving-handling-practical-b030"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Review the individualized repositioning/mobility plan before moving.', 'Select the appropriate number of trained staff and handling equipment.', 'Demonstrate the locally approved technique while protecting comfort, dignity and devices.', 'Reassess skin, comfort, alignment and tolerance.', 'Document and escalate inability to reposition or new skin concerns.'],
    evidenceClaims: [
      { id: 'B030-C01', claim: 'Repositioning should be individualized to patient condition, tissue tolerance, support surface, mobility and care goals.', sourceIds: ['international-pressure-injury-guideline-4e-2026', 'rnao-pressure-injury-management-4e-2024'], status: 'evidence_mapped_local_review_required' },
      { id: 'B030-C02', claim: 'Conditional repositioning intervals must not be converted into a universal automatic two-hour turning rule.', sourceIds: ['international-pressure-injury-guideline-4e-2026', 'rnao-pressure-injury-management-4e-2024'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B030-CONFLICT-01', topic: 'Repositioning interval, position, staffing and handling aids', sources: ['international-pressure-injury-guideline-4e-2026', 'rnao-pressure-injury-management-4e-2024'], resolution: 'Use individualized care plan and local safe patient-handling policy; no universal interval or one-person handling authorization.', blocksPublication: true }],
    proposedSections: ['Care-plan review and risk assessment', 'Staffing/equipment selection', 'Patient-specific repositioning demonstration', 'Skin/comfort reassessment', 'Documentation and escalation'],
    videoCandidateIds: ['homerton-moving-handling-practical-b030', 'enfermagem-total-repositioning-b030', 'rnao-western-nsw-repositioning-b030', 'ttsh-bed-mobility-b030', 'wounds-africa-repositioning-b030'],
    releaseRequirements: ['Individualized care plan and facility safe-handling policy verified', 'Handling aids/staffing requirements mapped', 'Wound/rehab/IPC reviewer recorded', 'Practical video matched to equipment and patient risk', 'Competency checklist approved', 'Governed facility profile active']
  },

  {
    id: 'B-031',
    title: 'Bed bath and routine hygiene care',
    workingDraft: {
          "purpose": "Provide adult bed-bath and routine hygiene care that maintains comfort, dignity, skin integrity and infection prevention while encouraging independence.",
          "indications": [
                "The patient is unable to complete all or part of personal hygiene independently because of illness, reduced mobility, fatigue or disability.",
                "Routine hygiene is required as part of the patient's individualized care plan.",
                "A patient needs assistance with cleansing while maintaining privacy, warmth and skin protection."
          ],
          "equipment": [
                "Basin or approved bathing system and warm water if used by local policy.",
                "Clean washcloths, towels, disposable wipes and clean clothing/linen.",
                "Patient-approved soap or skin cleanser, moisturizer and barrier product if indicated.",
                "PPE, gloves and hand hygiene supplies.",
                "Waste/linen receptacles and pressure-area or mobility aids as required."
          ],
          "steps": [
                "Verify patient identity, explain the bath, obtain consent and ask about preferences, usual routine, pain, temperature sensitivity and areas requiring assistance.",
                "Assess mobility, cognition, skin condition, lines/drains, wounds, precautions and the level of assistance required. Plan the safest method and request help or equipment when needed.",
                "Prepare a warm, private environment. Gather supplies before beginning and ensure the call bell and emergency access remain available.",
                "Perform hand hygiene and apply task-appropriate PPE. Maintain the patient's warmth and expose only the area being washed.",
                "Encourage the patient to wash independently where possible. Clean from least contaminated to more contaminated areas, using a clean section of cloth for each area.",
                "Wash and dry the face, upper body, arms, hands, trunk, legs and feet according to patient preference and the care plan. Pay attention to skin folds and areas where moisture may collect.",
                "Provide perineal hygiene using the separate approved technique and clean supplies. For patients with a catheter, avoid traction and follow the separate catheter-care procedure.",
                "Inspect visible skin during care for pressure damage, bruising, rash, moisture-associated damage, wounds, pain or device-related injury. Report new findings and document objectively.",
                "Rinse or remove cleanser as directed, dry skin gently without rubbing fragile areas, and apply approved moisturizer or barrier product when indicated.",
                "Assist the patient into clean clothing and comfortable alignment. Replace wet linen, dispose of waste, clean reusable equipment and ensure the call bell and personal items are within reach.",
                "Remove PPE and perform hand hygiene. Document care, patient participation, skin findings, tolerance and any escalation."
          ],
          "safetyPrecautions": [
                "Preserve dignity, privacy, consent and cultural preferences throughout the procedure.",
                "Do not leave a patient at risk of falling unattended in a wet environment or during transfer.",
                "Use safe patient-handling equipment and sufficient staff; do not manually lift beyond training or policy.",
                "Protect lines, drains, catheters, wounds and monitoring devices from traction, disconnection or contamination.",
                "Avoid hot water and harsh products that may injure fragile skin; follow patient preference and product instructions.",
                "Keep the patient warm and dry skin folds carefully; stop if the patient becomes distressed, breathless or clinically unstable.",
                "Escalate new pressure injury, skin breakdown, pain or infection concerns."
          ],
          "evidenceSourceIds": [
                "nmc-standards-proficiency-nurses-2024",
                "who-standard-precautions-2022",
                "mater-dei-clinical-nursing-guide"
          ],
          "videoCandidateIds": [
                "wistech-full-bed-bath-b031",
                "wistech-modified-bed-bath-b031"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Assess preferences, consent, privacy, skin, mobility and tolerance.","Provide person-centred routine hygiene using approved products and IPC measures.","Protect lines/devices under their separate approved policies and document concerns."],
    evidenceClaims: [{ id: 'B031-C01', claim: 'Routine hygiene is distinct from specialist device/wound care; protect dignity, privacy and skin.', sourceIds: ["nmc-standards-proficiency-nurses-2024","who-standard-precautions-2022","mater-dei-clinical-nursing-guide"], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [{ id: 'B031-CONFLICT-01', topic: 'Local procedure, equipment, scope and escalation requirements', sources: ["nmc-standards-proficiency-nurses-2024","who-standard-precautions-2022","mater-dei-clinical-nursing-guide"], resolution: 'Bathing method/frequency, water/product requirements, chaperone, linen and isolation policy vary by facility; no universal bathing frequency.', blocksPublication: true }],
    proposedSections: ['Pre-procedure assessment and scope', 'Preparation and patient communication', 'Locally approved practical technique', 'Reassessment and documentation', 'Stop criteria and escalation'],
    videoCandidateIds: ['wistech-full-bed-bath-b031', 'wistech-modified-bed-bath-b031'],
    releaseRequirements: ['Country and subnational scope verified', 'Facility policy and device/product IFUs confirmed', 'Qualified clinical reviewer recorded', 'Direct-observation competency checklist approved', 'Practical video reviewed in full and rights/accessibility cleared', 'Governed facility profile active']
  },
  {
    id: 'B-032',
    title: 'Adult oral hygiene and mouth care',
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Explain the purpose and indications for routine adult oral hygiene.","Select suitable oral-care equipment for independent, assisted and dependent adults.","Perform routine mouth care using the correct self-care or aspiration-risk pathway.","Apply safety precautions when caring for an adult who cannot reliably swallow or spit."],
    workingDraft: {
      purpose: 'Maintain oral cleanliness and comfort, remove plaque and debris, support healthy oral tissues, and relieve dryness. Routine mouth care is not a substitute for a prescribed dysphagia, airway or critical-care oral-care plan.',
      indications: ['Routine daily oral hygiene for adults in hospital or other care settings.', 'Assistance when illness, disability, reduced mobility, fatigue or altered function limits independent mouth care.', 'Care of natural teeth, oral tissues and removable dental appliances.', 'Additional comfort care for dry mouth when appropriate products are indicated.'],
      equipment: [
        'Soft-bristled, preferably small-headed toothbrush and appropriate toothpaste; use non-foaming toothpaste where required by the patient-specific plan.',
        'Clean gloves and other task-appropriate PPE; hand-hygiene supplies.',
        'Towel or protective covering, kidney dish or emesis basin, and drinking water/cup only for a patient who can safely rinse and spit.',
        'Denture brush, denture cleanser and a labelled denture container when removable appliances are present.',
        'Oral swabs for targeted mucosal care or moisturising; these do not replace toothbrushing.',
        'For a patient unable to swallow or spit safely: suction toothbrush or locally approved oral-care suction equipment, functioning suction set-up and tubing, and approved low-volume oral-care products.',
        'Patient-appropriate water-based oral moisturiser and lip moisturiser when indicated.'
      ],
      steps: [
        'Explain the mouth-care procedure, obtain consent or assent, preserve privacy, and encourage the patient to perform as much of their own care as they can.',
        'Follow the established oral-care and swallowing/aspiration plan to choose the pathway: self-care or assisted care for a patient who can reliably rinse and spit; dependent-care pathway for a patient who cannot safely swallow or expectorate.',
        'Perform hand hygiene, apply task-appropriate PPE, prepare the selected equipment, and protect the patient’s clothing and bedding with a towel or protective sheet.',
        'Position a patient who can rinse and spit upright at the sink or in bed with a basin available. For a dependent patient at aspiration risk, use the approved upright or side-lying position with the head supported and turned to facilitate drainage. For an unconscious patient, use side-lying positioning unless the airway/critical-care plan specifies otherwise.',
        'If dentures or other removable oral appliances are present, remove them gently when appropriate, place them in a labelled container, and clean them separately with a denture brush and approved cleanser. Do not use ordinary toothpaste on dentures unless the appliance manufacturer specifically permits it.',
        'For a patient able to participate, apply an appropriate amount of toothpaste to a soft toothbrush. Brush all tooth surfaces systematically, including along the gumline and chewing surfaces, then gently clean the tongue. Support the patient’s hand or complete the brushing only to the extent assistance is needed.',
        'For a dependent patient who cannot reliably swallow or spit, use the locally approved suction toothbrush method and small controlled amounts of product. Brush accessible tooth surfaces and the tongue gently while removing saliva, loosened debris and toothpaste with suction according to staff training and device instructions.',
        'Clean the gums, cheeks, palate and tongue gently where indicated, including for an edentulous patient. Use oral swabs for targeted cleansing or comfort only; do not use swabs as a replacement for mechanical toothbrushing when brushing is possible.',
        'Allow a patient who can safely rinse and spit to rinse and expectorate into the basin. For a patient who cannot spit, do not pour water or mouthwash into the mouth; remove residual product and secretions using the approved suction method.',
        'Apply an appropriate oral moisturiser and lip moisturiser when indicated by the care plan. Avoid introducing unprescribed antiseptic or medicated products.',
        'Rinse dentures or removable appliances as directed by their product instructions and the local care plan; reinsert only when safe and appropriate. Otherwise store them in the labelled container.',
        'Make the patient comfortable, dispose of single-use items safely, clean and store reusable equipment according to local infection-prevention policy, and leave the patient’s labelled oral-care supplies clean and dry.'
      ],
      safetyPrecautions: [
        'Never pour fluid, rinse or mouthwash into the mouth of an unconscious patient or anyone unable to swallow and spit reliably.',
        'Use suction-assisted oral care only when indicated, with suitable equipment and by staff trained and authorized under local policy. Oral care is not a reason to perform untrained deep oropharyngeal suction.',
        'Do not force the mouth open, insert fingers blindly, or use an improvised mouth prop. Stop and obtain appropriate assistance if the mouth cannot be opened safely.',
        'Use gentle technique and stop if the patient develops distress, choking, persistent coughing, breathing difficulty, significant bleeding or other acute deterioration; follow the local escalation pathway.',
        'Protect endotracheal tubes, tracheostomy devices, fixation systems and other airway equipment. Ventilated-patient oral care must follow the separate critical-care airway and oral-care bundle.',
        'Do not treat oral swabs as a substitute for toothbrushing. Do not use chlorhexidine or other medicated rinses routinely unless prescribed or required by an approved local protocol.',
        'Escalate significant oral pain, ulceration, bleeding, suspected infection, loose teeth, poorly fitting dentures or persistent swallowing difficulty for appropriate clinical or dental review.'
      ]
    },
    evidenceClaims: [{ id: 'B032-C01', claim: 'Routine adult oral hygiene must be adapted to the person’s ability to swallow and expectorate; dependent patients at aspiration risk require a distinct, locally approved technique and suction equipment where indicated.', sourceIds: ['cdc-oral-health-healthcare-toolkit-2024','baccn-adult-critical-care-oral-care-consensus-2021','ghc-mouthcare-policy-2025','rcn-adult-mouth-care-support-2025'], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [
      { id: 'B032-CONFLICT-01', topic: 'Patient positioning and aspiration-risk pathway', sources: ['cdc-oral-health-healthcare-toolkit-2024','ghc-mouthcare-policy-2025'], resolution: 'Upright positioning is appropriate for patients who can safely rinse and spit; dependent patients may require upright or side-lying positioning. Unconscious and ventilated patients require a distinct airway-aware local pathway.', blocksPublication: true },
      { id: 'B032-CONFLICT-02', topic: 'Products, frequency and medicated mouth rinses', sources: ['cdc-oral-health-healthcare-toolkit-2024','baccn-adult-critical-care-oral-care-consensus-2021'], resolution: 'Do not hard-code a universal frequency, toothpaste formulation, mouthwash, chlorhexidine use or moisturiser. Follow the individual oral-care plan, product instructions and facility policy; evidence for routine chlorhexidine in adult critical care is inconsistent.', blocksPublication: true },
      { id: 'B032-CONFLICT-03', topic: 'Suction and ventilated-patient oral care', sources: ['baccn-adult-critical-care-oral-care-consensus-2021','ghc-mouthcare-policy-2025','aacn-endotracheal-tube-care-procedure'], resolution: 'Suction-assisted oral care requires suitable equipment and staff competency. Endotracheal/tracheostomy care and ventilator-associated pneumonia bundles remain a separate critical-care pathway.', blocksPublication: true }
    ],
    proposedSections: ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video'],
    videoCandidateIds: ['wistech-openrn-oral-care-b032','sweta-unconscious-mouth-care-b032','umanitoba-dependent-mouthcare-series-b032','harmon-mouthcare-partial-bath-b031-b032'],
    releaseRequirements: ['Country and subnational scope verified', 'Facility policy and device/product IFUs confirmed', 'Qualified clinical reviewer recorded', 'Direct-observation competency checklist approved', 'Practical video reviewed in full and rights/accessibility cleared', 'Governed facility profile active']
  },
  {
    id: 'B-033',
    title: 'Adult perineal hygiene care',
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Explain the purpose and indications for adult external perineal hygiene.","Select appropriate equipment and cleansing products for external genital and perineal care.","Perform anatomy-specific external hygiene while maintaining dignity and preventing cross-contamination.","Apply safety precautions for fragile skin, incontinence and removable foreskin."],
    workingDraft: {
      purpose: 'Maintain cleanliness and comfort of the external genital, perineal and perianal skin; remove urine, faeces, sweat and other soiling; reduce moisture-associated skin irritation; and support dignity for adults who need assistance with intimate hygiene.',
      indications: ['Routine external perineal hygiene as part of personal care.', 'After urinary or faecal incontinence or visible soiling.', 'When illness, reduced mobility, disability or fatigue limits independent cleansing.', 'When assistance is required to cleanse external genital or perianal skin without performing catheter insertion, internal vaginal cleansing or wound treatment.'],
      equipment: [
        'Clean gloves and task-appropriate PPE; hand-hygiene supplies.',
        'Disposable perineal wipes or soft disposable washcloths with a locally approved gentle cleanser; use a separate clean wipe/cloth for each stroke or area.',
        'Warm water and a basin only when required by the selected cleansing product and local policy.',
        'Waterproof bed protector or absorbent pad, bath blanket/towel and clean dry towel.',
        'Waste bag and soiled-linen receptacle.',
        'Patient-specific barrier product only when indicated by the care plan and approved for the intended skin area.'
      ],
      steps: [
        'Explain the procedure, obtain consent, ask about preferences and any chaperone preference, and encourage the patient to complete any parts of the care independently. Use respectful, anatomy-appropriate language and preserve privacy.',
        'Prepare the approved cleanser and supplies. Choose a product compatible with the patient’s skin and local policy; do not assume that soap, antiseptic, wipes or a barrier product is suitable for every patient.',
        'Perform hand hygiene, apply clean gloves and other task-appropriate PPE, place a waterproof pad beneath the perineal area, and position the patient safely. Keep the patient covered and expose only the area being cleaned.',
        'If urine or faeces is present, remove gross soiling gently with a disposable wipe. Discard the used wipe immediately; do not use it again on another area.',
        'Clean the external genital area first, working from the least contaminated area toward the more contaminated area. Use a fresh wipe or clean portion of the cloth for every stroke; do not wipe back and forth.',
        'For a patient with a vulva, gently separate the labia only as needed to clean the external folds. Wipe from the front toward the anus using a single clean stroke each time. Clean the external vulval folds and perineal skin only; do not insert wipes, cloths or cleanser into the vagina.',
        'For a patient with a penis, gently retract the foreskin only if it moves easily and without pain. Clean the glans starting at the urethral opening and moving outward with a fresh part of the wipe/cloth for each stroke. Rinse if the cleanser requires rinsing, dry gently, and immediately return the foreskin to its normal position. If the foreskin does not retract easily, do not force it.',
        'Clean the penile shaft, scrotum and surrounding skin folds gently, lifting the scrotum only as needed to reach the folds. Use fresh wipe/cloth surfaces and avoid vigorous rubbing.',
        'Clean the groin folds and inner thighs using fresh wipes/cloths. Keep the genital and perineal area separate from the anal area; change gloves and perform hand hygiene if they become contaminated or the task sequence requires it under local policy.',
        'Assist the patient to turn onto the side if needed. Using a new wipe/clean cloth, cleanse the buttocks and perianal area last, moving from the genital/perineal area toward the anus and using a clean surface for each stroke.',
        'Rinse away cleanser if required by the product instructions. Pat the area dry gently, paying attention to skin folds; do not rub fragile or irritated skin.',
        'Apply a thin layer of an approved barrier product only when indicated by the patient-specific plan and product instructions. Re-cover and reposition the patient comfortably, dispose of used supplies and linen appropriately, remove gloves and perform hand hygiene.'
      ],
      safetyPrecautions: [
        'This procedure covers external hygiene only. Do not douche, insert products into the vagina, or perform internal genital cleansing.',
        'Use a clean wipe/cloth surface for every stroke, work from less contaminated to more contaminated areas, and cleanse the anal area last. Never reuse a soiled wipe or wipe back and forth.',
        'Do not forcibly retract a foreskin. If it is retracted for cleaning, return it to its normal position immediately after cleaning and drying to reduce the risk of paraphimosis.',
        'Do not tug, disconnect, flush or manipulate an indwelling urinary catheter during routine perineal hygiene. Catheter insertion, removal, meatal care and catheter-system maintenance are separate procedures governed by local policy.',
        'Avoid vigorous friction, harsh or perfumed cleansers and unprescribed antiseptics. Follow the product instructions and local policy for rinse-off versus no-rinse products.',
        'Use barrier products only when indicated and ensure the selected product is appropriate for the intended skin area. Do not apply products to mucosa unless specifically approved for that use.',
        'Stop if the patient withdraws consent, experiences significant pain or distress, or if bleeding, ulceration, severe skin breakdown or other unexpected findings require a different clinical pathway.',
        'Escalate significant rash, persistent redness or discolouration, skin breakdown, discharge, swelling, bleeding, severe pain, suspected infection or safeguarding concerns according to local policy.'
      ]
    },
    evidenceClaims: [{ id: 'B033-C01', claim: 'Routine adult perineal hygiene is external cleansing only; it must preserve privacy and consent, use clean one-direction strokes from less contaminated to more contaminated areas, and remain separate from catheter-specific and internal genital procedures.', sourceIds: ['openstax-perineal-care-clinical-nursing-skills','nhghealth-iad-perineal-skin-care-2026','who-standard-precautions-2022','nmc-standards-proficiency-nurses-2024'], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [
      { id: 'B033-CONFLICT-01', topic: 'Cleansing products and rinse requirements', sources: ['nhghealth-iad-perineal-skin-care-2026','perineal-skin-cleanser-evidence-review-2019'], resolution: 'Gentle no-rinse or rinse-off cleansers, soap-and-water approaches and product availability vary. Do not prescribe a universal cleanser, water temperature, frequency or rinse method; follow local policy and product IFU.', blocksPublication: true },
      { id: 'B033-CONFLICT-02', topic: 'Anatomy-specific technique and foreskin care', sources: ['openstax-perineal-care-clinical-nursing-skills','wistech-openrn-perineal-female-video-2023','wistech-openrn-perineal-male-video-2023'], resolution: 'Vulval and penile/scrotal external care require distinct steps. Do not assume gender from anatomy or anatomy from gender; tailor language, consent and technique to the individual. Foreskin must not be forcibly retracted and must be returned after cleaning.', blocksPublication: true },
      { id: 'B033-CONFLICT-03', topic: 'Catheter, wound and postpartum care boundaries', sources: ['rcn-catheter-care-2025','openstax-perineal-care-clinical-nursing-skills'], resolution: 'Routine perineal hygiene does not include catheter insertion/removal, catheter-system manipulation, internal vaginal cleansing, postpartum perineal wound care, genital surgery wound care or treatment of established lesions. Refer to the relevant separate pathway.', blocksPublication: true }
    ],
    proposedSections: ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video'],
    videoCandidateIds: ['wistech-openrn-perineal-female-b033','wistech-openrn-perineal-male-b033','cal-ace-perineal-care-female-b033'],
    releaseRequirements: ['Country and subnational scope verified', 'Facility policy and device/product IFUs confirmed', 'Qualified clinical reviewer recorded', 'Direct-observation competency checklist approved', 'Practical video reviewed in full and rights/accessibility cleared', 'Governed facility profile active']
  },
  {
    id: 'B-034',
    title: 'Basic wound assessment and documentation',
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Explain the purpose and indications for assessing an existing wound.","Gather appropriate equipment and use the locally approved wound-assessment framework.","Describe wound-bed tissue, exudate, edges, surrounding skin, size and patient symptoms objectively.","Record findings and recognize changes that require escalation without diagnosing beyond competence."],
    workingDraft: {
      purpose: 'Provide a consistent, objective description of an existing wound and surrounding skin to support continuity of care, recognize deterioration and communicate findings to the responsible clinical team.',
      indications: ['An existing wound requires initial or scheduled reassessment under the care plan.', 'A wound is newly identified and requires an objective baseline description.', 'A change in wound appearance, exudate, pain or surrounding skin needs prompt reassessment.', 'A wound is exposed during a separately authorized dressing procedure and the assessment is within the practitioner’s competence.'],
      equipment: ['Hand-hygiene supplies and task-appropriate PPE, including clean gloves and apron/gown when contact or splash risk requires it.', 'Adequate lighting and positioning aids to view the wound without avoidable pain or tissue trauma.', 'The locally approved wound assessment chart or electronic record and approved terminology/framework (for example, TIME where adopted).', 'A clean, single-use wound measuring ruler or approved measuring guide; use the facility-approved method for length and width.', 'A disposable camera/device only where wound photography is authorized, patient consent is obtained, and approved secure storage is available.', 'A pain assessment tool if required by the local wound assessment pathway.'],
      steps: [
        'Explain the wound assessment, obtain consent, preserve privacy and ask about pain or discomfort before touching or repositioning the patient.',
        'Prepare the approved assessment form/framework, measuring guide, lighting and other required equipment. Use the same locally approved measurement method for comparison over time.',
        'Perform hand hygiene, apply task-appropriate PPE and position the patient so the wound can be viewed safely. Expose only the area required and maintain dignity.',
        'If a dressing is still in place, do not remove it solely for this assessment unless removal is separately authorized under the wound-care plan. Record relevant visible dressing observations and assess the wound when it is appropriately exposed.',
        'Identify and record the anatomical site, side and wound number. Record the known wound type or cause from the established clinical history; do not diagnose aetiology from appearance alone.',
        'Inspect the wound bed and describe visible tissue using local terminology, such as granulation, epithelialization, slough or eschar/necrotic tissue. Record observed characteristics objectively; do not estimate tissue percentages unless the approved framework requires and supports it.',
        'Describe exudate using the local chart, including amount, type/consistency and colour. Record any odour objectively and in the context of the full assessment rather than treating odour alone as proof of infection.',
        'Observe wound edges and margins, including whether they are attached, rolled, separated or advancing, using the terminology in the local assessment framework.',
        'Measure length and width using the approved method and orientation, without stretching or traumatizing the wound. Measure depth or document undermining/tunnelling only when clinically indicated, within training and scope, and using the approved technique; do not probe a wound simply to obtain a measurement.',
        'Inspect the surrounding skin for colour/discolouration, moisture, maceration, dryness, temperature, firmness, swelling, tenderness and integrity. In darker skin tones, do not rely on visible redness alone; include temperature, texture, firmness and patient-reported pain or tenderness.',
        'Ask about and record wound-related pain and other relevant symptoms using the locally approved tool. Note changes reported by the patient and any effect on comfort or function.',
        'Take a wound photograph only when permitted by local policy and after obtaining the required consent. Use the approved device and secure record system; include a scale only if the local photography protocol requires it.',
        'Record objective findings in the approved wound chart, compare with previous findings where available, and communicate significant deterioration or unexpected findings promptly through the local escalation pathway.'
      ],
      safetyPrecautions: [
        'This procedure is limited to observation, measurement within competence and documentation. It does not authorize debridement, probing, irrigation, swabbing for culture, packing, dressing selection or independent treatment planning.',
        'Do not remove an intact dressing solely to perform this assessment unless the wound-care plan and local policy authorize it.',
        'Do not insert a ruler, probe or applicator into a wound, tunnel or undermined area unless specifically trained, authorized and following an approved procedure.',
        'Do not diagnose infection, wound aetiology or pressure-injury stage from one sign or from appearance alone. Use the approved framework and escalate uncertainty.',
        'Use standard precautions and PPE appropriate to anticipated contact with wound fluid. Dispose of contaminated materials safely and perform hand hygiene.',
        'Avoid unnecessary handling or pressure on fragile tissue. Stop if assessment causes significant pain, bleeding or distress and seek appropriate clinical support.',
        'Obtain consent and follow privacy/data-protection policy before taking or storing wound photographs. Do not use personal devices or unsecured messaging.',
        'Escalate rapidly worsening wounds, spreading inflammation, purulent drainage with systemic symptoms, uncontrolled bleeding, severe or disproportionate pain, tissue necrosis, wound dehiscence, exposed deep structures or systemic deterioration urgently according to local policy.'
      ]
    },
    evidenceClaims: [
      { id: 'B034-C01', claim: 'This Basic procedure is limited to observation and documentation of an existing wound; it excludes aetiology diagnosis, debridement, probing, tissue sampling and independent treatment planning.', sourceIds: ['wounds-canada-bpr-2025','bjn-wound-assessment-documentation-2025','openrn-wound-assessment-nursing-skills-2023'], status: 'evidence_mapped_local_review_required' },
      { id: 'B034-C02', claim: 'A structured wound assessment should document relevant wound-bed tissue, infection/inflammation indicators, moisture/exudate, wound edges, surrounding skin, measurements and patient symptoms using the locally approved framework and terminology.', sourceIds: ['bjn-wound-assessment-documentation-2025','openrn-wound-assessment-nursing-skills-2023','rcn-wound-assessment-time-tool-2026'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [
      { id: 'B034-CONFLICT-01', topic: 'Assessment framework and wound terminology', sources: ['wounds-canada-bpr-2025','bjn-wound-assessment-documentation-2025','rcn-wound-assessment-time-tool-2026'], resolution: 'TIME, MEASURE and other frameworks are not interchangeable. Use the locally approved framework and terminology; do not hard-code a single framework internationally.', blocksPublication: true },
      { id: 'B034-CONFLICT-02', topic: 'Wound measurement and depth/undermining', sources: ['openrn-wound-assessment-nursing-skills-2023','bjn-wound-assessment-documentation-2025'], resolution: 'Measurement orientation, ruler type, depth/undermining technique and documentation fields vary. Do not probe or measure beyond training, scope and the local protocol.', blocksPublication: true },
      { id: 'B034-CONFLICT-03', topic: 'Photography, pressure injury staging and escalation thresholds', sources: ['wounds-canada-bpr-2025','npiap-epuap-pppia-international-guideline-2025'], resolution: 'Consent, secure photography, pressure-injury classification and escalation thresholds are jurisdiction/facility specific. B-034 does not replace a pressure-injury assessment or staging procedure.', blocksPublication: true }
    ],
    proposedSections: ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video'],
    videoCandidateIds: ['rcn-simple-wound-assessment-b034','lecturio-wound-assessment-practical-b034'],
    releaseRequirements: ['Country and subnational scope and documentation framework verified', 'Facility wound-assessment policy and terminology confirmed', 'Qualified wound-care reviewer recorded', 'Direct-observation competency checklist approved for observation/documentation only', 'Practical video reviewed in full; treatment-selection content excluded unless separately authorized; rights/accessibility cleared', 'Governed facility profile active']
  },
  {
    id: 'B-035',
    title: 'Simple wound dressing change',
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Explain the purpose and indications for a simple wound dressing change.","Gather equipment specified in the wound-care plan and product instructions.","Perform a simple dressing change using the facility-approved aseptic approach.","Recognize unexpected wound changes and stop or escalate when the wound is outside the simple-wound pathway."],
    workingDraft: {
      purpose: 'Replace a prescribed dressing on an uncomplicated wound to protect the wound, manage exudate and maintain the wound environment specified in the approved care plan.',
      indications: ['A simple, uncomplicated wound has a current dressing-change plan and the change is due under that plan.', 'The prescribed dressing is loose, displaced, wet, contaminated or saturated and requires replacement under local policy.', 'The wound-care plan directs a dressing replacement after an authorized wound assessment or other care episode.'],
      equipment: [
        'Hand-hygiene supplies and task-appropriate PPE, including apron/gown and eye/face protection when splash risk requires it.',
        'Wound dressing pack or approved clean/sterile field supplies, with sterile gloves or forceps as required by the local ANTT policy.',
        'The exact prescribed dressing and securement materials specified in the wound-care plan and manufacturer instructions.',
        'The prescribed wound cleansing solution or fluid, and sterile gauze/swabs where required by the plan.',
        'Waste bag, soiled-linen receptacle and protective bed sheet/pad.',
        'Approved documentation chart and dressing label if required by local policy.'
      ],
      steps: [
        'Confirm the current wound-care plan, the prescribed dressing and cleansing method, and that the wound is within the facility definition of a simple wound. If the plan is absent, unclear or outside your competence, stop and obtain review before proceeding.',
        'Explain the dressing change, obtain consent, preserve privacy and ask about pain or discomfort. Provide prescribed analgesia in advance when directed by the care plan.',
        'Gather the specified equipment and prepare a clean work surface. Check the dressing packaging, product integrity, expiry date and manufacturer instructions.',
        'Perform hand hygiene, apply task-appropriate PPE and position the patient comfortably. Protect clothing and bedding and expose only the wound area.',
        'Put on clean gloves and gently remove the existing dressing, supporting the surrounding skin while releasing adhesive. If the dressing adheres to the wound, moisten it with the prescribed solution and allow it to release; do not pull it away forcibly.',
        'Observe the removed dressing and exposed wound for unexpected bleeding, increased exudate, new odour, wound separation or other deterioration. If an unexpected finding makes the wound unsuitable for the simple pathway, stop and escalate rather than continuing with a routine dressing change.',
        'Dispose of the old dressing safely, remove gloves and perform hand hygiene. Prepare the wound-care pack and field using the facility-approved ANTT/aseptic approach, protecting key parts and key sites.',
        'Apply the gloves or use sterile forceps required by the local technique. Cleanse the wound only with the solution and method specified in the wound-care plan and product instructions, using a fresh sterile swab/gauze for each stroke and the locally approved clean-to-less-clean sequence.',
        'Allow the surrounding skin to dry as required by the cleansing product and dressing instructions. Avoid unnecessary friction or touching the wound bed and protected key parts.',
        'Apply the exact prescribed dressing without stretching or contaminating its wound-contact surface. Do not substitute a different dressing or add topical products unless the care plan authorizes it.',
        'Secure the dressing using the approved method without excessive tension or constriction. Label the dressing with date/time/initials only if required by local policy.',
        'Dispose of used materials, clean reusable equipment and the work surface as required, remove PPE and perform hand hygiene. Re-cover the patient, ensure comfort and communicate any unexpected findings promptly.'
      ],
      safetyPrecautions: [
        'This procedure is for simple wounds with a current approved dressing plan only. Complex, deep/cavity, infected, dehisced, burn, diabetic-foot, pressure-injury, surgical-complication, drain-site and negative-pressure wounds require their own governed pathway.',
        'Do not debride, probe, pack, irrigate, swab for culture, apply compression or select/alter advanced dressings as part of this basic procedure.',
        'Do not use wet-to-dry packing or any cavity packing. Packing/cavity care is outside B-035.',
        'Follow the prescribed cleansing solution, dressing product and manufacturer instructions. Do not impose a universal saline, tap-water, antiseptic, dressing type or change interval.',
        'Maintain the facility-approved ANTT/aseptic approach. Protect key parts and key sites; change gloves and perform hand hygiene at the required points in the local procedure.',
        'Do not force an adherent dressing off the wound. Use only the prescribed method to loosen it and seek review if removal remains difficult or causes bleeding/pain.',
        'Stop and escalate if there is unexpected bleeding, wound dehiscence, spreading inflammation, purulent drainage with systemic symptoms, severe or disproportionate pain, necrosis, exposed deep structures or other significant deterioration.',
        'Do not continue if the wound does not meet the locally approved simple-wound criteria or if the dressing order/product instructions conflict.'
      ]
    },
    evidenceClaims: [{ id: 'B035-C01', claim: 'A simple dressing change must follow the current wound-care plan, facility-approved ANTT/aseptic approach and exact dressing/cleansing product instructions; pack-opening videos alone are not complete dressing-change competencies.', sourceIds: ['antt-clinical-practice-framework-2024','iwii-international-wound-cleansing-consensus-2025','wounds-canada-bpr-2025','openrn-simple-dressing-change-nursing-skills-2023'], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [
      { id: 'B035-CONFLICT-01', topic: 'Simple-wound eligibility and exclusion criteria', sources: ['wounds-canada-bpr-2025','iwii-international-wound-cleansing-consensus-2025'], resolution: 'Eligibility is facility-defined. Complex/cavity/NPWT/burn/diabetic-foot/pressure-injury/dehisced wounds are excluded from this basic procedure unless separately governed and competency-validated.', blocksPublication: true },
      { id: 'B035-CONFLICT-02', topic: 'Cleansing solution, dressing product and change interval', sources: ['iwii-international-wound-cleansing-consensus-2025','openrn-simple-dressing-change-nursing-skills-2023'], resolution: 'Cleansing fluid, dressing selection, securement and change interval depend on the wound plan, local formulary and exact product IFU. No universal product or interval is prescribed.', blocksPublication: true },
      { id: 'B035-CONFLICT-03', topic: 'Aseptic technique and packing boundaries', sources: ['antt-clinical-practice-framework-2024','openrn-simple-dressing-change-nursing-skills-2023'], resolution: 'ANTT approach and glove/forceps use depend on local policy and wound type. Packing, debridement, irrigation and cavity care remain outside B-035.', blocksPublication: true }
    ],
    proposedSections: ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video'],
    videoCandidateIds: ['leveluprn-sterile-dressing-change-b035','sage-anttt-dressing-pack-b034-b035'],
    releaseRequirements: ['Country and subnational scope verified', 'Facility policy and device/product IFUs confirmed', 'Qualified clinical reviewer recorded', 'Direct-observation competency checklist approved', 'Practical video reviewed in full and rights/accessibility cleared', 'Governed facility profile active']
  },
  {
    id: 'B-036',
    title: 'Application of a basic protective bandage',
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Explain the purpose and indications for a basic protective soft bandage.","Select the approved non-compressive bandage product and equipment.","Apply a protective bandage using the facility-approved low-tension technique.","Recognize signs of constriction or impaired distal circulation and respond promptly."],
    workingDraft: {
      purpose: 'Secure and protect an already applied dressing when adhesive retention is unsuitable, while maintaining comfort and avoiding constriction. This is a non-compressive protective bandage only.',
      indications: ['A prescribed dressing needs additional retention because adhesive products are unsuitable or poorly tolerated.', 'A dressing requires light protective support under an approved wound-care plan.', 'A local protocol specifically authorizes a soft protective bandage for the stated site and purpose.'],
      equipment: ['The exact approved soft protective bandage in the correct width and length for the site.', 'Approved bandage clips or tape for securement; avoid products that may injure fragile skin.', 'Scissors if required by the product instructions.', 'The prescribed dressing already applied and dry.', 'Hand-hygiene supplies and task-appropriate gloves/PPE.'],
      steps: [
        'Confirm the care plan states a non-compressive protective bandage and identifies the site and product. If the intention is to manage oedema, venous disease, lymphoedema, injury immobilization or fracture support, stop; those require a separate authorized pathway.',
        'Explain the procedure, obtain consent, preserve privacy and ask about pain, discomfort, allergies or previous problems with bandages.',
        'Prepare the approved bandage and securement materials. Check the product size, integrity, expiry date and manufacturer instructions.',
        'Inspect the skin and the dressing area. For limb bandaging, check and record baseline distal circulation, sensation, movement, pain and other observations required by local policy. Do not proceed if there are concerning baseline findings; obtain clinical review.',
        'Perform hand hygiene and apply task-appropriate PPE. Ensure the prescribed dressing is correctly positioned and secure before applying the protective bandage.',
        'Support the limb or body part in a comfortable neutral position. Keep the patient relaxed and avoid pulling the limb into an unnatural position.',
        'Apply the bandage using the site-specific method taught and approved by the facility. Keep tension minimal and even; do not stretch the bandage beyond the manufacturer’s instructions.',
        'Continue in smooth, overlapping turns according to the product instructions and local competency method. Avoid wrinkles, folds, focal pressure and unnecessary layers, especially over bony prominences.',
        'Keep fingers or toes visible when clinically appropriate so colour, warmth, movement and swelling can be observed. Do not cover distal digits if the care plan requires ongoing observation.',
        'Secure the bandage with the approved clips or tape without tightening the final turn. Do not place clips or adhesive over fragile skin, wound sites or areas that may cause pressure.',
        'Recheck distal circulation, sensation, movement and pain as required by local policy, and ask the patient whether the bandage feels comfortable. Compare with the baseline observations.',
        'Confirm the dressing remains covered and the bandage is secure without constriction. Make the patient comfortable, dispose of waste safely, remove PPE and perform hand hygiene. Record the bandage applied and any required observations in the approved record.'
      ],
      safetyPrecautions: [
        'This is a non-compressive protective bandage. It must not be used to treat oedema, venous disease, lymphoedema or vascular conditions and does not authorize compression therapy.',
        'Do not use this procedure for splinting, fracture immobilization, joint stabilization or acute injury management.',
        'Never apply excessive tension or use the bandage to create compression. Do not add layers or increase tension to compensate for a poorly fitting dressing.',
        'Do not proceed if baseline distal circulation, sensation, movement or skin findings are concerning. Seek appropriate clinical review.',
        'Stop and respond promptly if new pain, numbness, tingling, coolness, pallor, cyanosis, swelling or reduced movement occurs after application. Loosen/remove the bandage only as directed by the local emergency protocol and obtain urgent review.',
        'Avoid wrinkles, folds and pressure over bony prominences, fragile skin, wounds and medical devices.',
        'Use only the product and application method approved by the facility and follow the manufacturer instructions. Do not apply a universal overlap percentage, pressure or tension rule.',
        'If the bandage slips, becomes wet/soiled, damages the skin or causes discomfort, seek review and replace it according to the care plan.'
      ]
    },
    evidenceClaims: [
      { id: 'B036-C01', claim: 'A basic protective soft bandage may be used to secure a dressing when adhesive products are unsuitable, but indication, material, technique and monitoring require local wound-care policy and product instructions.', sourceIds: ['wounds-canada-bpr-2025','rcn-soft-bandaging-guidance-2026','nmc-standards-proficiency-nurses-2024'], status: 'evidence_mapped_local_review_required' },
      { id: 'B036-C02', claim: 'Soft protective bandaging is distinct from compression therapy and immobilization; do not infer compression pressure, multilayer technique, vascular assessment criteria or authority to manage oedema from a basic bandaging demonstration.', sourceIds: ['rcn-soft-bandaging-guidance-2026','wounds-canada-bpr-2025','nmc-standards-proficiency-nurses-2024'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [
      { id: 'B036-CONFLICT-01', topic: 'Bandage product, tension and application method', sources: ['rcn-soft-bandaging-guidance-2026','wounds-canada-bpr-2025'], resolution: 'Product type, overlap, application sequence and securement are product- and facility-specific. Do not hard-code pressure, stretch or overlap ratios.', blocksPublication: true },
      { id: 'B036-CONFLICT-02', topic: 'Distal circulation monitoring and escalation', sources: ['rcn-soft-bandaging-guidance-2026','nmc-standards-proficiency-nurses-2024'], resolution: 'Baseline and post-application neurovascular observations and thresholds vary by site and local protocol. The basic protective bandage is not a compression or vascular-management procedure.', blocksPublication: true },
      { id: 'B036-CONFLICT-03', topic: 'Compression and immobilization boundaries', sources: ['rcn-soft-bandaging-guidance-2026','wounds-canada-bpr-2025'], resolution: 'Compression therapy, oedema management, splinting, fracture care and immobilization require separate clinical assessment, training and authorization.', blocksPublication: true }
    ],
    proposedSections: ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video'],
    videoCandidateIds: ['rcn-safe-soft-bandaging-b036'],
    releaseRequirements: ['Country and subnational scope and bandage type/indication verified', 'Facility wound-care and lower-limb assessment policy confirmed', 'Qualified wound-care reviewer recorded', 'Direct-observation competency checklist approved for non-compressive soft bandaging only', 'Practical video reviewed in full; compression therapy and oedema-management indications excluded unless separately authorized; rights/accessibility cleared', 'Governed facility profile active']
  },
  {
    id: 'B-037',
    title: 'Repositioning and moving a patient in bed using approved aids',
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.2-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Explain the purpose and indications for assisted in-bed repositioning.", "Select the patient-specific handling plan, approved aid and required staff.", "Reposition the patient while reducing friction, shear and avoidable staff strain.", "Reassess comfort, alignment, skin and attached devices after movement."],
    workingDraft: {
      purpose: 'Reposition an adult who needs assistance to move up or across the bed, turn, or settle into a prescribed side-lying position. Appropriate aids and the patient’s own ability are used to reduce friction, shear, discomfort and staff injury.',
      indications: ['The patient cannot independently achieve a comfortable or clinically prescribed position.', 'The patient needs assistance moving up or across the bed or turning for comfort, hygiene, care or pressure redistribution.', 'The current handling plan specifically authorizes the required technique, equipment and staffing.'],
      equipment: ['The patient-specific moving and handling plan and any prescribed positioning plan.', 'The approved slide sheet, friction-reducing repositioning aid, powered repositioning device or other aid specified by the plan.', 'Pillows or approved positioning supports required for the prescribed final position.', 'Bed controls and brakes; a second staff member or additional trained team members as specified by the plan.', 'Hand-hygiene supplies and task-appropriate PPE.'],
      steps: [
        'Check the current handling and positioning plan. Confirm the intended movement, the patient’s ability to participate, required staff numbers, approved aid, weight/capacity limits and any precautions. Do not guess the technique or staffing level.',
        'Explain the movement, obtain consent and agree on a simple communication cue. Ask about pain, fear, dizziness, breathlessness or previous difficulty with repositioning.',
        'Check for conditions requiring a specialist pathway, including unstable spinal or pelvic injury, unstable trauma, traction, recent complex surgery, unstable fractures, or other movement restrictions. Stop and obtain the responsible clinical team’s direction if the plan is absent, unclear or unsuitable.',
        'Prepare the bed space. Apply bed brakes, remove obstacles, arrange adequate space for all staff and set the bed to a safe working height. Adjust the bed position only as permitted by the patient’s clinical condition and handling plan.',
        'Perform hand hygiene and use task-appropriate PPE. Check the approved aid is clean, intact, correctly sized and within its stated safe working capacity. Do not use a damaged, unsuitable or unapproved sheet or device.',
        'Before movement, check the position and slack of oxygen tubing, IV lines, drains, catheters and other attachments. Ensure they have enough safe slack and are supported; do not disconnect or pull them to gain movement.',
        'Position staff and equipment according to the device instructions and local competency. Explain the sequence and assign one person to lead the count and monitor the patient and attached devices.',
        'Encourage the patient to do as much of the movement as they can safely manage. Use the approved friction-reducing aid or powered device exactly as trained. Slide or reposition using the device’s intended method; do not manually lift or drag the patient as a substitute for missing equipment or staff.',
        'For a turn or side-lying position, use the specific approved turning method and positioning supports in the care plan. Protect the head, limbs, vulnerable skin and medical devices throughout; do not force a joint or body part beyond comfortable movement.',
        'Move smoothly on the agreed cue. Stop immediately if the patient reports pain, distress, breathlessness, dizziness or new symptoms, or if a line, drain, catheter, skin area or device becomes trapped or under tension.',
        'Once the patient is in the intended position, align the body comfortably and apply the prescribed supports. Check that no limb is trapped, no device is kinked or pulled, and pressure is not concentrated on a vulnerable area.',
        'Remove the slide sheet or handling aid after the movement unless that specific product is designed and approved to remain in place. Never leave a low-friction sheet beneath the patient by default.',
        'Reassess comfort, pain, breathing, body alignment, skin and attached devices. Ensure the bed is returned to the prescribed safe position, required rails are managed according to the individualized plan, and the call bell and personal items are accessible.',
        'Dispose of or clean reusable equipment according to infection-prevention policy, make the patient comfortable, perform hand hygiene and record the repositioning and any concerns as required by local policy.'
      ],
      safetyPrecautions: [
        'Follow the current individualized handling plan, device instructions for use, local policy and competency limits. Required staff numbers and equipment depend on the patient, movement, device and facility assessment.',
        'Do not use this routine procedure for unstable spinal or pelvic injury, unstable trauma, traction, unstable fractures, complex post-operative restrictions or other specialist handling pathways.',
        'Do not improvise with ordinary bed linen, an unsuitable draw sheet, a damaged slide sheet or a device that is not approved for the movement or patient size.',
        'Never use manual lifting or dragging as a workaround when the required aid or staff are unavailable. Pause and obtain the appropriate equipment and assistance.',
        'Use friction-reducing equipment to limit shear. Protect the head, heels, bony prominences, fragile skin, wounds and medical devices during the movement.',
        'Check all attached lines, drains, catheters and oxygen equipment before, during and after movement. Do not disconnect, clamp, pull or reposition a device unless authorized under its separate procedure.',
        'Remove low-friction aids after use unless the manufacturer specifically designs the product to remain under the patient. Leaving a slide sheet in place can create sliding or pressure risks.',
        'Stop for new pain, distress, breathlessness, dizziness, skin injury, loss of balance, device displacement or any unexpected resistance. Return the patient to a safe position if possible and seek clinical review.',
        'Do not prescribe a universal turning frequency, angle, staffing number or technique in this procedure. Follow the individualized care plan and local pressure-injury prevention and safe-handling policies.'
      ]
    },
    evidenceClaims: [
      { id: 'B037-C01', claim: 'Use an individualized patient-handling plan to select the movement, aid and staffing; do not substitute manual lifting or dragging when equipment or assistance is unavailable.', sourceIds: ['osha-safe-patient-handling-healthcare','osha-patient-handling-equipment-hospitals','international-guideline-repositioning-2025'], status: 'evidence_mapped_local_review_required' },
      { id: 'B037-C02', claim: 'Friction-reducing equipment and trained techniques can reduce friction, shear and caregiver effort during repositioning; equipment selection, safe capacity and local staffing rules remain device- and facility-specific.', sourceIds: ['international-guideline-repositioning-2025','who-gate-assistive-technology-handbook-2024','osha-patient-handling-equipment-hospitals'], status: 'evidence_mapped_local_review_required' },
      { id: 'B037-C03', claim: 'Remove slide sheets after use unless the specific product is designed to remain in place; leaving a low-friction aid beneath the patient can create sliding and pressure-related risks.', sourceIds: ['international-guideline-repositioning-2025','osha-patient-handling-equipment-hospitals'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [
      { id: 'B037-CONFLICT-01', topic: 'Patient-specific movement plan, contraindications and staffing', sources: ['osha-safe-patient-handling-healthcare','osha-patient-handling-equipment-hospitals'], resolution: 'Movement restrictions, staff numbers, escalation and permitted techniques must be set by local clinical and occupational-safety policy for the individual patient.', blocksPublication: true },
      { id: 'B037-CONFLICT-02', topic: 'Slide-sheet and powered-device selection and use', sources: ['international-guideline-repositioning-2025','who-gate-assistive-technology-handbook-2024'], resolution: 'Device design, safe capacity, cleaning, whether the aid remains in place and exact application method require product IFU and facility approval.', blocksPublication: true },
      { id: 'B037-CONFLICT-03', topic: 'Specialist injury and post-operative pathways', sources: ['osha-safe-patient-handling-healthcare','international-guideline-repositioning-2025'], resolution: 'Unstable trauma, spinal/pelvic precautions, traction and complex post-operative restrictions are outside this basic procedure and require an individualized specialist handling plan.', blocksPublication: true }
    ],
    proposedSections: ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video'],
    videoCandidateIds: ['ttsh-bed-mobility-b037'],
    releaseRequirements: ['Country and subnational scope verified', 'Facility safe patient-handling policy and exact device IFUs confirmed', 'Qualified clinical reviewer recorded', 'Direct-observation competency checklist approved for each included movement and aid', 'Practical video reviewed in full and rights/accessibility cleared', 'Governed facility profile active']
  },
  {
    id: 'B-038',
    title: 'Assisted transfer between bed and chair',
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.2-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Confirm the patient-specific transfer plan, mobility and weight-bearing instructions.", "Select the authorized transfer aid, chair and staffing level.", "Complete the transfer with coordinated communication and reassess the patient and equipment."],
    workingDraft: {
      purpose: 'Assist an adult to move safely between a bed and a chair or wheelchair when the individualized mobility and handling plan authorizes the transfer method.',
      indications: ['The patient needs assistance moving from bed to a prescribed chair or wheelchair.', 'The patient’s mobility plan identifies the appropriate transfer method, aid and staff required.', 'The patient is clinically stable for the planned transfer and can participate to the level specified in the plan.'],
      equipment: ['The current mobility/transfer plan and any prescribed weight-bearing instructions.', 'The selected chair or wheelchair in good working order, with functioning brakes and movable/removable footrests as appropriate.', 'The exact transfer aid specified in the plan: approved gait/transfer belt, transfer board, powered standing aid or full-body hoist and compatible sling.', 'Appropriate non-slip footwear and clothing that allows safe movement.', 'PPE and hand-hygiene supplies; additional staff as specified by the plan.'],
      steps: [
        'Check the current mobility and transfer plan, including weight-bearing status, permitted movement, transfer direction, required staff, selected aid and any precautions. Do not infer weight-bearing ability from appearance or a previous transfer.',
        'Confirm the patient is clinically ready for the transfer. Ask about pain, dizziness, weakness, breathlessness, nausea or new symptoms. If the patient’s condition has changed or the plan is unclear, pause and seek clinical review.',
        'Explain the transfer, obtain consent and agree on simple instructions and a stop signal. Encourage the patient to participate only within their assessed ability.',
        'Prepare the route and receiving chair. Position the chair as specified in the plan, apply its brakes, move footrests clear and ensure the destination is stable. Check bed brakes and adjust the bed to a safe height for the planned movement.',
        'Perform hand hygiene and use task-appropriate PPE. Check footwear, clothing and the prescribed transfer aid. Inspect the aid and sling for damage, correct size, compatibility, safe working load and current inspection status according to local policy and manufacturer instructions.',
        'Check oxygen tubing, IV lines, drains, catheters and other attachments. Plan how they will be supported throughout the transfer; do not disconnect or pull them to create slack.',
        'Use only the transfer method documented in the plan. A standing pivot with or without an approved transfer belt is appropriate only when the patient meets the locally defined criteria for cooperation, sitting balance, weight-bearing, standing and stepping. A belt is a handling aid, not a lifting device.',
        'If a powered standing aid or full-body hoist is prescribed, prepare and operate that exact device and compatible sling with trained staff, following the manufacturer instructions and local competency. Do not substitute a gait belt or manual lift.',
        'Assist the patient to sit at the edge of the bed using the separately approved bed-mobility method. Allow time to establish sitting balance and ask about dizziness or light-headedness. Stop if symptoms develop.',
        'For an authorized standing transfer, ensure the patient’s feet are supported and positioned as taught locally. Apply the approved transfer belt over clothing only if indicated and safe for that patient. Give the agreed cue and assist the patient to stand without pulling under the arms or lifting their body weight.',
        'Guide the patient to turn using the prescribed small-step pivot or transfer aid. Keep the chair close and stable. Do not twist the patient’s trunk, force a step or continue if the patient cannot maintain the required weight-bearing or balance.',
        'When the patient feels the chair behind their legs, guide them to reach for the armrests if able and lower in a controlled manner. For powered or seated transfer aids, complete the device-specific lowering and release sequence as trained.',
        'Ensure the patient is positioned comfortably and safely in the chair. Reposition feet and footrests, support limbs as prescribed, check posture and pressure areas, and ensure all lines and devices remain secure and unobstructed.',
        'Reassess pain, dizziness, breathlessness, fatigue, comfort and any new symptoms. Confirm brakes and chair safety, place the call bell and personal items within reach, and document the transfer and tolerance as required by local policy.',
        'Clean, disinfect, store or return transfer equipment according to infection-prevention and equipment-management policy. Perform hand hygiene.'
      ],
      safetyPrecautions: [
        'The individualized transfer plan, current clinical condition, prescribed weight-bearing status, device IFU and local competency determine eligibility, technique and staffing. This procedure does not authorize a transfer simply because the patient can sit at the bedside.',
        'Do not use a standing pivot or gait belt if the patient cannot reliably follow instructions, maintain the required sitting/standing balance, bear the prescribed weight, or take the required steps. Use the assessed alternative aid and staff.',
        'Never use a gait/transfer belt to lift a patient or to prevent a fall when the patient is collapsing. Avoid belt use where contraindicated by the patient’s condition, injury, surgery, devices or local policy.',
        'Use a powered standing aid only for patients who meet its clinical and device-specific criteria. Use a full-body hoist and compatible sling when prescribed for a patient who cannot safely stand or bear the required weight.',
        'Do not improvise a transfer method, use an incompatible sling, exceed device safe working load, or proceed when required staff or equipment are unavailable.',
        'Do not pull the patient by the arms, shoulders or clothing, or allow staff to take the patient’s body weight manually. Avoid twisting, sudden movements and unsupported standing.',
        'Check brakes, footrests, footwear, floor hazards, chair position and attached lines before movement. Keep the transfer path clear and protect the patient from collision or entrapment.',
        'Stop immediately for dizziness, faintness, chest pain, new breathlessness, weakness, pain, loss of balance, inability to follow cues, device malfunction or line displacement. Support the patient safely and obtain clinical review.',
        'Do not apply a universal staff number, weight-bearing threshold or gait-belt rule. These are determined by the individualized plan, device, facility policy and staff competency.'
      ]
    },
    evidenceClaims: [
      { id: 'B038-C01', claim: 'Transfer method selection must be based on current mobility and weight-bearing ability, cooperation, balance, patient condition and prescribed clinical instructions; a standing pivot is not appropriate for every patient.', sourceIds: ['openstax-clinical-nursing-skills-transferring-patients','osha-safe-patient-handling-healthcare','worksafe-victoria-bed-chair-transfer'], status: 'evidence_mapped_local_review_required' },
      { id: 'B038-C02', claim: 'Gait/transfer belts are assistive handling aids for selected patients and must not be used to lift body weight; powered standing aids and full-body hoists have separate patient-selection and device requirements.', sourceIds: ['osha-safe-patient-handling-healthcare','openstax-clinical-nursing-skills-transferring-patients','nmc-standards-proficiency-nurses-2024'], status: 'evidence_mapped_local_review_required' },
      { id: 'B038-C03', claim: 'Transfer equipment, staffing, environmental preparation and patient participation must be individualized and consistent with device instructions and local safe-handling policy.', sourceIds: ['worksafe-victoria-bed-chair-transfer','osha-patient-handling-equipment-hospitals','who-gate-assistive-technology-handbook-2024'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [
      { id: 'B038-CONFLICT-01', topic: 'Transfer eligibility, weight-bearing and staffing', sources: ['openstax-clinical-nursing-skills-transferring-patients','osha-safe-patient-handling-healthcare'], resolution: 'Eligibility criteria, weight-bearing instructions, number of staff and transfer direction require patient-specific clinical orders and facility policy.', blocksPublication: true },
      { id: 'B038-CONFLICT-02', topic: 'Gait belt, standing aid, transfer board and hoist selection', sources: ['osha-safe-patient-handling-healthcare','osha-patient-handling-equipment-hospitals','who-gate-assistive-technology-handbook-2024'], resolution: 'Exact patient selection, equipment compatibility, sling size, safe working load and operating steps must be confirmed against product IFUs and local competency.', blocksPublication: true },
      { id: 'B038-CONFLICT-03', topic: 'Contraindications and clinical deterioration', sources: ['worksafe-victoria-bed-chair-transfer','nmc-standards-proficiency-nurses-2024'], resolution: 'Patient-specific contraindications, lines/devices management and escalation thresholds require local clinical review and policy.', blocksPublication: true }
    ],
    proposedSections: ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video'],
    videoCandidateIds: ['wistech-bed-chair-gaitbelt-b038'],
    releaseRequirements: ['Country and subnational scope verified', 'Facility transfer policy, weight-bearing instructions and exact device IFUs confirmed', 'Qualified clinical reviewer recorded', 'Direct-observation competency checklist approved for each included transfer method', 'Practical video reviewed in full and rights/accessibility cleared', 'Governed facility profile active']
  },
  {
    id: 'B-039',
    title: 'Assisting an adult to ambulate with an approved mobility aid',
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.2-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Follow the current individualized mobility and weight-bearing plan.', 'Assist walking with the prescribed aid and level of support.', 'Recognize intolerance or loss of safe mobility and stop appropriately.'],
    workingDraft: {
      purpose: 'Support an adult who is authorized to walk with assistance and/or a prescribed mobility aid, such as a walker or cane, while maintaining safety, dignity and the patient’s planned level of independence.',
      indications: ['The current mobility plan authorizes walking on the intended surface and identifies the required aid and assistance.', 'The patient needs help to mobilize for routine care, functional activity or a planned mobility goal.', 'The patient is sufficiently stable to attempt the planned walk and can participate within the limits documented in the care plan.'],
      equipment: ['The current mobility and handling plan, including prescribed weight-bearing status, gait pattern, walking aid, assistance level and intended distance or destination.', 'The prescribed and correctly fitted walking aid: walker/frame, cane or crutches as specified by the plan.', 'Secure, well-fitting non-slip footwear appropriate to the patient and setting.', 'Approved gait/transfer belt only when indicated, not contraindicated and staff are trained to use it.', 'A suitable chair or wheelchair nearby when required by the mobility plan or clinical condition.', 'PPE and hand-hygiene supplies; portable support for oxygen, IV infusions or drainage devices when needed.'],
      steps: [
        'Check the current mobility plan before moving the patient. Confirm the prescribed aid, weight-bearing status, gait pattern, assistance level, required staff, permitted route and any movement restrictions. Do not independently select a cane, walker or crutch pattern or change the prescribed level of support.',
        'Confirm the patient is ready to walk. Ask about pain, dizziness, light-headedness, weakness, breathlessness, fatigue or new symptoms. Review relevant restrictions and recent changes in condition. If the plan is absent, unclear or inconsistent with the patient’s current condition, pause and obtain clinical review.',
        'Explain the planned walk, destination and agreed stop signal. Obtain consent and encourage the patient to do only what they can safely manage. Provide privacy and appropriate clothing.',
        'Prepare a clear, well-lit route and destination. Remove clutter, spills, loose rugs and trailing cables; ensure the chair or wheelchair is positioned safely if required. Check that the walking surface and footwear are suitable.',
        'Perform hand hygiene and use task-appropriate PPE. Assist the patient to put on secure footwear. Check that the prescribed aid is the correct one, adjusted to the patient and intact. Inspect handles, frame joints, brakes, wheels, ferrules/rubber tips and crutch components as applicable; do not use a damaged or unstable aid.',
        'Check and organize oxygen tubing, IV lines, drains, catheter tubing and other attachments. Keep drainage bags in their prescribed position and support equipment without pulling, disconnecting or obstructing the patient or aid.',
        'If starting from bed or a chair, assist the patient to sit and establish balance using the separately approved transfer method. Allow time for symptoms of postural intolerance to become apparent. Do not proceed if the patient is dizzy, faint, newly breathless or unable to maintain the required sitting balance.',
        'Apply an approved gait/transfer belt only if the plan and local policy indicate it, the patient has no relevant contraindication and you are trained to use it. Fit it over clothing as instructed. Never use it to lift the patient or replace a prescribed mechanical aid or additional staff.',
        'Position yourself and any additional staff according to the patient’s weaker side, prescribed aid, risk and local handling training. Give the agreed cue. Assist the patient to stand using the approved transfer technique; do not pull on the arms, shoulders or walking aid.',
        'Before taking the first step, confirm the patient is steady, understands the prescribed sequence and has the aid correctly positioned. Ask again about dizziness or other symptoms. If unstable or symptomatic, return the patient to a safe seated or lying position and seek review.',
        'Begin walking at the patient’s pace using the prescribed gait pattern and aid. Give clear cues where needed. Stay close enough to provide the planned support without obstructing the aid or patient’s steps. Do not rush, pull the aid forward or allow the patient to use an aid in a way that conflicts with its instructions.',
        'Observe balance, foot clearance, step sequence, posture, coordination, pain, breathing, colour, alertness and fatigue throughout. Check attached lines and equipment regularly. Walk only the distance and route authorized and tolerated; pause or stop if the patient’s ability changes.',
        'For turns, doorways or changes in surface, follow the prescribed aid technique and manufacturer instructions. Use controlled small steps where appropriate; do not twist on a planted limb or carry out stairs unless stairs are specifically included in the mobility plan and a separately approved stair technique is being used.',
        'At the destination, position the chair or bed securely and assist the patient to sit using the approved transfer method. Do not leave the patient unsupported while reaching for furniture or moving the aid.',
        'Reposition the patient comfortably, ensure the walking aid and call bell are accessible, and secure lines and drainage devices. Reassess symptoms, pain, breathlessness, fatigue and mobility tolerance. Return the patient to the prescribed safe environment and document distance or activity, aid, assistance provided, tolerance and any concerns according to local policy.',
        'Clean and store the walking aid and reusable equipment according to the manufacturer instructions and facility infection-prevention policy. Perform hand hygiene.'
      ],
      safetyPrecautions: [
        'This procedure is for planned assisted walking only. It does not authorize first mobilization after high-risk surgery, acute stroke pathways, unstable trauma, specialist neurological or orthopaedic gait rehabilitation, or walking against a prescribed restriction.',
        'The mobility plan, current clinical condition, weight-bearing instructions, device fit and staff competency determine whether walking is appropriate. Do not assume that the patient can walk because they can stand or previously walked.',
        'Do not change the prescribed aid, gait sequence, weight-bearing level, distance, staff number or assistance level. Refer for reassessment when the plan no longer matches the patient’s ability.',
        'Do not use a gait/transfer belt where contraindicated or as a lifting device. It is not a substitute for a walker, crutches, additional trained staff or a mechanical aid when those are prescribed.',
        'Do not use a damaged, poorly fitted or unstable walking aid. Do not let the patient pull up on a walker unless that device is specifically designed and the technique is prescribed for that purpose.',
        'Protect all lines, drains and oxygen equipment. Do not disconnect, clamp, drag or reposition devices outside your scope or the prescribed plan.',
        'Stop for dizziness, faintness, chest pain, new or worsening breathlessness, marked weakness, pain, pallor, reduced responsiveness, loss of balance, inability to follow the prescribed sequence, equipment failure or line displacement. Support the patient safely, use the planned recovery method and obtain clinical review.',
        'If the patient begins to fall, do not attempt to hold or lift their full body weight. Follow current facility-approved assisted-fall training and summon help; do not improvise a catch or recovery technique.',
        'No universal walking distance, vital-sign threshold, staff number, gait-belt indication or device-fitting measurement is specified here. Apply the patient-specific plan, device instructions and local policy.'
      ]
    },
    evidenceClaims: [
      { id: 'B039-C01', claim: 'Walking aid selection, fitting and gait pattern must reflect the individual’s function, prescribed weight-bearing status, balance and environment; a single technique is not suitable for every patient.', sourceIds: ['who-gate-assistive-technology-handbook-2024', 'nhs-walking-aids-overview', 'openstax-clinical-nursing-skills-ambulation'], status: 'evidence_mapped_local_review_required' },
      { id: 'B039-C02', claim: 'Assisted ambulation requires monitoring for intolerance, maintaining access to appropriate support and stopping when symptoms or instability make continued walking unsafe.', sourceIds: ['openstax-clinical-nursing-skills-ambulation', 'world-falls-guidelines-2022', 'osha-safe-patient-handling-healthcare'], status: 'evidence_mapped_local_review_required' },
      { id: 'B039-C03', claim: 'Gait/transfer belts are optional aids for selected patients and do not replace individualized handling plans, training or mechanical assistance where indicated.', sourceIds: ['openstax-clinical-nursing-skills-ambulation', 'osha-safe-patient-handling-healthcare'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [
      { id: 'B039-CONFLICT-01', topic: 'Walking eligibility, distance, weight-bearing and staff assistance', sources: ['openstax-clinical-nursing-skills-ambulation', 'world-falls-guidelines-2022'], resolution: 'Use the current individualized mobility plan and local escalation criteria. Do not publish a universal distance, staffing number or physiological stop threshold.', blocksPublication: true },
      { id: 'B039-CONFLICT-02', topic: 'Walking aid selection, fitting and gait sequence', sources: ['who-gate-assistive-technology-handbook-2024', 'nhs-walking-aids-overview'], resolution: 'Confirm the exact aid, fit, gait sequence and weight-bearing instructions with the prescribing rehabilitation team, device instructions and facility policy.', blocksPublication: true },
      { id: 'B039-CONFLICT-03', topic: 'Gait belt use, fall response and specialist mobilization', sources: ['openstax-clinical-nursing-skills-ambulation', 'osha-safe-patient-handling-healthcare'], resolution: 'Patient selection, contraindications, staff competency and assisted-fall response require local clinical governance and training.', blocksPublication: true }
    ],
    proposedSections: ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video'],
    videoCandidateIds: ['qualitycare-walker-ambulation-b039', 'martlets-mobility-aid-b039'],
    releaseRequirements: ['Jurisdiction and facility mobility policy verified', 'Walking aid and gait pattern matched to prescribed weight-bearing instructions and device IFU', 'Qualified clinical reviewer recorded', 'Direct-observation competency checklist approved', 'Practical video reviewed in full and rights/accessibility cleared', 'Governed facility profile active']
  },
  {
    id: 'B-040',
    title: 'Assisting an adult to use a non-wheeled walking frame',
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.2-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Confirm the prescribed non-wheeled frame, fit and mobility instructions.', 'Assist the patient to stand, step, turn and sit using the prescribed frame technique.', 'Recognize unsafe frame use, instability and intolerance and stop appropriately.'],
    workingDraft: {
      purpose: 'Assist an adult who has been prescribed a standard non-wheeled walking frame to use it safely for standing and short-distance mobility, while following the patient-specific mobility and weight-bearing plan.',
      indications: ['The current mobility plan specifically prescribes a non-wheeled walking frame and states the required assistance and gait sequence.', 'The patient requires the frame for supported standing or walking during routine care or planned mobility.', 'The patient can participate within the limits of the documented plan and current clinical condition.'],
      equipment: ['Current individualized mobility and handling plan, including frame type, weight-bearing instructions, gait sequence, assistance level and permitted activity.', 'The patient’s prescribed non-wheeled walking frame, correctly adjusted and in good repair.', 'Secure, well-fitting non-slip footwear.', 'Suitable chair or bed at the planned destination, positioned securely.', 'Approved gait/transfer belt only if specifically indicated, not contraindicated and staff are trained to use it.', 'PPE and hand-hygiene supplies; appropriate support for oxygen, IV lines and drainage devices when present.'],
      steps: [
        'Check the current mobility plan. Confirm that a standard non-wheeled frame is prescribed, the permitted weight-bearing status, the specific step sequence, assistance level, any restrictions and the planned destination. This procedure does not authorize substituting a wheeled frame or rollator.',
        'Confirm the patient’s current readiness to mobilize. Ask about pain, dizziness, faintness, weakness, breathlessness and fatigue; review relevant changes or restrictions. If the plan is missing, unclear or no longer matches the patient’s condition, pause and obtain clinical review.',
        'Explain the task and agreed stop signal, obtain consent and encourage the patient to participate at their safe level. Ensure appropriate clothing and privacy.',
        'Prepare a clear, well-lit route and a secure destination seat. Remove clutter, spills, loose rugs and trailing cables. Ensure there is enough space to move the frame without striking furniture or other people.',
        'Perform hand hygiene and use task-appropriate PPE. Assist the patient to put on secure footwear. Check the frame against the prescription and manufacturer instructions. Inspect the handgrips, frame joints, locking clips or adjustment buttons, rubber ferrules and all legs for looseness, wear, cracks or damage. Confirm that the frame is stable and all four feet contact the floor evenly when placed upright.',
        'Confirm that the frame height and configuration have been set by an appropriately trained professional or according to the documented prescription and manufacturer instructions. Do not independently alter the frame height or add accessories. Do not use a frame that rocks, is unstable or has worn/missing ferrules.',
        'Organize oxygen tubing, IV lines, drains and other attachments so they will not catch on the frame or pull during movement. Keep drainage devices in their prescribed position and obtain help to manage equipment when needed.',
        'Assist the patient to sit at the edge of the bed or in the starting chair using the approved transfer technique. Allow them to establish sitting balance and check for postural symptoms. Do not proceed if they are dizzy, faint, newly breathless or unable to maintain the required balance.',
        'Place the frame in front of the patient, facing the direction of travel, with all feet securely on the floor. Do not allow the patient to pull on the frame to stand. Assist the patient to stand using the approved transfer method and stable support surface; once upright and steady, guide them to place both hands on the frame handgrips as prescribed.',
        'Before walking, confirm that the patient is balanced, the frame is correctly positioned and they can follow the prescribed sequence. Recheck symptoms. If they are unstable or symptomatic, assist them back to a safe seated or lying position and seek review.',
        'Cue the patient to move the frame forward only the short distance specified in their taught technique, keeping it level and all four feet on the floor. The patient should not lift it excessively, tip it onto two legs or push it so far ahead that they must reach or lean forward.',
        'Guide the patient to step into the frame using the exact gait pattern prescribed by the rehabilitation professional and consistent with weight-bearing instructions. Do not teach a generic “weak leg then strong leg” or other sequence where it conflicts with the patient’s plan. Keep the patient within the frame rather than walking behind it or placing the frame too far ahead.',
        'Remain close and provide the planned level of support without pulling the patient or obstructing their feet. Observe posture, balance, foot clearance, frame placement, step sequence, pain, breathing, alertness and fatigue. Check lines and attachments throughout.',
        'For a turn, cue the patient to use the prescribed small-step turning technique, moving the frame and feet in a controlled sequence. Do not twist on a planted foot, pivot sharply, or rotate the frame while the patient is leaning on it. Follow the rehabilitation plan for thresholds or changes in surface.',
        'At the destination, guide the patient until they are positioned in front of the seat. Ensure the chair is stable. Assist them to turn and sit using the approved transfer method; have them reach for the chair arms or stable seating surface as instructed rather than pulling on the frame to lower themselves.',
        'Ensure the patient is comfortable and safely positioned. Place the frame within easy reach without creating a trip hazard, make the call bell accessible and secure lines and drainage devices. Reassess symptoms and tolerance, and report/document the activity, assistance, device and any concerns according to local policy.',
        'Clean and store the frame and reusable equipment according to manufacturer instructions and facility infection-prevention policy. Perform hand hygiene.'
      ],
      safetyPrecautions: [
        'This procedure applies only to a standard non-wheeled walking frame. Wheeled frames and rollators have different handling, brake and turning requirements and must be taught separately using their own device instructions and patient-specific plan.',
        'Never use the frame as a lifting device or allow the patient to pull up on it to stand. The frame may tip or move; use the approved transfer method and stable support surface.',
        'Do not independently select the frame, change its height, alter the gait sequence or change weight-bearing instructions. Fit, frame type and technique must be confirmed by the responsible rehabilitation professional and manufacturer instructions.',
        'Do not proceed if the frame is damaged, unstable, incorrectly adjusted or has worn/missing ferrules. Do not use it on an unsuitable or slippery surface.',
        'Do not allow the patient to push the frame too far forward, walk outside its support area, lift it excessively or lean heavily on an unstable frame. Follow the specific prescribed sequence rather than assuming one gait pattern suits every patient.',
        'Protect oxygen, IV lines, drains and catheter tubing. Do not disconnect, clamp, drag or reposition attachments outside your scope or the prescribed plan.',
        'Stop for dizziness, faintness, chest pain, new or worsening breathlessness, marked weakness, pain, pallor, reduced responsiveness, loss of balance, inability to follow the prescribed sequence, frame instability or line displacement. Support the patient safely, use the planned recovery method and obtain clinical review.',
        'If the patient begins to fall, do not attempt to hold or lift their full body weight. Follow current facility-approved assisted-fall training and summon help; do not improvise a catch or recovery technique.',
        'No universal frame-height measurement, step sequence, walking distance, staff number or weight-bearing allowance is specified. Follow the patient-specific prescription, exact frame instructions and local policy.'
      ]
    },
    evidenceClaims: [
      { id: 'B040-C01', claim: 'Walking-frame type, fit and use technique must match the individual’s function, prescribed weight-bearing status and the exact device; non-wheeled frames must not be conflated with wheeled frames or rollators.', sourceIds: ['nhs-walking-aids-overview', 'nhs-inform-falls-walking-aids-safety', 'who-gate-assistive-technology-handbook-2024', 'southtees-walking-frame-guidance'], status: 'evidence_mapped_local_review_required' },
      { id: 'B040-C02', claim: 'The patient should not pull on a walking frame to stand or use an unstable or damaged frame; equipment inspection and safe transfer technique are essential.', sourceIds: ['southtees-walking-frame-guidance', 'openstax-clinical-nursing-skills-ambulation'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [
      { id: 'B040-CONFLICT-01', topic: 'Frame height, adjustment and exact device model', sources: ['southtees-walking-frame-guidance', 'nhs-walking-aids-overview'], resolution: 'Confirm frame adjustment and configuration against the prescribed fitting record, trained rehabilitation professional and exact manufacturer IFU. Do not publish a universal measurement.', blocksPublication: true },
      { id: 'B040-CONFLICT-02', topic: 'Gait sequence and weight-bearing pattern', sources: ['who-gate-assistive-technology-handbook-2024', 'nhs-walking-aids-overview'], resolution: 'Use the patient-specific gait sequence and weight-bearing instructions; no generic sequence is presented as universal.', blocksPublication: true },
      { id: 'B040-CONFLICT-03', topic: 'Non-wheeled versus wheeled frame technique and fall response', sources: ['southtees-walking-frame-guidance', 'nhs-inform-falls-walking-aids-safety'], resolution: 'Keep wheeled frames/rollators outside this procedure and require local device-specific training and assisted-fall policy.', blocksPublication: true }
    ],
    proposedSections: ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video'],
    videoCandidateIds: ['southtees-walking-frame-b040'],
    releaseRequirements: ['Jurisdiction and facility mobility policy verified', 'Exact frame model, adjustment and technique matched to prescription and device IFU', 'Qualified clinical reviewer recorded', 'Direct-observation competency checklist approved', 'Practical video reviewed in full and rights/accessibility cleared', 'Governed facility profile active']
  },
  {
    id: 'B-041',
    title: 'Assisting an adult to use prescribed crutches',
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.2-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Confirm the prescribed crutch type, fit, side and weight-bearing instructions.', 'Assist the patient using only the prescribed crutch gait and transfer sequence.', 'Recognize unsafe technique, pain, instability and intolerance and stop appropriately.'],
    workingDraft: {
      purpose: 'Assist an adult who has been assessed and prescribed crutches to use the specified device and gait pattern for planned mobility while maintaining the prescribed weight-bearing restrictions and level of support.',
      indications: ['A qualified rehabilitation or treating professional has prescribed crutches and documented the appropriate gait pattern and weight-bearing status.', 'The patient needs assistance to practise or perform the prescribed crutch mobility during routine care or a planned mobility activity.', 'The patient can participate within the limits of the current mobility plan and clinical condition.'],
      equipment: ['Current individualized mobility plan stating the crutch type, side or pair, weight-bearing status, gait sequence, assistance level and any stair restrictions.', 'The prescribed pair of axillary or forearm crutches, correctly fitted and in good condition.', 'Secure, well-fitting non-slip footwear.', 'Stable chair or bed at the planned starting point and destination.', 'Approved gait/transfer belt only when indicated, not contraindicated and staff are trained to use it.', 'PPE and hand-hygiene supplies; appropriate support for oxygen, IV lines or drainage devices when present.'],
      steps: [
        'Check the current mobility plan and confirm that crutches are prescribed. Identify the exact crutch type, whether one or two crutches are required, the prescribed side, weight-bearing status, gait sequence, assistance level and whether stairs are included. Do not infer these from the injury, operation or a video.',
        'Confirm the patient’s current readiness to mobilize. Ask about pain, dizziness, faintness, weakness, breathlessness and fatigue; review relevant restrictions and changes in condition. If the plan is absent, unclear or inconsistent with current ability, pause and obtain clinical review.',
        'Explain the activity and agreed stop signal, obtain consent and encourage the patient to participate at their safe level. Ensure suitable clothing and privacy.',
        'Prepare a clear, well-lit route and a stable destination. Remove clutter, spills, loose rugs and trailing cables. Do not practise stairs unless the patient’s plan specifically authorizes stair mobility and the staff member is trained in the prescribed technique.',
        'Perform hand hygiene and use task-appropriate PPE. Assist the patient to put on secure footwear. Inspect crutch shafts, handgrips, cuffs or axillary pads, adjustment locks and rubber tips. Check for cracks, looseness, damaged locks, worn tips or instability; do not use defective crutches.',
        'Confirm crutch height and handgrip position against the documented fitting and exact manufacturer instructions. A trained rehabilitation professional must confirm fit. Do not independently adjust the crutches or use axillary pads as weight-bearing surfaces.',
        'Organize oxygen tubing, IV lines, drains and other attachments so they cannot catch on the crutches or pull during movement. Obtain help to manage equipment if the patient cannot safely control the crutches and attachments together.',
        'Assist the patient to sit at the edge of the bed or in the starting chair using the approved transfer method. Allow sitting balance to settle and check for postural symptoms. Do not proceed if the patient is dizzy, faint, newly breathless or unable to maintain the required balance.',
        'Explain and demonstrate the exact prescribed standing method. Position crutches as directed by the rehabilitation plan; use a stable support surface and approved transfer technique to stand. Do not allow the patient to pull on crutches to rise. Once upright, place the crutches in the prescribed position and confirm balance before stepping.',
        'Reconfirm the prescribed gait pattern and weight-bearing instructions before the first step. This may be non-weight-bearing, partial-weight-bearing or weight-bearing as tolerated/full weight-bearing, but the patient’s actual prescribed category and technique must govern. Do not teach one pattern as suitable for all.',
        'Assist the patient to move the crutches and affected or stronger leg in the exact sequence taught by the rehabilitation professional. Give clear cues and allow time to coordinate the hand and foot movements. Do not improvise a three-point, two-point, four-point, swing-to or swing-through pattern.',
        'Stay close at the planned assistance level without pulling the patient or obstructing crutch placement. Observe posture, balance, hand control, foot clearance, coordination, pain, breathing, alertness and fatigue. Confirm the rubber tips remain secure and the crutches are placed on a stable surface.',
        'For turning, use the prescribed controlled sequence and small steps. Do not pivot sharply on a planted limb or twist while the crutches are fixed. Avoid wet, loose, uneven or slippery surfaces unless the rehabilitation plan specifically addresses them.',
        'At the destination, position a stable chair or bed. Assist the patient to turn and sit using the prescribed transfer technique. Place crutches safely within reach after the patient is seated; do not leave them leaning where they can fall or create a trip hazard.',
        'If stair use is specifically authorized, follow the exact stair sequence taught by the rehabilitation professional and local policy, using a handrail and assistance as prescribed. Do not teach a generic “up with the good, down with the bad” sequence without confirming it matches the patient’s restrictions and device technique.',
        'Reposition the patient comfortably, make the call bell accessible and secure lines and drainage devices. Reassess symptoms, pain, breathlessness, fatigue and mobility tolerance. Document the activity, prescribed aid, assistance, tolerance and concerns according to local policy.',
        'Clean and store crutches and reusable equipment according to manufacturer instructions and facility infection-prevention policy. Perform hand hygiene.'
      ],
      safetyPrecautions: [
        'Crutch use is only for a patient with an individualized prescription and confirmed fitting. Do not select crutches, decide weight-bearing status or prescribe a gait pattern independently.',
        'Never support body weight through the axillae. Pressure on the axillary area can injure nerves and blood vessels; weight should be supported through the hands on the handgrips as taught for the exact crutch model.',
        'Do not use crutches with damaged shafts, loose locks, unstable handgrips or worn/missing rubber tips. Recheck adjustment locks after any authorized fitting change.',
        'Do not allow the patient to pull on crutches to stand or sit. Use the prescribed stable support surface and transfer method.',
        'Do not progress to stairs, ramps, uneven ground or a different gait pattern unless this is explicitly included in the patient’s plan and the staff member is competent in that technique.',
        'Protect oxygen, IV lines, drains and catheter tubing. Do not disconnect, clamp, drag or reposition attachments outside your scope or the prescribed plan.',
        'Stop for dizziness, faintness, chest pain, new or worsening breathlessness, marked weakness, pain, pallor, reduced responsiveness, loss of balance, inability to maintain the prescribed weight-bearing pattern, equipment failure or line displacement. Support the patient safely, use the planned recovery method and obtain clinical review.',
        'If the patient begins to fall, do not attempt to hold or lift their full body weight. Follow current facility-approved assisted-fall training and summon help; do not improvise a catch or recovery technique.',
        'No universal crutch height, weight-bearing pattern, stair sequence, walking distance or staffing number is specified. Follow the patient-specific prescription, exact device instructions and local policy.'
      ]
    },
    evidenceClaims: [
      { id: 'B041-C01', claim: 'Crutch gait and stair techniques depend on the prescribed weight-bearing status and must not be inferred from generic educational demonstrations.', sourceIds: ['nhs-inform-crutch-use-2026', 'who-gate-assistive-technology-handbook-2024', 'openstax-clinical-nursing-skills-ambulation'], status: 'evidence_mapped_local_review_required' },
      { id: 'B041-C02', claim: 'Crutch fitting, device condition and correct hand support are necessary for safe use; axillary pressure should be avoided.', sourceIds: ['nhs-inform-crutch-use-2026', 'nhs-walking-aids-overview', 'who-gate-assistive-technology-handbook-2024'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [
      { id: 'B041-CONFLICT-01', topic: 'Weight-bearing category and crutch gait pattern', sources: ['nhs-inform-crutch-use-2026', 'who-gate-assistive-technology-handbook-2024'], resolution: 'The treating/rehabilitation professional’s current prescription controls; do not provide a generic gait pattern or infer loading category.', blocksPublication: true },
      { id: 'B041-CONFLICT-02', topic: 'Crutch fitting and device-specific adjustments', sources: ['nhs-inform-crutch-use-2026', 'nhs-walking-aids-overview'], resolution: 'Confirm fit against the exact crutch model, manufacturer IFU and trained rehabilitation professional; no universal measurement is published.', blocksPublication: true },
      { id: 'B041-CONFLICT-03', topic: 'Stair technique, transfer method and fall response', sources: ['nhs-inform-crutch-use-2026', 'openstax-clinical-nursing-skills-ambulation'], resolution: 'Stairs and transfers require patient-specific authorization, direct training and local competency validation.', blocksPublication: true }
    ],
    proposedSections: ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video'],
    videoCandidateIds: ['openrn-crutches-gait-b041', 'nhs-crutches-video-b041'],
    releaseRequirements: ['Jurisdiction and facility mobility policy verified', 'Crutch type, fitting and gait pattern matched to prescription and device IFU', 'Qualified clinical reviewer recorded', 'Direct-observation competency checklist approved', 'Practical videos reviewed in full and rights/accessibility cleared', 'Governed facility profile active']
  },
  {
    id: 'B-042',
    title: 'Immediate assessment of an adult after an inpatient fall',
    track: 'Basic',
    population: 'Adults aged 18 years and over in healthcare facilities',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.2-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Respond promptly and identify immediate threats after an adult inpatient fall.', 'Assess for possible injury and acute deterioration before deciding how the patient may be moved.', 'Escalate and hand over findings using the current facility post-fall pathway.'],
    workingDraft: {
      purpose: 'Provide an immediate, structured nursing assessment after an adult inpatient fall to identify life-threatening deterioration, possible injury and the need for urgent medical review before the patient is moved.',
      indications: ['An adult inpatient is found on the floor or another lower level, or is witnessed to have fallen.', 'A fall is suspected and the circumstances are unclear; treat an unexplained patient found on a lower level as a possible fall until assessed.', 'A patient has sustained a fall during a healthcare admission and requires an immediate post-fall assessment under the facility pathway.'],
      equipment: ['Call bell or emergency alarm and access to the facility emergency response system.', 'Appropriate PPE and hand-hygiene supplies.', 'Observation equipment required by the local post-fall pathway: blood pressure monitor, pulse oximeter, thermometer and other approved monitoring devices.', 'Blood glucose meter and supplies if indicated by the patient’s condition or local pathway.', 'Neurological observation chart or approved electronic observation record when head injury is suspected or cannot be excluded.', 'Documentation system, incident reporting pathway and post-fall assessment tool.', 'Appropriate trained staff and approved moving/handling equipment; do not select equipment until injury risk and safe handling needs have been assessed.'],
      steps: [
        'Ensure the scene is safe for the patient and responding staff. Call for assistance and activate the local emergency response if the patient is unresponsive, has abnormal breathing, major bleeding, severe distress or another immediate threat.',
        'Approach the patient, introduce yourself and check responsiveness. If unresponsive or not breathing normally, initiate the current basic life support/emergency response pathway immediately. Do not delay life-saving care to complete the post-fall form.',
        'If the patient is responsive and no immediate life threat is identified, reassure them and ask them to remain still while the initial assessment is completed. Do not lift, pull, sit or stand the patient before injury risk and a safe moving method have been assessed. Move only when necessary to remove an immediate danger or deliver life-saving care, using trained staff and the appropriate emergency technique.',
        'Obtain a brief account from the patient and witnesses where possible. Establish when and where the fall occurred, whether it was witnessed, what the patient was doing, the apparent mechanism and direction of fall, any head strike, loss of consciousness, amnesia, seizure-like activity, dizziness, chest symptoms or other symptoms before the fall.',
        'Establish the patient’s condition immediately before the event and relevant baseline: usual cognition and mobility, known neurological deficits, pain or weakness already present, relevant medical history and any recent clinical change. Identify anticoagulant or antiplatelet medicines and other relevant medicines from the medication record or reliable handover; do not rely only on memory.',
        'Perform a systematic immediate assessment using the facility’s approved approach, such as ABCDE or A-G. Assess airway, breathing, circulation, level of consciousness and neurological status, exposure for visible injury or bleeding, and other elements required by local policy. Obtain and record a complete set of observations as soon as clinically feasible without delaying emergency treatment.',
        'Assess for possible head injury. Ask about head strike, headache, vomiting, amnesia, loss of consciousness and new confusion; inspect for visible injury and compare consciousness and neurological findings with baseline. If head injury occurred or cannot be excluded, activate the local head-injury pathway and commence neurological observations at the frequency and duration specified by that pathway.',
        'Assess for possible spinal injury, including new neck or back pain, midline tenderness, neurological symptoms, altered sensation or weakness, and concerning mechanism. Do not move the patient or test movement when spinal injury is suspected; maintain the position found as far as practicable and obtain urgent medical/emergency assistance according to local protocol.',
        'Assess for possible hip, pelvic or other fracture and significant soft-tissue injury. Ask about pain and inability to move, observe limb position, swelling, deformity, bruising or bleeding, and avoid unnecessary movement or weight-bearing. Do not perform forceful range-of-motion tests or attempt to reduce a deformity.',
        'Consider whether an acute medical event may have caused the fall, including syncope, arrhythmia, seizure, hypoglycaemia, stroke symptoms, infection or other deterioration. Report relevant symptoms and findings promptly; perform ECG, glucose testing or other investigations only as indicated by the clinical pathway and staff scope.',
        'Escalate promptly to the responsible clinician or emergency response team according to the patient’s condition and local criteria. Communicate suspected head injury, anticoagulant/antiplatelet exposure, loss of consciousness, possible fracture/spinal injury, abnormal observations, new neurological findings or unexplained deterioration without waiting for the assessment form to be completed.',
        'Do not decide independently that the patient is safe to get up. The responsible clinician and trained moving/handling team must determine the safe method and timing of movement, taking account of suspected injury, pain, patient ability, equipment and local policy. If injury is suspected, use the approved equipment and trained team; do not manually lift the patient from the floor.',
        'Once the patient has been assessed and moved using the approved plan, continue observations and reassessment at the frequency and duration specified by the local post-fall, head-injury or deterioration pathway. Reassess pain, neurological status, vital signs and new symptoms; escalate any deterioration immediately.',
        'Document objective findings, the patient’s and witnesses’ account, relevant medication risks, assessment and observation results with times, people notified, clinical advice, movement method, subsequent plan and patient response. Complete the facility incident report and handover according to local policy.',
        'Communicate the event and ongoing plan to the patient and, where appropriate and permitted, their family/carer and the multidisciplinary team. Ensure required follow-up review and individualized falls-prevention actions are arranged under the facility pathway.'
      ],
      safetyPrecautions: [
        'This is an immediate nursing assessment, not a definitive medical examination or authorization to move the patient. Follow the current jurisdictional and facility post-fall pathway and work within professional scope and competency.',
        'Life-saving assessment and treatment take priority. Activate emergency response and basic life support for an unresponsive patient or abnormal breathing; do not delay for documentation.',
        'Do not move the patient before assessing for possible head, spinal, hip, pelvic or other significant injury, except when movement is essential to remove immediate danger or deliver life-saving care. Suspected spinal injury requires urgent escalation and movement precautions.',
        'Do not pull, lift, stand or walk the patient from the floor. Do not use an improvised manual lift. The safe moving method must be selected by trained staff after injury assessment and in accordance with local equipment and handling policy.',
        'A head strike may be unwitnessed or not recalled. If head injury cannot be excluded, follow the local head-injury pathway, including neurological observations and escalation. Anticoagulant or antiplatelet exposure must be identified and communicated.',
        'Do not use a falls risk score to decide whether the patient needs a post-fall assessment or medical review. A score does not replace assessment of injury, acute illness or the circumstances of the fall.',
        'Do not apply one jurisdiction’s observation schedule, head injury threshold, medical review time or escalation score universally. Use the current approved local pathway.',
        'Do not diagnose fracture, concussion, stroke, syncope or other conditions from this procedure. Record objective findings and obtain timely medical assessment.',
        'Escalate immediately for airway or breathing compromise, shock or major bleeding, reduced consciousness, new neurological deficit, suspected spinal injury, suspected fracture, severe pain, chest pain, seizure, significant abnormal observations or any rapid deterioration.',
        'Preserve dignity, privacy and warmth while maintaining access for assessment. Do not leave the patient unattended when their condition or injury risk requires observation.'
      ]
    },
    evidenceClaims: [
      { id: 'B042-C01', claim: 'An adult inpatient fall requires prompt assessment for immediate threats, possible injury and acute medical causes before a safe method of movement is selected.', sourceIds: ['cec-post-fall-adult-assessment-2025', 'nice-ng249-falls-2025', 'wa-health-post-fall-multidisciplinary-guidelines-2023', 'world-falls-guidelines-2022'], status: 'evidence_mapped_local_review_required' },
      { id: 'B042-C02', claim: 'Head injury, possible spinal injury, suspected fracture, anticoagulant exposure and loss of consciousness require specific escalation and local pathway actions.', sourceIds: ['nice-ng249-falls-2025', 'wa-health-post-fall-multidisciplinary-guidelines-2023', 'rcp-post-fall-medical-examination-2025', 'cec-post-fall-adult-assessment-2025'], status: 'evidence_mapped_local_review_required' },
      { id: 'B042-C03', claim: 'Post-fall observation schedules, medical review times and movement methods must follow the current jurisdictional and facility protocol rather than a universal template.', sourceIds: ['nice-ng249-falls-2025', 'wa-health-post-fall-multidisciplinary-guidelines-2023', 'rcp-post-fall-medical-examination-2025'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [
      { id: 'B042-CONFLICT-01', topic: 'Post-fall assessment sequence and observation schedule', sources: ['cec-post-fall-adult-assessment-2025', 'nice-ng249-falls-2025', 'wa-health-post-fall-multidisciplinary-guidelines-2023'], resolution: 'Use the facility’s current approved assessment framework, observation frequency and escalation criteria; do not publish a universal schedule.', blocksPublication: true },
      { id: 'B042-CONFLICT-02', topic: 'Head injury, anticoagulant exposure and medical review timing', sources: ['nice-ng249-falls-2025', 'rcp-post-fall-medical-examination-2025'], resolution: 'Follow the current local head-injury and urgent medical review pathway; local thresholds and timeframes must be configured by jurisdiction.', blocksPublication: true },
      { id: 'B042-CONFLICT-03', topic: 'Safe movement from floor after suspected injury', sources: ['wa-health-post-fall-multidisciplinary-guidelines-2023', 'rcp-post-fall-medical-examination-2025', 'cec-post-fall-adult-assessment-2025'], resolution: 'Movement decisions and equipment selection require injury screening, trained staff and local manual-handling policy. Suspected spinal injury or fracture must not be moved using an improvised lift.', blocksPublication: true }
    ],
    proposedSections: ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video'],
    videoCandidateIds: ['cec-post-fall-management-adult-b042'],
    releaseRequirements: ['Jurisdiction and facility post-fall pathway verified', 'Head-injury and anticoagulation escalation rules configured locally', 'Safe movement equipment and trained response pathway confirmed', 'Qualified clinical reviewer recorded', 'Direct-observation competency checklist approved', 'Practical video reviewed in full and rights/accessibility cleared', 'Governed facility profile active']
  },
  {
    id: 'B-043',
    title: 'Implementing an individualized adult falls-prevention care plan',
    track: 'Basic',
    population: 'Adults aged 18 years and over in healthcare facilities',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.2-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Translate the patient’s assessed fall-related needs into practical, individualized bedside interventions.', 'Agree and communicate the prevention plan with the patient/carer and multidisciplinary team.', 'Reassess and update interventions when the patient’s condition, environment or mobility changes.'],
    workingDraft: {
      purpose: 'Put an individualized adult falls-prevention plan into daily bedside practice by matching each identified, modifiable risk factor to an appropriate intervention agreed with the patient and care team.',
      indications: ['An adult inpatient has an approved falls-prevention plan or identified fall-related risks requiring tailored interventions.', 'A patient’s admission, shift review, change in condition, mobility, cognition, medication or environment requires the existing prevention plan to be checked and updated.', 'A patient and/or carer needs clear information about the agreed measures to reduce falls while preserving safe mobility and independence.'],
      equipment: ['Current individualized falls assessment and prevention plan in the approved record.', 'Patient-specific bedside communication tool or care-plan display approved by the facility.', 'Call bell and any prescribed mobility aid or transfer equipment.', 'Appropriate non-slip footwear and patient-specific sensory aids, such as glasses or hearing aids.', 'Environmental safety items required by the plan, such as suitable lighting, reachable personal items or an appropriate chair.', 'Relevant medication record and access to prescriber/pharmacist or multidisciplinary review when indicated.', 'Hand-hygiene supplies and documentation/communication tools.'],
      steps: [
        'Review the current approved falls assessment and care plan with the patient. Confirm the specific factors identified for this patient, such as previous falls, impaired mobility or balance, postural symptoms, cognition or delirium, urgency/frequency of toileting, medication effects, vision/hearing needs, footwear, environmental hazards or attached equipment.',
        'Speak with the patient and, where appropriate and permitted, their family/carer. Ask what matters to them, what assistance they need, what they can do independently and what makes them feel unsafe. Check communication, language, cultural and cognitive needs and use an interpreter or accessible information when required.',
        'Confirm each identified risk factor is linked to a practical intervention in the current plan. Do not copy a generic bundle or use a falls risk score alone to decide care. If the assessment is incomplete, inconsistent or no longer reflects the patient, complete the locally approved reassessment and involve the responsible clinician as required.',
        'Agree the patient’s mobility and transfer support with the responsible team. Make the prescribed walking aid, transfer equipment and assistance level available and communicate when staff help is required. Do not impose bed rest or restrict mobility as a routine substitute for an individualized plan.',
        'Agree a toileting and continence support plan that reflects the patient’s usual pattern, urgency, mobility and preferences. Explain how and when the patient can request assistance and ensure the agreed support is delivered; do not assume a universal rounding or toileting interval.',
        'Check the bedside environment against the patient’s needs. Keep the route to the bathroom and chair clear, remove spills and avoid trailing cables, ensure adequate lighting for the patient’s needs, and place the call bell, phone, water and frequently used items within safe reach.',
        'Check that the patient has secure footwear and access to their prescribed glasses, hearing aids and other personal aids. Confirm that the walking aid is the correct prescribed device, in good condition and positioned where it can be reached safely without becoming a trip hazard.',
        'Review medicines and symptoms that may contribute to falls, such as sedation, dizziness, postural hypotension or urgency. Report concerns to the prescriber or pharmacist for review; do not stop, omit or change prescribed medicines independently.',
        'Implement any patient-specific cognitive, delirium, communication or supervision measures in the care plan. Use orientation, explanation, familiar routines and appropriate engagement. Do not assume that alarms, restraints, constant observation or bed rails are appropriate for every patient; follow the individualized plan, consent/capacity requirements and local policy.',
        'Check that attached equipment such as IV lines, oxygen tubing, drains and catheter tubing is secured and arranged to reduce entanglement while allowing prescribed treatment to continue. Obtain help for mobility when equipment makes independent movement unsafe.',
        'Explain the plan in plain language and check the patient can describe how to call for help and what assistance is available. Display or share the current plan using the facility-approved bedside communication method, protecting privacy and avoiding unnecessary disclosure of sensitive information.',
        'Communicate the tailored interventions at handover and to relevant members of the multidisciplinary team. Confirm that staff understand the patient’s mobility status, assistance needs, toileting plan, relevant symptoms and any environmental or equipment precautions.',
        'Reassess whether the interventions are being carried out and remain suitable at the frequency required by local policy and whenever there is a meaningful change, such as a fall, near miss, new medication, altered cognition, new weakness, postural symptoms, change in mobility or transfer status, or change of room/ward.',
        'Update the care plan and bedside communication tool when risks or interventions change. Remove outdated information promptly, document the reason for changes and the patient’s participation, and communicate updates to the team and patient/carer.',
        'Report and escalate repeated near falls, new dizziness or syncope, worsening confusion, medication-related concerns, unsafe equipment, inability to deliver the agreed assistance or any new clinical deterioration. Review the plan with the appropriate clinician and multidisciplinary team rather than adding blanket restrictions.',
        'At each handover, confirm the current individualized interventions are visible in the approved record, understood by the team and feasible with the available equipment and staffing. Document implementation, reassessment, patient education, agreed changes and unresolved concerns according to local policy.'
      ],
      safetyPrecautions: [
        'Use the facility’s current approved assessment and prevention pathway. Risk factors and interventions vary by patient, clinical setting and jurisdiction; do not present one scoring tool or intervention bundle as universally required.',
        'A risk score does not replace clinical judgement, patient discussion or individualized assessment. Do not use a score alone to label a patient safe or unsafe.',
        'Do not use bed rest, blanket mobility restriction, restraints or bed/chair alarms as automatic fall-prevention measures. They may cause harm or reduce independence and require individual justification, consent/capacity consideration and local policy.',
        'Do not change prescribed medicines, mobility status, weight-bearing instructions, observation level or supervision requirements independently. Refer decisions to the responsible clinician and relevant multidisciplinary professionals.',
        'Preserve dignity, privacy, choice and independence. Explain interventions and involve the patient/carer to the extent appropriate; do not display sensitive information where it can be seen by unauthorized people.',
        'Ensure the prevention plan is realistic and actionable. If required assistance, equipment or staffing is unavailable, escalate the gap and put the locally approved interim safety plan in place.',
        'Reassess after a fall or near miss and after any important change in condition, cognition, medication, mobility, equipment or environment. A previously appropriate plan may no longer be safe.',
        'Escalate new syncope, acute confusion, neurological symptoms, dizziness, marked weakness, suspected medication adverse effects or other deterioration for clinical assessment rather than treating these only as falls risks.',
        'No universal rounding interval, alarm indication, staffing ratio, footwear rule, mobility restriction or medication adjustment is specified. Apply the patient-specific plan and local governance.'
      ]
    },
    evidenceClaims: [
      { id: 'B043-C01', claim: 'An inpatient falls-prevention plan should link identified patient-specific and modifiable risk factors to tailored interventions, with the patient/carer and care team involved in agreeing and communicating the plan.', sourceIds: ['ahrq-fall-tips-acute-care-toolkit', 'nurse-led-acute-care-falls-review-2025', 'individualized-fall-prevention-acute-care-2018', 'australia-hospital-falls-guidelines-2025', 'ontario-health-falls-adults-quality-standard-2026'], status: 'evidence_mapped_local_review_required' },
      { id: 'B043-C02', claim: 'The plan should be implemented consistently and reviewed when the patient’s condition, mobility, medication, cognition, environment or care setting changes.', sourceIds: ['ahrq-fall-tips-acute-care-toolkit', 'nurse-led-acute-care-falls-review-2025', 'world-falls-guidelines-2022', 'ontario-health-falls-adults-quality-standard-2026'], status: 'evidence_mapped_local_review_required' },
      { id: 'B043-C03', claim: 'Fall prevention should preserve safe mobility, dignity and autonomy and should not rely on alarms, bed rest, blanket mobility restriction or a risk score alone.', sourceIds: ['nurse-led-acute-care-falls-review-2025', 'individualized-fall-prevention-acute-care-2018', 'world-falls-guidelines-2022', 'australia-hospital-falls-guidelines-2025', 'nice-ng249-falls-2025'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [
      { id: 'B043-CONFLICT-01', topic: 'Local falls assessment tools and intervention mapping', sources: ['ahrq-fall-tips-acute-care-toolkit', 'nice-ng249-falls-2025', 'world-falls-guidelines-2022'], resolution: 'Use the locally approved comprehensive assessment and patient-specific interventions; do not export the Morse score or another tool as a universal standard.', blocksPublication: true },
      { id: 'B043-CONFLICT-02', topic: 'Alarms, supervision, bed rails and mobility restrictions', sources: ['nurse-led-acute-care-falls-review-2025', 'world-falls-guidelines-2022', 'australia-hospital-falls-guidelines-2025'], resolution: 'Require individual assessment, patient-centred decision-making, local policy and review; no blanket intervention is recommended.', blocksPublication: true },
      { id: 'B043-CONFLICT-03', topic: 'Implementation frequency, documentation and staffing resources', sources: ['ahrq-fall-tips-acute-care-toolkit', 'ontario-health-falls-adults-quality-standard-2026'], resolution: 'Configure the bedside workflow, reassessment frequency and escalation route to each facility’s approved model and available resources.', blocksPublication: true }
    ],
    proposedSections: ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video'],
    videoCandidateIds: ['ahrq-fall-tips-care-planning-b043'],
    releaseRequirements: ['Jurisdiction and facility falls-prevention pathway verified', 'Approved assessment and intervention mapping configured locally', 'Patient/carer communication and privacy workflow validated', 'Qualified clinical reviewer recorded', 'Direct-observation competency checklist approved', 'Practical videos reviewed in full and rights/accessibility cleared', 'Governed facility profile active']
  },

  {
    id: 'B-044',
    title: 'Administering prescribed oxygen by standard nasal cannula to an adult',
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.2-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Verify the oxygen prescription, target range and prescribed delivery device.', 'Set up and apply a standard nasal cannula safely using the exact device instructions.', 'Monitor the patient’s response and oxygen safety and escalate deterioration or inadequate response.'],
    workingDraft: {
      purpose: 'Deliver a prescribed low-flow supplemental oxygen therapy to an adult using a standard nasal cannula, while maintaining the prescribed oxygen target and monitoring for response and complications.',
      indications: ['A valid prescription or locally authorized protocol specifies oxygen by standard nasal cannula, including the prescribed flow or titration instructions and target oxygen saturation range.', 'The patient requires supplemental oxygen and is clinically appropriate for standard nasal cannula under the current treatment plan.', 'The patient is being maintained on an established nasal-cannula oxygen prescription and requires routine setup, replacement or device checks.'],
      equipment: ['Valid oxygen prescription or authorized protocol specifying the delivery device, flow or titration instructions, target saturation range and monitoring plan.', 'Wall oxygen outlet or approved oxygen cylinder with the correct compatible flowmeter/regulator.', 'Standard adult nasal cannula and compatible oxygen tubing.', 'Pulse oximeter and other observation equipment required by the prescribed monitoring plan.', 'Oxygen-in-use signage and fire-safety equipment or precautions required by facility policy.', 'PPE and hand-hygiene supplies; skin-protection supplies if indicated by the patient’s plan and local policy.'],
      steps: [
        'Review the oxygen prescription or authorized protocol. Confirm the patient, indication, standard nasal cannula device, prescribed flow or titration instructions, target oxygen saturation range, monitoring frequency and any special precautions. Do not choose a target range or flow rate independently.',
        'Identify the patient using the approved identifiers, explain the treatment and obtain consent where possible. Check for relevant allergies or sensitivities to device materials and assess the patient’s ability to tolerate a nasal cannula.',
        'Assess and record the patient’s respiratory status before application as clinically appropriate: respiratory rate and effort, work of breathing, colour, level of consciousness, relevant observations and oxygen saturation. Confirm that the oximeter signal is reliable and interpret the reading alongside the clinical picture.',
        'If the patient is acutely deteriorating or has a life-threatening breathing problem, activate the emergency response and follow the local emergency oxygen protocol immediately. Do not delay emergency treatment while seeking a routine prescription; obtain urgent clinician review and a documented ongoing plan.',
        'Perform hand hygiene and use task-appropriate PPE. Check that the oxygen source is approved and functioning. Inspect the flowmeter/regulator, tubing and cannula for damage, contamination, kinks, loose connections or obstruction. Use equipment compatible with the oxygen outlet or cylinder.',
        'Connect the oxygen tubing to the prescribed oxygen source and the nasal cannula. Keep the oxygen source off until ready to apply and set the prescribed flow in accordance with the device instructions and local policy. Do not use a flow setting copied from another patient or video.',
        'Position the patient comfortably, usually upright or in the position prescribed for their condition. Gently place the cannula prongs into the nostrils in the orientation indicated by the manufacturer. Route the tubing over the ears or by the device’s designed method and adjust the slider or securing mechanism so it is secure without excessive pressure.',
        'Connect or confirm the oxygen source and set the prescribed flow using the calibrated flowmeter or cylinder regulator. Verify that oxygen is flowing through the cannula using the manufacturer-approved method; do not use a flame or other ignition source to test flow.',
        'Check that the cannula remains correctly positioned, the tubing is not kinked or trapped, and the patient is comfortable. Ensure the tubing does not create a trip or entanglement hazard and does not pull on the patient’s ears, nose or face.',
        'Reassess oxygen saturation, respiratory rate, work of breathing, colour, alertness and patient comfort at the time and frequency specified by the prescription and local monitoring protocol. Compare the response with the prescribed target range and the patient’s baseline.',
        'If the saturation is outside the prescribed target, the patient’s respiratory effort worsens or the patient becomes confused, drowsy, cyanosed or otherwise deteriorates, promptly assess equipment and cannula position while escalating to the responsible clinician/emergency response. Do not independently increase the flow beyond the authorized titration protocol.',
        'Inspect the nose, cheeks and areas around the ears for pressure, irritation or skin breakdown at the frequency appropriate to the patient and device. Reposition or protect the skin according to the device instructions and local policy, ensuring the cannula remains correctly placed.',
        'Provide oral/nasal comfort care as appropriate and check for dryness, irritation, bleeding or discomfort. Use humidification only when prescribed or required by the specific device/patient plan and local policy; do not add water or improvised substances to the oxygen system.',
        'Maintain oxygen fire-safety precautions. Keep oxygen away from smoking, flames, sparks, heat sources, oil, grease and petroleum-based products. Ensure the patient and visitors understand the no-smoking rule and local fire response instructions.',
        'Document the indication/prescription, device, prescribed setting, target range, baseline and follow-up observations, patient response, skin/device checks, education, escalation and any authorized changes according to local policy. Confirm that the ongoing oxygen plan is handed over.',
        'When oxygen is discontinued, do so only under the prescription or authorized protocol. Remove and dispose of single-use equipment or clean reusable components according to manufacturer instructions and infection-prevention policy. Perform hand hygiene.'
      ],
      safetyPrecautions: [
        'This procedure is limited to a standard low-flow nasal cannula for adults. It does not cover high-flow nasal oxygen, neonatal or paediatric oxygen, tracheostomy oxygen, masks, non-invasive ventilation, ventilators or emergency airway management.',
        'Oxygen is a prescribed treatment. Confirm the prescription or authorized protocol, target saturation range, device and flow/titration instructions. Do not select a target or independently titrate outside the authorized protocol.',
        'Adult target ranges vary by jurisdiction and clinical condition, including risk of hypercapnic respiratory failure. Do not copy numeric target ranges or flow rates from another country, patient or video.',
        'Do not delay emergency response for a patient with life-threatening respiratory compromise. Follow the local emergency oxygen protocol and obtain urgent clinician review for the ongoing prescription.',
        'Do not use oil, grease, petroleum jelly or petroleum-based products on oxygen equipment or near oxygen delivery. Keep oxygen away from flames, smoking, sparks and heat sources.',
        'Do not use damaged, contaminated, incompatible or obstructed equipment. Do not improvise connectors, add water or use unprescribed humidification.',
        'Pulse oximetry is an estimate and can be affected by poor perfusion, movement, nail products, device factors and skin pigmentation. Assess the patient and signal quality; do not rely on a single SpO2 value when the clinical picture suggests deterioration.',
        'Monitor for worsening work of breathing, altered consciousness, cyanosis, chest pain, inadequate response, pressure injury, nasal irritation or bleeding. Escalate promptly according to local policy.',
        'Do not discontinue prescribed oxygen simply because a single saturation reading is within range. Weaning and discontinuation require an authorized plan and appropriate reassessment.',
        'No universal flow rate, saturation target, humidification rule, monitoring interval or weaning threshold is specified. Follow the patient-specific prescription, device IFU and local jurisdiction/facility policy.'
      ]
    },
    evidenceClaims: [
      { id: 'B044-C01', claim: 'Oxygen delivery requires a valid prescription or authorized protocol with a patient-appropriate target saturation range and device/flow instructions; targets differ across jurisdictions and clinical conditions.', sourceIds: ['bts-adult-oxygen-guideline', 'tsanz-acute-oxygen-adults-position-statement'], status: 'evidence_mapped_local_review_required' },
      { id: 'B044-C02', claim: 'Standard nasal cannula setup, application, monitoring and skin checks must follow the exact device instructions and patient response; pulse oximetry must be interpreted with clinical assessment.', sourceIds: ['bts-adult-oxygen-guideline', 'tsanz-acute-oxygen-adults-position-statement', 'fda-pulse-oximeter-basics'], status: 'evidence_mapped_local_review_required' },
      { id: 'B044-C03', claim: 'Oxygen-enriched environments increase fire risk; oxygen equipment and surrounding materials must be kept away from ignition sources, oil and grease.', sourceIds: ['bts-adult-oxygen-guideline', 'tsanz-acute-oxygen-adults-position-statement'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [
      { id: 'B044-CONFLICT-01', topic: 'Adult oxygen target saturation and flow/titration instructions', sources: ['bts-adult-oxygen-guideline', 'tsanz-acute-oxygen-adults-position-statement'], resolution: 'Configure target ranges and authorized titration from the current jurisdiction/facility guideline and patient-specific prescription; no numeric default is published.', blocksPublication: true },
      { id: 'B044-CONFLICT-02', topic: 'Humidification and device configuration', sources: ['bts-adult-oxygen-guideline', 'tsanz-acute-oxygen-adults-position-statement'], resolution: 'Follow the exact cannula/flowmeter IFU and local policy; humidification is not treated as universally required.', blocksPublication: true },
      { id: 'B044-CONFLICT-03', topic: 'Pulse oximetry accuracy and escalation', sources: ['fda-pulse-oximeter-basics', 'bts-adult-oxygen-guideline'], resolution: 'Use clinical assessment, signal quality and local escalation criteria; do not rely on a single pulse-oximeter value.', blocksPublication: true }
    ],
    proposedSections: ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video'],
    videoCandidateIds: ['doctor-aliya-oxygen-therapy-b044-b045', 'harrogate-nhs-nasal-cannula-oxygen-b044'],
    releaseRequirements: ['Jurisdiction and adult oxygen guideline verified', 'Prescription, target range and authorized titration rules configured locally', 'Exact nasal cannula and oxygen-source IFU confirmed', 'Qualified clinical reviewer recorded', 'Direct-observation competency checklist approved', 'Practical video reviewed in full with relevant nasal-cannula segment identified and rights/accessibility cleared', 'Governed facility profile active']
  },
  {
    id: 'B-045',
    title: 'Administering prescribed oxygen by simple face mask to an adult',
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.2-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ['Verify the oxygen prescription, target range and simple-mask operating requirements.', 'Set up and fit a standard simple oxygen mask without obstructing its exhalation ports.', 'Monitor response, mask tolerance and oxygen safety and escalate inadequate response.'],
    workingDraft: {
      purpose: 'Deliver prescribed supplemental oxygen to an adult using a standard simple face mask, ensuring the prescribed oxygen target and device-specific minimum operating flow are maintained.',
      indications: ['A valid prescription or authorized protocol specifies a standard simple face mask and includes the prescribed flow or titration instructions, target saturation range and monitoring plan.', 'The patient requires supplemental oxygen by simple mask and is appropriate for this device under the current treatment plan.', 'The patient is receiving an established simple-mask oxygen prescription and requires routine setup, replacement or device checks.'],
      equipment: ['Valid oxygen prescription or authorized protocol specifying the simple-mask device, prescribed flow/titration instructions, target saturation range and monitoring plan.', 'Standard adult simple oxygen face mask with compatible oxygen tubing.', 'Approved wall oxygen outlet or oxygen cylinder with compatible flowmeter/regulator.', 'Pulse oximeter and other observation equipment required by the prescribed monitoring plan.', 'Exact mask manufacturer instructions, including minimum operating flow and fit guidance.', 'Oxygen-in-use signage and fire-safety precautions required by facility policy.', 'PPE and hand-hygiene supplies; skin-protection supplies if indicated.'],
      steps: [
        'Review the oxygen prescription or authorized protocol. Confirm the patient, indication, standard simple face mask, prescribed flow or titration instructions, target saturation range and monitoring frequency. Check the exact mask instructions for its minimum operating flow before preparing the device.',
        'Identify the patient using approved identifiers, explain the treatment and obtain consent where possible. Ask about mask tolerance, anxiety, nausea, vomiting risk, facial injury or other factors that may affect safe use; escalate concerns if the device may not be suitable.',
        'Assess and record respiratory status before application as clinically appropriate: respiratory rate and effort, work of breathing, colour, level of consciousness, relevant observations and oxygen saturation. Confirm the oximeter signal is reliable and interpret the reading alongside the clinical picture.',
        'If the patient is acutely deteriorating or has a life-threatening breathing problem, activate the emergency response and follow the local emergency oxygen protocol immediately. Do not delay emergency treatment while seeking a routine prescription; obtain urgent clinician review and a documented ongoing plan.',
        'Perform hand hygiene and use task-appropriate PPE. Inspect the mask, elastic strap, tubing and connectors for damage, contamination, obstruction or loose connections. Confirm the mask is a standard simple mask, not a Venturi mask, non-rebreather mask or another oxygen interface.',
        'Connect the oxygen tubing to the mask and prescribed oxygen source using compatible connectors. Keep the oxygen source off until ready to apply. Check the oxygen outlet/flowmeter or cylinder regulator is functioning and the tubing is not kinked.',
        'Before placing the mask on the patient, set the prescribed flow at or above the minimum operating flow stated by the exact mask manufacturer and local policy. Never operate a simple mask below its specified minimum, because inadequate flow can allow carbon dioxide rebreathing. Do not substitute a flow rate from another mask or patient.',
        'Position the patient comfortably, usually upright or in the position prescribed. Place the mask over the nose and mouth, mould the nose clip gently if the model includes one, and secure the elastic strap so the mask is stable without excessive pressure. Ensure the mask does not obstruct the eyes or cause undue discomfort.',
        'Check that the mask exhalation openings remain uncovered and unobstructed. Do not tape over ports, place bedding over the mask or use a mask with blocked vents. Confirm the tubing is connected, oxygen is flowing and the prescribed setting is maintained.',
        'Reassess oxygen saturation, respiratory rate, work of breathing, colour, alertness and patient comfort at the time and frequency specified by the prescription and local monitoring protocol. Compare the response with the prescribed target range and baseline.',
        'If saturation is outside the prescribed target, respiratory effort worsens or the patient becomes confused, drowsy, cyanosed or otherwise deteriorates, promptly assess mask position, tubing and oxygen source while escalating to the responsible clinician/emergency response. Do not independently increase flow beyond the authorized titration protocol.',
        'Inspect the bridge of the nose, cheeks, ears and other contact points for pressure, irritation or skin breakdown. Adjust fit or apply approved skin protection according to the device instructions and local policy without compromising the mask seal or obstructing vents.',
        'If the patient needs to eat, drink, communicate or receive oral care, follow the individualized plan and local policy for temporary mask removal and an appropriate alternative oxygen interface. Do not leave a patient who requires oxygen without prescribed support during these activities.',
        'Maintain oxygen fire-safety precautions. Keep oxygen away from smoking, flames, sparks, heat sources, oil, grease and petroleum-based products. Explain the no-smoking rule and local fire response instructions to the patient and visitors.',
        'Document the indication/prescription, mask type, prescribed setting, manufacturer minimum-flow check, target range, baseline and follow-up observations, patient response, skin/mask checks, education, escalation and authorized changes according to local policy. Hand over the ongoing oxygen plan.',
        'Discontinue oxygen only under the prescription or authorized protocol. Remove and dispose of single-use equipment or clean reusable components according to manufacturer instructions and infection-prevention policy. Perform hand hygiene.'
      ],
      safetyPrecautions: [
        'This procedure applies only to a standard simple face mask for adults. It does not cover Venturi masks, non-rebreather/reservoir masks, aerosol masks, tracheostomy oxygen, high-flow nasal oxygen, paediatric/neonatal oxygen, non-invasive ventilation or ventilators.',
        'Confirm the valid prescription or authorized protocol, patient-specific target range, prescribed flow/titration and exact mask model. Adult target ranges differ by jurisdiction and clinical condition; do not select a target or setting independently.',
        'Never run a simple face mask below the minimum operating flow specified by its manufacturer. Inadequate flow can permit carbon dioxide rebreathing. The minimum depends on the exact device; no universal numeric setting is stated here.',
        'Keep all exhalation ports open. Do not cover, tape, block or modify the mask vents, and do not use a damaged or obstructed mask.',
        'A simple mask may not be appropriate for a patient who cannot tolerate it, cannot protect their airway, has significant vomiting risk, or needs a different level or type of respiratory support. Escalate for clinical review and use the prescribed alternative device.',
        'Do not leave a patient without prescribed oxygen when the mask is removed for eating, drinking or care. Follow the individualized plan for an alternative interface and supervision.',
        'Do not use oil, grease, petroleum jelly or petroleum-based products on oxygen equipment or near oxygen delivery. Keep oxygen away from flames, smoking, sparks and heat sources.',
        'Pulse oximetry is an estimate and can be affected by poor perfusion, movement, nail products, device factors and skin pigmentation. Assess the patient and signal quality; do not rely on a single SpO2 value when the clinical picture suggests deterioration.',
        'Monitor for worsening work of breathing, altered consciousness, cyanosis, chest pain, inadequate response, pressure injury, claustrophobia, skin irritation or inability to maintain the mask. Escalate promptly according to local policy.',
        'Do not discontinue prescribed oxygen based on a single saturation reading. Weaning and discontinuation require an authorized plan and appropriate reassessment.',
        'No universal flow rate, saturation target, mask minimum flow, humidification rule, monitoring interval or weaning threshold is specified. Follow the patient-specific prescription, exact mask IFU and local policy.'
      ]
    },
    evidenceClaims: [
      { id: 'B045-C01', claim: 'Standard simple masks must be distinguished from Venturi, non-rebreather, aerosol, high-flow and ventilatory support devices because operating characteristics and clinical indications differ.', sourceIds: ['bts-adult-oxygen-guideline', 'tsanz-acute-oxygen-adults-position-statement'], status: 'evidence_mapped_local_review_required' },
      { id: 'B045-C02', claim: 'The simple-mask minimum operating flow is device-specific and must be followed to reduce carbon dioxide rebreathing risk; do not use a universal setting.', sourceIds: ['bts-adult-oxygen-guideline', 'tsanz-acute-oxygen-adults-position-statement'], status: 'evidence_mapped_local_review_required' },
      { id: 'B045-C03', claim: 'Oxygen delivery requires a prescribed target and monitoring; pulse oximetry should be interpreted alongside clinical assessment and signal quality.', sourceIds: ['bts-adult-oxygen-guideline', 'tsanz-acute-oxygen-adults-position-statement', 'fda-pulse-oximeter-basics'], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [
      { id: 'B045-CONFLICT-01', topic: 'Adult oxygen target saturation and prescribed flow', sources: ['bts-adult-oxygen-guideline', 'tsanz-acute-oxygen-adults-position-statement'], resolution: 'Configure patient-specific targets and authorized titration from the current jurisdiction/facility guideline and prescription; no numeric default is published.', blocksPublication: true },
      { id: 'B045-CONFLICT-02', topic: 'Simple-mask minimum operating flow and device specifications', sources: ['bts-adult-oxygen-guideline', 'tsanz-acute-oxygen-adults-position-statement'], resolution: 'Confirm the exact mask model and its manufacturer IFU. The device-specific minimum must be configured before publication; do not publish a universal number.', blocksPublication: true },
      { id: 'B045-CONFLICT-03', topic: 'Mask tolerance, eating/drinking and alternative oxygen interface', sources: ['bts-adult-oxygen-guideline', 'tsanz-acute-oxygen-adults-position-statement'], resolution: 'Follow the patient-specific plan and local policy for alternative interfaces and supervision; do not leave a patient without prescribed oxygen.', blocksPublication: true }
    ],
    proposedSections: ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video'],
    videoCandidateIds: ['doctor-aliya-simple-mask-oxygen-b045'],
    releaseRequirements: ['Jurisdiction and adult oxygen guideline verified', 'Prescription, target range and authorized titration rules configured locally', 'Exact simple-mask model and manufacturer minimum operating flow confirmed', 'Qualified clinical reviewer recorded', 'Direct-observation competency checklist approved', 'Practical video reviewed in full with simple-mask segment identified and rights/accessibility cleared', 'Governed facility profile active']
  },
  {
    id: 'B-046',
    title: 'Administration of a prescribed nebulized treatment',
    workingDraft: {
          "purpose": "Administer a prescribed nebulized medication using the compatible nebulizer system, monitoring the patient's response and maintaining medication and infection-prevention safety.",
          "indications": [
                "A prescriber has ordered a nebulized medication for an adult patient and the route/device are appropriate.",
                "The patient requires a prescribed inhaled treatment and is able to use the selected interface or has an approved assisted-delivery plan."
          ],
          "equipment": [
                "Current medication order and medication administration record.",
                "Prescribed nebulized medication and compatible diluent if specified by the order/product.",
                "Compatible nebulizer chamber, mask or mouthpiece, tubing and compressor or approved gas-driven source.",
                "PPE and hand hygiene supplies; eye protection where splash risk exists.",
                "Monitoring equipment appropriate to the patient's condition and emergency assistance access."
          ],
          "steps": [
                "Verify patient identity, medication order, indication, allergies, medication rights, prescribed dose, route, timing and any patient-specific precautions.",
                "Check the medication name, formulation, expiry, integrity and compatibility with the nebulizer chamber and other prescribed medicines. Do not mix medicines unless compatibility is confirmed by an authorized source.",
                "Assess baseline respiratory status, symptoms, pulse/oxygenation and other observations required by the care plan. Identify any contraindication or previous adverse reaction and escalate concerns.",
                "Perform hand hygiene and apply PPE. Prepare the medication using the approved aseptic medication-preparation process and exact product instructions.",
                "Assemble the nebulizer chamber, tubing and interface according to the manufacturer instructions. Add only the prescribed medication and any specified diluent.",
                "Position the patient comfortably, usually upright when clinically appropriate. Explain the treatment and demonstrate the correct mouthpiece or mask seal and breathing method.",
                "Connect the device to the prescribed compressor or gas source. Use only the device-specific setup and prescribed source/flow; do not select a universal flow setting.",
                "Start treatment and observe the patient for correct device function, aerosol delivery, tolerance, respiratory distress, tremor, palpitations or other medication effects.",
                "Stop and seek urgent help if severe adverse reaction, paradoxical worsening, chest pain, significant desaturation or acute deterioration occurs.",
                "When treatment is complete, switch off and disconnect the device safely. Clean, disinfect, dry and store reusable components according to the exact IFU and local policy.",
                "Reassess respiratory symptoms and observations as required by the plan. Document medication, dose, device, response, adverse effects and escalation."
          ],
          "safetyPrecautions": [
                "Administer only the prescribed medication, dose and route; do not substitute formulations or combine medications without compatibility confirmation.",
                "Nebulizer flow/source settings and cleaning procedures are device-specific; follow the exact manufacturer instructions.",
                "Use infection-prevention measures and patient-dedicated or reprocessed equipment as required by policy.",
                "Monitor for adverse effects and paradoxical bronchospasm or worsening respiratory distress.",
                "Do not delay emergency escalation when the patient deteriorates; nebulized therapy is not a substitute for urgent airway/respiratory support.",
                "Use appropriate PPE where aerosol exposure is a concern and follow organism-specific precautions."
          ],
          "evidenceSourceIds": [
                "nice-ng245-bts-nice-sign-asthma-2024",
                "gina-asthma-summary-2025",
                "who-medication-without-harm-policy-2024",
                "msf-nebulizer-administration-video-2025",
                "military-health-aerosolized-drugs-ipc",
                "ncbi-respiratory-assessment-ch10",
                "who-standard-precautions-2022",
                "cdc-core-infection-prevention-practices"
          ],
          "videoCandidateIds": [
                "msf-nebulizer-administration-b046"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Verify medication order, patient, formulation, dose, route and device compatibility.","Prepare and administer using approved nebulizer setup and infection-control process.","Monitor response/adverse effects and document administration."],
    evidenceClaims: [
      { id: 'B046-C01', claim: 'Nebulized medication is administered only against a valid prescription or authorized protocol, with verification of patient, medication, formulation, dose, route, timing, allergies and device compatibility under the applicable medication-administration policy.', sourceIds: ["nice-ng245-bts-nice-sign-asthma-2024","gina-asthma-summary-2025","who-medication-without-harm-policy-2024"], status: 'evidence_mapped_local_review_required' },
      { id: 'B046-C02', claim: 'The nebulizer interface, assembly, driving gas or compressor, flow setting, dilution and treatment duration depend on the prescribed medication, device instructions and local protocol; no universal settings or dose are approved.', sourceIds: ["msf-nebulizer-administration-video-2025","military-health-aerosolized-drugs-ipc","nice-ng245-bts-nice-sign-asthma-2024"], status: 'evidence_mapped_local_review_required' },
      { id: 'B046-C03', claim: 'Nursing care includes baseline assessment, monitoring during treatment for response and adverse effects, post-treatment reassessment, documentation and escalation using the locally approved respiratory pathway.', sourceIds: ["gina-asthma-summary-2025","ncbi-respiratory-assessment-ch10","who-standard-precautions-2022"], status: 'evidence_mapped_local_review_required' },
      { id: 'B046-C04', claim: 'Nebulizer components and patient interfaces require cleaning, disinfection or reprocessing according to the exact manufacturer instructions and facility infection-prevention policy; do not share patient-specific components contrary to policy.', sourceIds: ["who-standard-precautions-2022","military-health-aerosolized-drugs-ipc","cdc-core-infection-prevention-practices"], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B046-CONFLICT-01', topic: 'Prescription, device, laboratory and local escalation requirements', sources: ["nice-ng245-bts-nice-sign-asthma-2024","gina-asthma-summary-2025","who-standard-precautions-2022"], resolution: 'Medication/formulation, dilution, driving gas or compressor, flow setting, interface, duration, monitoring and reprocessing are medication/device/facility-specific. Oxygen is not an automatic driving gas; follow prescription, device IFU and local respiratory/oxygen policy. No generic dose, setting or duration is approved.', blocksPublication: true }],
    proposedSections: ['Order/prescription and patient verification', 'Device/specimen preparation', 'Locally approved technique', 'Monitoring and documentation', 'Stop criteria and escalation'],
    videoCandidateIds: ['msf-nebulizer-administration-b046'],
    releaseRequirements: ['Country/subnational policy, adult applicability and learner scope verified', 'Valid prescription/authorized protocol and medication-specific checks confirmed', 'Exact nebulizer model, medication formulation, interface and compressor/oxygen source matched to IFU and local policy', 'Qualified nursing and respiratory-care/pharmacy reviewer recorded as appropriate', 'Direct-observation competency checklist approved for medication administration, monitoring and documentation', 'Practical video fully reviewed; dose, flow, dilution, gas and duration are not copied without local authorization; rights/accessibility cleared']
  },
  {
    id: 'B-047',
    title: 'Coaching and monitoring use of an incentive spirometer',
    workingDraft: {
          "purpose": "Coach an adult patient to use an incentive spirometer correctly when prescribed or included in the respiratory care plan, and monitor technique, tolerance and response.",
          "indications": [
                "An adult has been prescribed or advised to use an incentive spirometer as part of a respiratory care or postoperative plan.",
                "The patient requires coaching and monitoring to support sustained inspiratory effort and participation in the prescribed respiratory exercises."
          ],
          "equipment": [
                "Patient-specific incentive spirometer of the prescribed type and its manufacturer instructions.",
                "Hand hygiene supplies and patient education materials.",
                "Pain assessment and respiratory monitoring equipment as indicated by the care plan."
          ],
          "steps": [
                "Verify patient identity, the clinical plan and the specific device selected. Check that the patient is appropriate for the device and can understand or participate in the technique.",
                "Explain the purpose and demonstrate the device, including the mouthpiece, indicator/feedback mechanism and patient-specific target if one has been prescribed.",
                "Position the patient upright or in the position specified by the care plan. Address pain, nausea, fatigue or other barriers through the appropriate authorized pathway.",
                "Ask the patient to exhale normally, seal the lips around the mouthpiece and inhale slowly and steadily through the device as demonstrated for that model.",
                "Coach the patient to maintain the inspiratory effort and use the device feedback without forcing a breath or becoming distressed. Follow the specific device instructions for any breath-hold or pause.",
                "Allow rest between attempts and encourage supported coughing or other prescribed respiratory exercises where included in the care plan.",
                "Observe technique, patient tolerance, symptoms and any change in respiratory effort. Do not impose a universal target volume or repetition schedule.",
                "Reinforce the individualized plan and ensure the device is clean, labelled and stored for the patient according to infection-prevention policy.",
                "Document education, device type, prescribed target if applicable, patient return demonstration, tolerance, barriers and escalation."
          ],
          "safetyPrecautions": [
                "Use the patient's prescribed device and individualized goal; do not apply a universal volume, frequency or repetition target.",
                "Stop and reassess if the patient develops dizziness, severe pain, breathlessness, chest pain or distress.",
                "Incentive spirometry does not replace mobilization, analgesia, coughing, airway clearance or other prescribed interventions.",
                "Do not encourage forceful or rapid inhalation if the device instructions require a slow sustained breath.",
                "Clean and store the device according to manufacturer instructions and local policy; avoid sharing patient-specific mouthpieces."
          ],
          "evidenceSourceIds": [
                "ncbi-incentive-spirometry-2026",
                "openstax-respiratory-system-incentive-spirometry-2023",
                "aarc-airway-clearance-guideline-2013"
          ],
          "videoCandidateIds": [
                "registerednurserern-incentive-spirometry-b047",
                "archer-review-incentive-spirometry-b047"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Confirm indication and device in the approved care plan.","Assess ability to participate and demonstrate manufacturer-approved technique.","Check performance/tolerance and document concerns."],
    evidenceClaims: [
      { id: 'B047-C01', claim: 'Nurses and respiratory-care professionals may teach patients to use an incentive spirometer, establish individualized goals when indicated and monitor the patient’s ability and response; the device should not be prescribed or applied as a routine stand-alone intervention for every postoperative patient.', sourceIds: ["ncbi-incentive-spirometry-2026","openstax-respiratory-system-incentive-spirometry-2023","aarc-airway-clearance-guideline-2013"], status: 'evidence_mapped_local_review_required' },
      { id: 'B047-C02', claim: 'Patient coaching should include a nurse demonstration, assessment of understanding and a patient return demonstration; adapt the teaching to cognition, hearing, pain, mobility and the exact device design.', sourceIds: ["openstax-respiratory-system-incentive-spirometry-2023","ncbi-incentive-spirometry-2026"], status: 'evidence_mapped_local_review_required' },
      { id: 'B047-C03', claim: 'Inspiratory target, frequency, breath-hold duration and progression must be individualized to the patient, device, indication and care plan; no universal volume or repetition schedule is approved.', sourceIds: ["ncbi-incentive-spirometry-2026","openstax-respiratory-system-incentive-spirometry-2023"], status: 'evidence_mapped_local_review_required' },
      { id: 'B047-C04', claim: 'Incentive spirometry should be integrated with the broader pulmonary-care plan, including appropriate analgesia, positioning, early mobilization, directed coughing and secretion clearance as prescribed or locally indicated.', sourceIds: ["ncbi-incentive-spirometry-2026","aarc-airway-clearance-guideline-2013","openstax-respiratory-system-incentive-spirometry-2023"], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B047-CONFLICT-01', topic: 'Prescription, device, laboratory and local escalation requirements', sources: ["ncbi-incentive-spirometry-2026","aarc-clinical-practice-guideline-index","nmc-standards-proficiency-nurses-2024"], resolution: 'Indication, device type, inspiratory target, breath-hold duration, repetition frequency, progression and stopping criteria vary with patient and local care plan. Incentive spirometry is not a stand-alone substitute for mobilization, analgesia, positioning or other pulmonary care; do not assume routine use for every postoperative patient.', blocksPublication: true }],
    proposedSections: ['Order/prescription and patient verification', 'Device/specimen preparation', 'Locally approved technique', 'Monitoring and documentation', 'Stop criteria and escalation'],
    videoCandidateIds: ['registerednurserern-incentive-spirometry-b047','archer-review-incentive-spirometry-b047'],
    releaseRequirements: ['Adult applicability, indication and local care-plan requirements verified', 'Exact incentive spirometer model and manufacturer instructions confirmed', 'Qualified nursing/respiratory-care reviewer recorded', 'Individualized target and monitoring documentation pathway approved', 'Direct-observation checklist includes nurse demonstration, patient teach-back/return demonstration, tolerance and reassessment', 'Practical videos fully reviewed; no universal repetition schedule or target copied; rights/accessibility cleared']
  },
  {
    id: 'B-048',
    title: 'Adult peak expiratory flow measurement',
    workingDraft: {
          "purpose": "Measure adult peak expiratory flow using the correct meter and technique when indicated by the patient's asthma or respiratory action plan, and document the result in context.",
          "indications": [
                "A clinician has requested peak expiratory flow measurement as part of an adult respiratory assessment or asthma action plan.",
                "The patient has been instructed to monitor peak flow and requires supervised technique or review.",
                "A repeat measurement is required to assess change or response under the prescribed plan."
          ],
          "equipment": [
                "Peak flow meter appropriate to the patient and exact manufacturer instructions.",
                "Single-patient mouthpiece or approved disposable mouthpiece.",
                "Hand hygiene supplies and observation chart/action plan."
          ],
          "steps": [
                "Verify patient identity, indication, prescribed monitoring plan and the patient's usual or personal-best reference if documented.",
                "Check the meter is clean, intact, reset and appropriate for the patient. Attach a clean mouthpiece if required.",
                "Explain and demonstrate the technique. Ask the patient to stand or sit upright in the position specified by the plan.",
                "Reset the indicator to the starting position. Ask the patient to take a full breath in, seal lips tightly around the mouthpiece and blow out once as hard and fast as possible.",
                "Record the displayed value and repeat the manoeuvre according to the device instructions and local action plan, allowing the patient to rest as needed.",
                "Use the best acceptable result or the method specified by the patient's plan. Do not average readings unless the local protocol specifically directs it.",
                "Compare the result with the patient's documented personal best or action-plan zones, if available, and assess symptoms and respiratory effort.",
                "Escalate a result or symptom pattern that meets the patient's action-plan instructions or local emergency criteria. Do not delay emergency treatment for repeated measurements when the patient is distressed.",
                "Clean or dispose of the mouthpiece and meter according to the manufacturer instructions and local infection-prevention policy. Document results, technique, symptoms and escalation."
          ],
          "safetyPrecautions": [
                "Use the exact meter instructions and the patient's individualized action plan; predicted values and action zones are patient-specific.",
                "Do not use peak flow as the sole measure of respiratory severity or delay escalation when the patient is acutely breathless.",
                "Poor technique, effort, fatigue, coughing or mouth leak can affect results; document an unreliable attempt and repeat only if safe.",
                "Do not share mouthpieces and clean reusable meters according to policy.",
                "Use the same meter for serial monitoring when the plan requires consistent comparison."
          ],
          "evidenceSourceIds": [
                "acep-adult-pef-policy-2025",
                "ncbi-peak-flow-measurement-2024",
                "nice-ng245-bts-nice-sign-asthma-2024"
          ],
          "videoCandidateIds": [
                "euforea-peak-flow-b048",
                "acm-academy-pefr-osce-b048",
                "american-lung-association-peak-flow-b048"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Check patient suitability and meter condition/IFU.","Perform the locally approved measurement technique and record units/context.","Recognize unreliable effort or device issues and communicate results through the local pathway."],
    evidenceClaims: [{ id: 'B048-C01', claim: 'Measurement does not authorize diagnosis or independent changes to an asthma action plan.', sourceIds: ["acep-adult-pef-policy-2025","ncbi-peak-flow-measurement-2024","nice-ng245-bts-nice-sign-asthma-2024"], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [{ id: 'B048-CONFLICT-01', topic: 'Prescription, device, laboratory and local escalation requirements', sources: ["acep-adult-pef-policy-2025","ncbi-peak-flow-measurement-2024","nice-ng245-bts-nice-sign-asthma-2024"], resolution: 'Meter type, number of attempts, best-of readings, predicted/personal-best reference and action thresholds must follow the approved pathway; no universal cut-off is set.', blocksPublication: true }],
    proposedSections: ['Order/prescription and patient verification', 'Device/specimen preparation', 'Locally approved technique', 'Monitoring and documentation', 'Stop criteria and escalation'],
    videoCandidateIds: ["euforea-peak-flow-b048"],
    releaseRequirements: ['Country/subnational policy and learner scope verified', 'Prescription or requested test requirements confirmed', 'Exact device IFU or laboratory manual matched', 'Qualified clinical reviewer recorded', 'Direct-observation competency checklist approved', 'Practical video fully reviewed and rights/accessibility cleared']
  },
  {
    id: 'B-049',
    title: 'Acquisition of a standard 12-lead ECG',
    workingDraft: {
          "purpose": "Acquire a technically adequate standard 12-lead ECG recording for clinician interpretation, ensuring correct patient identification, electrode placement, signal quality and timely escalation of urgent symptoms.",
          "indications": [
                "A clinician has requested a standard 12-lead ECG.",
                "The patient presents with symptoms or a clinical concern for which a 12-lead ECG is indicated under the local pathway.",
                "Repeat recording is requested to assess change or monitor a clinical condition."
          ],
          "equipment": [
                "12-lead ECG machine with functioning leads, cables and power/battery.",
                "Compatible electrodes and skin-preparation supplies.",
                "Patient gown/drape and privacy provisions.",
                "PPE and hand hygiene supplies.",
                "ECG paper or electronic recording system and patient identification details."
          ],
          "steps": [
                "Verify patient identity using the approved identifiers and confirm the request/clinical indication. Do not delay emergency response for a routine ECG when the patient is unstable.",
                "Explain the procedure, obtain consent, provide privacy and position the patient comfortably, usually supine when tolerated. Record if the patient cannot lie flat.",
                "Check the ECG machine, lead wires, electrodes, paper/electronic storage and date/time settings. Ensure the device is ready and maintained.",
                "Prepare the skin as needed by local policy and manufacturer instructions; ensure electrode contact areas are clean and dry. Manage hair only using an approved method if necessary.",
                "Identify anatomical landmarks and place limb and chest electrodes using the standard 12-lead placement diagram taught by the facility. Do not estimate chest positions from memory when landmarks are uncertain.",
                "Connect each lead to the correct electrode and check for secure contact, cable tension and patient comfort.",
                "Ask the patient to remain still and avoid talking during acquisition. Record the tracing and inspect it for artifact, lead-off messages or technical inadequacy.",
                "If the tracing is poor, check electrode contact, placement, patient movement and cable connections, then repeat only as clinically appropriate. Do not alter electrode positions to make the tracing appear normal.",
                "Label the ECG with correct patient identifiers, date/time and required clinical context. Ensure the tracing reaches the responsible clinician promptly.",
                "If symptoms suggest an acute emergency or the tracing/device flags a critical concern, alert the responsible clinician immediately; do not independently diagnose or delay escalation.",
                "Document acquisition time, technical issues, repeat recordings and handover."
          ],
          "safetyPrecautions": [
                "Correct anatomical electrode placement is essential; misplaced chest leads can alter the tracing and interpretation.",
                "Do not delay urgent assessment or treatment while obtaining a routine ECG in an unstable patient.",
                "Maintain patient privacy and warmth while exposing only the areas needed for electrode placement.",
                "Do not interpret or diagnose from the tracing unless specifically trained and authorized; promptly communicate urgent concerns.",
                "Use clean, compatible electrodes and follow machine instructions; remove adhesive carefully to protect fragile skin.",
                "Ensure correct patient identification on both the machine and saved tracing."
          ],
          "evidenceSourceIds": [
                "nursing-standard-12lead-ecg-2025",
                "acc-aha-ecg-competence-statement",
                "openrn-ecg-recording-skill-2023",
                "uhb-nhs-ecg-recording-training-2025",
                "scst-recording-12-lead-ecg-consensus-2014",
                "aha-ecg-standardization-electrode-placement-2007"
          ],
          "videoCandidateIds": [
                "wistech-12lead-ecg-b049",
                "leveluprn-12lead-electrode-b049",
                "foamfrat-12lead-ecg-b049"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Verify identity and indication and prepare patient/skin.","Place electrodes using the current facility and machine standard and minimize artifact.","Label, save/transmit, check tracing quality and communicate urgent concerns per policy."],
    evidenceClaims: [{ id: 'B049-C01', claim: 'Standard 12-lead acquisition only; right-sided/posterior lead protocols and ECG interpretation are separate competencies.', sourceIds: ["nursing-standard-12lead-ecg-2025","acc-aha-ecg-competence-statement","openrn-ecg-recording-skill-2023","uhb-nhs-ecg-recording-training-2025","scst-recording-12-lead-ecg-consensus-2014","aha-ecg-standardization-electrode-placement-2007"], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [{ id: 'B049-CONFLICT-01', topic: 'Prescription, device, laboratory and local escalation requirements', sources: ["nursing-standard-12lead-ecg-2025","acc-aha-ecg-competence-statement","openrn-ecg-recording-skill-2023","uhb-nhs-ecg-recording-training-2025","scst-recording-12-lead-ecg-consensus-2014","aha-ecg-standardization-electrode-placement-2007"], resolution: 'Placement reference, machine configuration, lead modifications, interpretation responsibility and urgent communication are local; acquisition does not include diagnosis or treatment decisions.', blocksPublication: true }],
    proposedSections: ['Order/prescription and patient verification', 'Device/specimen preparation', 'Locally approved technique', 'Monitoring and documentation', 'Stop criteria and escalation'],
    videoCandidateIds: ["wistech-12lead-ecg-b049","leveluprn-12lead-electrode-b049","foamfrat-12lead-ecg-b049"],
    releaseRequirements: ['Country/subnational policy and learner scope verified', 'Prescription or requested test requirements confirmed', 'Exact device IFU or laboratory manual matched', 'Qualified clinical reviewer recorded', 'Direct-observation competency checklist approved', 'Practical video fully reviewed and rights/accessibility cleared']
  },
  {
    id: 'B-050',
    title: 'Collection of a sputum specimen',
    workingDraft: {
          "purpose": "Collect an adult sputum specimen using the correct respiratory specimen method and laboratory container while minimizing contamination and exposure risk.",
          "indications": [
                "A clinician has requested sputum for microbiology, tuberculosis testing or another respiratory investigation.",
                "A respiratory specimen is required under an infection-control or diagnostic pathway.",
                "The patient can produce sputum spontaneously or has a separately authorized plan for induced specimen collection."
          ],
          "equipment": [
                "Laboratory-approved sputum container with secure lid and correct test label.",
                "PPE and respiratory protection appropriate to the suspected organism and local precautions.",
                "Hand hygiene supplies, tissues and approved specimen transport bag.",
                "Patient instructions and designated well-ventilated or isolation collection area as required."
          ],
          "steps": [
                "Verify patient identity, requested test, specimen type and laboratory instructions. Confirm whether special collection timing, container or transport conditions apply.",
                "Review the infection-prevention precautions for the suspected organism and prepare the appropriate collection location and PPE before the patient begins.",
                "Explain that the sample should come from the lower respiratory tract rather than saliva. Provide tissues and the labelled container.",
                "Ask the patient to rinse the mouth with water if the laboratory/local protocol directs, then take a deep breath and cough from the chest to produce sputum.",
                "Collect the specimen directly into the container without touching the inside of the container or lid. Avoid contamination with saliva, food, water or tissue.",
                "If the patient cannot produce sputum, do not perform sputum induction or airway suction unless a separate authorized order, training and equipment pathway exists.",
                "Secure the lid and inspect the outside of the container. Label at the point of collection with required identifiers, date/time and collector details.",
                "Place the specimen in the approved transport bag and send it to the laboratory within the specified timeframe and conditions. Document collection, quality concerns and any delay.",
                "Remove PPE according to the relevant precautions, perform hand hygiene and clean the collection area as directed."
          ],
          "safetyPrecautions": [
                "Use organism-specific PPE and collection precautions; suspected airborne infection may require a designated room and fit-tested respiratory protection.",
                "Do not induce sputum or perform deep airway suction under this routine collection procedure.",
                "Avoid saliva contamination and follow the laboratory's specimen volume/quality instructions.",
                "Secure and transport the specimen using the approved biohazard pathway.",
                "If the patient becomes breathless, distressed or acutely unwell, stop collection and escalate."
          ],
          "evidenceSourceIds": [
                "who-afro-ipc-guideline-sputum-2023",
                "msf-tb-respiratory-specimen-guidance-2023",
                "johns-hopkins-microbiology-specimen-manual-2024"
          ],
          "videoCandidateIds": [
                "cdc-npin-sputum-collection-b050"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Verify requested assay, container and receiving laboratory instructions.","Explain collection and distinguish sputum from saliva while applying test-appropriate precautions.","Label, package and transport under the laboratory pathway."],
    evidenceClaims: [{ id: 'B050-C01', claim: 'Excludes induced sputum, bronchoscopy, tracheal aspirate, specimen interpretation and antimicrobial decisions.', sourceIds: ["who-afro-ipc-guideline-sputum-2023","msf-tb-respiratory-specimen-guidance-2023","johns-hopkins-microbiology-specimen-manual-2024"], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [{ id: 'B050-CONFLICT-01', topic: 'Prescription, device, laboratory and local escalation requirements', sources: ["who-afro-ipc-guideline-sputum-2023","msf-tb-respiratory-specimen-guidance-2023","johns-hopkins-microbiology-specimen-manual-2024"], resolution: 'Timing, quantity, number of samples, container, transport and respiratory isolation depend on assay and laboratory; no generic sputum schedule or volume is approved.', blocksPublication: true }],
    proposedSections: ['Order/prescription and patient verification', 'Device/specimen preparation', 'Locally approved technique', 'Monitoring and documentation', 'Stop criteria and escalation'],
    videoCandidateIds: ["cdc-npin-sputum-collection-b050", 'miris-sputum-specimen-b050'],
    releaseRequirements: ['Country/subnational policy and learner scope verified', 'Prescription or requested test requirements confirmed', 'Exact device IFU or laboratory manual matched', 'Qualified clinical reviewer recorded', 'Direct-observation competency checklist approved', 'Practical video fully reviewed and rights/accessibility cleared']
  },

  {
    id: 'B-051',
    title: 'Oral medication administration',
    workingDraft: {
          "purpose": "Administer prescribed oral medication safely to an adult by verifying the order, patient, medicine, route and ability to swallow, and documenting the administration and response.",
          "indications": [
                "A valid prescription or authorized medication order requires administration by the oral route.",
                "The patient is able and permitted to receive the medication orally under the medication plan."
          ],
          "equipment": [
                "Current medication administration record and valid prescription.",
                "Correct medication in its original or approved unit-dose packaging.",
                "Medication cup or approved measuring device for liquid preparations.",
                "Water or approved vehicle if permitted for the medication and patient.",
                "PPE and hand hygiene supplies; medication documentation system."
          ],
          "steps": [
                "Verify patient identity using approved identifiers and check the current prescription, medication rights, allergies, contraindications and relevant patient-specific parameters.",
                "Review the medication name, formulation, dose, route, timing, expiry and any special instructions such as food interactions, modified-release formulation or monitoring.",
                "Assess whether the patient is alert enough to swallow safely and whether swallowing restrictions, nil-by-mouth status, vomiting or enteral access changes the route plan.",
                "Prepare the medication in a clean designated area using the approved medication-preparation process. Keep each patient's medicines separate and labelled.",
                "Explain the medication and purpose, confirm the patient's agreement and address questions within your role. Do not conceal medication in food or drink without lawful authorization and an approved plan.",
                "Administer the medication by the prescribed oral method. Support the patient to sit upright when appropriate and confirm the medicine has been taken without forcing or rushing.",
                "If the patient refuses, vomits, cannot swallow, drops the medication or has a suspected adverse reaction, do not repeat or substitute the dose without checking the prescription and contacting the responsible clinician/pharmacist.",
                "Dispose of packaging and used equipment safely, perform hand hygiene and monitor the patient as required by the medication plan.",
                "Document administration, time, omissions/refusal, relevant observations, adverse effects and escalation in the approved record."
          ],
          "safetyPrecautions": [
                "Never administer a medication without a valid order and identity/allergy checks.",
                "Do not crush, split, open or disperse a medication unless the formulation and pharmacist/manufacturer guidance permit it.",
                "Do not administer orally to a patient with unsafe swallowing, reduced consciousness or nil-by-mouth restriction without an authorized alternative plan.",
                "Do not leave medication unattended at the bedside or document administration before it is taken.",
                "Follow medication-specific monitoring and food/drink instructions; no dose advice is provided by this procedure.",
                "Report medication errors, refusal, vomiting or suspected adverse reactions promptly."
          ],
          "evidenceSourceIds": [
                "nmc-medication-proficiency-2024",
                "who-medication-without-harm-2024",
                "nmc-standards-proficiency-nurses-2024"
          ],
          "videoCandidateIds": [
                "registerednurserern-medication-administration-b051",
                "thatnursingprof-oral-medication-b051"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Verify identity, valid order, medicine, formulation, route, timing, allergy and required checks.","Assess swallowing, NPO and aspiration concerns and administer only within authorization.","Document and monitor according to the approved local pathway."],
    evidenceClaims: [{ id: 'B051-C01', claim: 'Excludes prescribing, unauthorized dose calculation, enteral-tube administration and high-alert/controlled medicine pathways outside scope.', sourceIds: ["nmc-medication-proficiency-2024","who-medication-without-harm-2024","nmc-standards-proficiency-nurses-2024"], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [{ id: 'B051-CONFLICT-01', topic: 'Order, authorization, product/device and local governance requirements', sources: ["nmc-medication-proficiency-2024","who-medication-without-harm-2024","nmc-standards-proficiency-nurses-2024"], resolution: 'Medication checks, timing, crushing/splitting, food interactions and omitted-dose escalation depend on local law, policy and exact product information; no generic medication rights replace these.', blocksPublication: true }],
    proposedSections: ['Authorization and patient verification', 'Product/device preparation', 'Locally approved technique', 'Monitoring and documentation', 'Stop criteria and escalation'],
    videoCandidateIds: ["registerednurserern-medication-administration-b051", 'thatnursingprof-oral-medication-b051'],
    releaseRequirements: ['Jurisdictional law, scope and facility authorization verified', 'Exact product/device IFU or laboratory/resuscitation standard confirmed', 'Pharmacist/clinical specialist reviewer recorded where required', 'Direct-observation competency checklist approved', 'Practical video fully reviewed and rights/accessibility cleared']
  },
  {
    id: 'B-052',
    title: 'Topical medication application',
    workingDraft: {
          "purpose": "Apply a prescribed topical medication to an adult using the correct product, site, dose/amount and infection-prevention method while preventing cross-contamination.",
          "indications": [
                "A valid prescription or authorized care plan requires topical medication application.",
                "A prescribed cream, ointment, lotion, gel or other topical product is due and the patient-specific site and method are clear."
          ],
          "equipment": [
                "Current medication order and medication administration record.",
                "Correct topical medication, applicator or measured device and manufacturer instructions.",
                "Clean gloves and PPE appropriate to the product and body site.",
                "Approved cleansing supplies and clean dressing if prescribed.",
                "Hand hygiene supplies and documentation record."
          ],
          "steps": [
                "Verify patient identity, medication order, allergies, correct product, site, dose/amount, route, timing and any special application instructions.",
                "Check product name, strength, formulation, expiry, integrity and whether the medication is for intact skin, a wound, mucosa or another specific site.",
                "Explain the procedure, obtain consent and provide privacy. Inspect the application site for skin integrity, irritation, infection or other findings that should be reported before application.",
                "Perform hand hygiene and apply gloves/PPE. Clean the site only as directed by the prescription and local policy, then dry it as required.",
                "Apply the prescribed amount using the approved applicator or gloved hand, spreading only over the intended site and avoiding contamination of the container or nozzle.",
                "Do not apply the medication to additional areas, cover it with a dressing or massage it into the skin unless the order and product instructions direct this.",
                "Dispose of single-use applicators and gloves safely. Close and store the medication container according to the manufacturer's instructions and facility policy.",
                "Perform hand hygiene and document product, site, amount as required, time, skin findings, patient response and any refusal or adverse reaction."
          ],
          "safetyPrecautions": [
                "Use the correct medication and application site; topical products are not interchangeable across skin, eye, ear or mucosal routes.",
                "Avoid cross-contamination by using a clean applicator or gloves and not touching the container nozzle to the patient.",
                "Do not apply to broken skin, wounds or mucosa unless specifically prescribed for that use.",
                "Check for allergy, irritation and systemic absorption risk, especially with large areas or compromised skin.",
                "Do not cover or occlude the medication site unless the product/order directs it.",
                "Follow hazardous medication handling requirements for products that can be absorbed or cause staff exposure."
          ],
          "evidenceSourceIds": [
                "nmc-medication-proficiency-2024",
                "who-medication-without-harm-2024",
                "cdc-safe-injection-practices-2026"
          ],
          "videoCandidateIds": [
                "registerednurserern-topical-medication-b052"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Verify product, order, patient, site, formulation and precautions.","Apply using the approved product-specific method and protective measures.","Document application and relevant skin response."],
    evidenceClaims: [{ id: 'B052-C01', claim: 'Excludes wound dressing selection, ophthalmic/otic routes and specialist mucosal sites.', sourceIds: ["nmc-medication-proficiency-2024","who-medication-without-harm-2024","cdc-safe-injection-practices-2026"], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [{ id: 'B052-CONFLICT-01', topic: 'Order, authorization, product/device and local governance requirements', sources: ["nmc-medication-proficiency-2024","who-medication-without-harm-2024","cdc-safe-injection-practices-2026"], resolution: 'Amount, gloves/applicator, skin preparation, site restrictions and patch handling are product-specific; transdermal patch management is separately governed.', blocksPublication: true }],
    proposedSections: ['Authorization and patient verification', 'Product/device preparation', 'Locally approved technique', 'Monitoring and documentation', 'Stop criteria and escalation'],
    videoCandidateIds: ["registerednurserern-topical-medication-b052"],
    releaseRequirements: ['Jurisdictional law, scope and facility authorization verified', 'Exact product/device IFU or laboratory/resuscitation standard confirmed', 'Pharmacist/clinical specialist reviewer recorded where required', 'Direct-observation competency checklist approved', 'Practical video fully reviewed and rights/accessibility cleared']
  },
  {
    id: 'B-053',
    title: 'Ophthalmic medication administration',
    workingDraft: {
          "purpose": "Administer prescribed ophthalmic medication to an adult using a clean technique that delivers the medicine to the correct eye while preventing contamination and injury.",
          "indications": [
                "A valid prescription requires an ophthalmic drop or ointment.",
                "The patient needs assistance with a prescribed eye medication and the correct eye/product are confirmed."
          ],
          "equipment": [
                "Current medication order and medication administration record.",
                "Correct ophthalmic preparation and manufacturer instructions.",
                "Clean gloves if required by exposure risk or local policy.",
                "Tissues or gauze and hand hygiene supplies.",
                "Eye chart/record for documenting administration and response."
          ],
          "steps": [
                "Verify patient identity, correct medication, formulation, dose, route, timing, allergies and the exact eye or eyes prescribed.",
                "Check the product label, expiry, integrity and storage requirements. Confirm it is an ophthalmic preparation, not an otic or topical product.",
                "Explain the procedure, obtain consent and position the patient comfortably with the head supported.",
                "Perform hand hygiene and apply gloves if indicated. Inspect the eye and surrounding area for discharge, injury, pain or other concerns that require escalation.",
                "If cleansing is required, use a clean moistened gauze for each eye and wipe from the inner to outer area according to local policy. Avoid cross-contamination between eyes.",
                "Ask the patient to look upward. Gently lower the lower eyelid to expose the conjunctival sac without pressing on the eyeball.",
                "Hold the dropper above the conjunctival sac without touching the eye, lashes, skin or other surface. Instill the prescribed drop(s) according to the order and product instructions.",
                "Ask the patient to close the eye gently. Apply nasolacrimal occlusion only if indicated by the medication instructions or local protocol and within training.",
                "For ointment, apply the prescribed ribbon inside the lower conjunctival sac using the product-specific method without touching the tip to the eye.",
                "If more than one ophthalmic medication is prescribed, follow the product/local policy for spacing and order. Replace the cap and store the product correctly.",
                "Document medication, eye/site, time, patient tolerance and any adverse reaction or escalation."
          ],
          "safetyPrecautions": [
                "Confirm the correct eye and ophthalmic formulation before administration.",
                "Do not touch the dropper or ointment tube tip to the eye, lashes, skin or other surfaces.",
                "Do not press on the globe or apply force to an injured eye.",
                "Use separate products for each patient and follow single-patient product rules.",
                "Escalate severe pain, sudden vision change, eye injury, marked swelling or suspected adverse reaction.",
                "Follow medication-specific instructions for contact lenses, spacing between drops and storage."
          ],
          "evidenceSourceIds": [
                "nmc-medication-proficiency-2024",
                "who-medication-without-harm-2024"
          ],
          "videoCandidateIds": [
                "registerednurserern-eye-drops-b053"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Verify patient, correct eye, order, product, expiry and allergies.","Prevent wrong-eye administration and contamination of the applicator.","Administer according to product and local policy and document tolerance/adverse effects."],
    evidenceClaims: [{ id: 'B053-C01', claim: 'Excludes contact-lens procedures, ocular irrigation and specialist postoperative regimens.', sourceIds: ["nmc-medication-proficiency-2024","who-medication-without-harm-2024","nmc-medication-proficiency-2024"], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [{ id: 'B053-CONFLICT-01', topic: 'Order, authorization, product/device and local governance requirements', sources: ["nmc-medication-proficiency-2024","who-medication-without-harm-2024","nmc-medication-proficiency-2024"], resolution: 'Drop/ointment technique, interval between preparations, punctal occlusion, contact-lens restrictions and packaging differ by formulation and local policy.', blocksPublication: true }],
    proposedSections: ['Authorization and patient verification', 'Product/device preparation', 'Locally approved technique', 'Monitoring and documentation', 'Stop criteria and escalation'],
    videoCandidateIds: ["registerednurserern-eye-drops-b053"],
    releaseRequirements: ['Jurisdictional law, scope and facility authorization verified', 'Exact product/device IFU or laboratory/resuscitation standard confirmed', 'Pharmacist/clinical specialist reviewer recorded where required', 'Direct-observation competency checklist approved', 'Practical video fully reviewed and rights/accessibility cleared']
  },
  {
    id: 'B-054',
    title: 'Otic medication administration',
    workingDraft: {
          "purpose": "Administer prescribed otic medication to an adult using the correct ear, preparation and positioning while preventing contamination and avoiding inappropriate ear manipulation.",
          "indications": [
                "A valid prescription requires an otic drop or other ear medication.",
                "The patient requires assistance with a prescribed ear preparation and the correct ear/product are confirmed."
          ],
          "equipment": [
                "Current medication order and medication administration record.",
                "Correct otic preparation and manufacturer instructions.",
                "Clean gloves and PPE as indicated.",
                "Tissues or gauze and hand hygiene supplies.",
                "Patient positioning support."
          ],
          "steps": [
                "Verify patient identity, medication, formulation, dose, route, timing, allergies and the exact ear prescribed.",
                "Check that the product is intended for otic use and review any instructions relating to perforation, ear tubes, surgery or other contraindications.",
                "Explain the procedure, obtain consent and position the patient with the affected ear accessible and comfortable.",
                "Perform hand hygiene and apply gloves if indicated. Inspect the external ear for discharge, swelling, injury or other findings that should be reported.",
                "Warm the medication container in the hands if permitted by the product instructions; do not heat it using an unapproved method.",
                "For an adult, gently pull the pinna upward and backward to straighten the ear canal, unless the product instructions or patient-specific condition direct otherwise.",
                "Instill the prescribed drops without touching the dropper tip to the ear canal, skin or other surfaces.",
                "Keep the affected ear positioned as directed by the product/local policy to allow the medication to reach the intended area. Do not insert cotton or other material unless specifically directed.",
                "Replace the cap, store the product correctly, assist the patient to a comfortable position and perform hand hygiene.",
                "Document medication, ear/site, time, tolerance and any discharge, pain or adverse reaction reported."
          ],
          "safetyPrecautions": [
                "Confirm the correct ear and otic formulation; do not use an ophthalmic or topical product in the ear unless specifically prescribed for that route.",
                "Do not irrigate the ear or insert instruments as part of routine drop administration.",
                "Check for perforated tympanic membrane, ear tubes, recent surgery or other restrictions before administration.",
                "Avoid touching the dropper tip to the ear or skin and do not force the pinna if painful or injured.",
                "Stop and escalate severe pain, dizziness, bleeding, sudden hearing change or suspected adverse reaction.",
                "Follow the exact product instructions for positioning and whether the ear can be occluded."
          ],
          "evidenceSourceIds": [
                "nmc-medication-proficiency-2024",
                "who-medication-without-harm-2024",
                "openrn-ear-medication-administration-2023",
                "openstax-administering-ear-medications-2023"
          ],
          "videoCandidateIds": [
                "openrn-ear-drops-administration-b054"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Verify patient, correct ear, preparation and valid order.","Identify precautions including tympanic membrane perforation, grommets, prior surgery or uncertain ear status.","Use product-specific instructions and document response."],
    evidenceClaims: [
      { id: 'B054-C01', claim: 'Otic medication is administered only against a valid order or authorized protocol after verifying patient identity, medication, otic route, correct ear, prescribed dose, timing, allergies and relevant precautions.', sourceIds: ["nmc-medication-proficiency-2024","who-medication-without-harm-2024","openrn-ear-medication-administration-2023"], status: 'evidence_mapped_local_review_required' },
      { id: 'B054-C02', claim: 'Adult ear-drop administration requires positioning and handling that permit safe access to the external auditory canal while avoiding contamination or trauma; exact technique and aftercare must be checked against the medication/product instructions and local policy.', sourceIds: ["openrn-ear-medication-administration-2023","openstax-administering-ear-medications-2023","nmc-medication-proficiency-2024"], status: 'evidence_mapped_local_review_required' },
      { id: 'B054-C03', claim: 'Potential tympanic membrane perforation, tympanostomy tubes, prior ear surgery, discharge, pain, uncertain ear status or other contraindications require assessment and prescriber/specialist clarification before administration as indicated by the product and local pathway.', sourceIds: ["openstax-administering-ear-medications-2023","openrn-ear-medication-administration-2023"], status: 'evidence_mapped_local_review_required' },
      { id: 'B054-C04', claim: 'After administration, assess patient tolerance and medication-specific adverse effects, provide relevant advice and document the medication, ear, dose, time, response and escalation as required by the local record.', sourceIds: ["openrn-ear-medication-administration-2023","openstax-administering-ear-medications-2023","who-medication-without-harm-2024"], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B054-CONFLICT-01', topic: 'Order, authorization, product/device and local governance requirements', sources: ["nmc-medication-proficiency-2024","who-medication-without-harm-2024","nmc-medication-proficiency-2024"], resolution: 'Adult/pediatric pinna technique differs; medication temperature, contact/retention time, tympanic membrane/tube/surgery precautions and whether a wick or other device is used depend on product instructions, ear status and local policy. Do not generalize a single time or contraindication rule.', blocksPublication: true }],
    proposedSections: ['Authorization and patient verification', 'Product/device preparation', 'Locally approved technique', 'Monitoring and documentation', 'Stop criteria and escalation'],
    videoCandidateIds: ['openrn-ear-drops-administration-b054'],
    releaseRequirements: ['Jurisdictional medication-administration law, scope and facility authorization verified', 'Adult applicability, correct ear and prescribed product/IFU confirmed', 'Tympanic membrane status, tympanostomy tubes, prior ear surgery and relevant contraindications assessed per product/local pathway', 'Qualified nursing/pharmacy reviewer recorded where required', 'Direct-observation competency checklist approved for prescribed otic drops only; ear irrigation and wick insertion remain separate skills', 'Practical video fully reviewed; CC BY 4.0 attribution preserved if reused; accessibility and local clinical equivalence cleared']
  },
  {
    id: 'B-055',
    title: 'Subcutaneous injection',
    workingDraft: {
          "purpose": "Administer a prescribed subcutaneous injection to an adult using the correct medication, site and device-specific technique while preventing needlestick injury and tissue damage.",
          "indications": [
                "A valid prescription requires medication by the subcutaneous route.",
                "The patient has an established treatment plan and the practitioner is trained and authorized for the specific medication/device."
          ],
          "equipment": [
                "Current medication order and medication administration record.",
                "Correct medication, concentration, syringe/pen and compatible needle or safety device.",
                "Alcohol/skin antiseptic only if required by product and local policy.",
                "Gloves and hand hygiene supplies as indicated.",
                "Sharps container and documentation record."
          ],
          "steps": [
                "Verify patient identity, medication rights, allergies, indication, dose, route, timing and any patient-specific monitoring or hold parameters.",
                "Check medication name, concentration, expiry, appearance, storage and device compatibility. Confirm whether the product is a vial, prefilled syringe or pen and follow its instructions.",
                "Select an approved subcutaneous site based on the medication, patient factors, prior injection sites and local policy. Inspect for bruising, inflammation, lipodystrophy, scars or infection.",
                "Explain the injection, obtain consent and position the patient comfortably. Perform hand hygiene and prepare the medication using the approved aseptic process.",
                "Apply gloves if indicated. Clean the site only as directed by the product/local policy and allow it to dry completely if antiseptic is used.",
                "Prepare the skin fold and insert the needle using the angle and technique specified for the exact needle length, device and patient tissue depth. Do not assume one angle or needle length applies to every patient.",
                "Administer the prescribed medication using the device instructions. Do not aspirate or massage the site unless the medication-specific policy explicitly directs it.",
                "Withdraw the needle smoothly, activate the safety feature immediately and apply gentle pressure if needed. Do not recap or manually detach the used needle.",
                "Dispose of the entire safety device or needle in the approved sharps container. Perform hand hygiene and monitor the patient for immediate reaction.",
                "Document medication, dose, site, device, time, patient response and any adverse event or omission."
          ],
          "safetyPrecautions": [
                "Use the correct route, device and medication-specific technique; do not generalize injection angles, needle lengths or site volumes.",
                "Rotate sites where required by the medication plan and avoid areas with inflammation, bruising, infection or lipodystrophy.",
                "Do not aspirate, massage or apply heat/cold unless the medication instructions and local policy direct it.",
                "Never recap or manually manipulate used needles; activate the safety device and dispose immediately.",
                "Check medication-specific monitoring, timing and hypoglycaemia or other adverse-effect precautions as applicable.",
                "Do not administer if the prescription, product, dose or route is unclear; clarify with the responsible prescriber/pharmacist."
          ],
          "evidenceSourceIds": [
                "cdc-safe-injection-practices-2026",
                "clsi-pre02-venous-blood-collection-2025",
                "who-medication-without-harm-2024"
          ],
          "videoCandidateIds": [
                "leveluprn-injections-b055-b056"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Verify authorization, medication/concentration/dose/route, patient, allergies and device.","Assess site and suitability and perform only the product- and policy-approved technique.","Dispose of sharps safely and document/monitor."],
    evidenceClaims: [{ id: 'B055-C01', claim: 'Excludes insulin titration, anticoagulant dose decisions, infusion devices and specialist biologic pathways.', sourceIds: ["cdc-safe-injection-practices-2026","clsi-pre02-venous-blood-collection-2025","who-medication-without-harm-2024"], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [{ id: 'B055-CONFLICT-01', topic: 'Order, authorization, product/device and local governance requirements', sources: ["cdc-safe-injection-practices-2026","clsi-pre02-venous-blood-collection-2025","who-medication-without-harm-2024"], resolution: 'Authorized medicines, site, needle/device, skin preparation, aspiration and injection speed vary by product and jurisdiction; no universal injection technique is approved.', blocksPublication: true }],
    proposedSections: ['Authorization and patient verification', 'Product/device preparation', 'Locally approved technique', 'Monitoring and documentation', 'Stop criteria and escalation'],
    videoCandidateIds: ["leveluprn-injections-b055-b056"],
    releaseRequirements: ['Jurisdictional law, scope and facility authorization verified', 'Exact product/device IFU or laboratory/resuscitation standard confirmed', 'Pharmacist/clinical specialist reviewer recorded where required', 'Direct-observation competency checklist approved', 'Practical video fully reviewed and rights/accessibility cleared']
  },
  {
    id: 'B-056',
    title: 'Intramuscular injection',
    workingDraft: {
          "purpose": "Administer a prescribed intramuscular injection to an adult using an appropriate anatomical site, needle/device and medication-specific technique while preventing injury and needlestick exposure.",
          "indications": [
                "A valid prescription requires medication by the intramuscular route.",
                "The medication and patient factors are appropriate for IM administration and the practitioner is trained and authorized for the specific product."
          ],
          "equipment": [
                "Current medication order and medication administration record.",
                "Correct medication, syringe, needle and safety device suitable for the product and patient.",
                "Approved skin antiseptic if required by the medication and local policy.",
                "Gloves and hand hygiene supplies as indicated.",
                "Sharps container and documentation record."
          ],
          "steps": [
                "Verify patient identity, medication rights, allergies, indication, dose, route, timing and relevant patient-specific precautions.",
                "Check the medication formulation, concentration, expiry, storage, volume and manufacturer instructions. Confirm that the product is intended for IM use.",
                "Select an approved anatomical site using the facility's current adult injection guidance and the patient's age, muscle mass, body habitus, medication volume and tissue condition.",
                "Inspect the selected site for infection, bruising, scars, muscle wasting, injury or other contraindications. Select an alternative approved site if needed.",
                "Explain the injection, obtain consent and position the patient to relax the selected muscle. Perform hand hygiene and prepare the medication using the approved aseptic process.",
                "Apply gloves if indicated. Clean the site only as required by product/local policy and allow it to dry completely.",
                "Use the needle length, gauge, insertion angle and technique specified for the exact medication, device and patient. Stabilize the tissue and insert using the approved method.",
                "Administer the medication at the rate and by the technique specified by the product and local policy. Aspiration practices differ by medication and site; follow the current adopted guidance rather than assuming one universal rule.",
                "Withdraw the needle smoothly, activate the safety device immediately and apply gentle pressure or dressing if needed. Do not massage unless the medication instructions direct it.",
                "Dispose of the needle and syringe safely without recapping. Perform hand hygiene, observe the patient for reaction and document the administration."
          ],
          "safetyPrecautions": [
                "Use only an approved adult IM site and confirm landmarks with current training; avoid major nerves and vessels.",
                "Needle length, gauge, volume, insertion technique and aspiration practices are medication- and patient-specific.",
                "Do not inject into inflamed, infected, bruised, scarred or unsuitable tissue.",
                "Consider bleeding risk, anticoagulation, muscle mass and product-specific contraindications.",
                "Never recap used needles; activate safety features and dispose immediately.",
                "Clarify uncertain route, formulation, dose or site with the prescriber/pharmacist before administration."
          ],
          "evidenceSourceIds": [
                "cdc-safe-injection-practices-2026",
                "who-medication-without-harm-2024",
                "nmc-medication-proficiency-2024"
          ],
          "videoCandidateIds": [
                "doctor-education-im-injection-b056"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Verify order/product/patient and assess site and bleeding/anatomical risks.","Select an authorized site/device under local policy and product instructions.","Administer within competence, dispose of sharps and document."],
    evidenceClaims: [{ id: 'B056-C01', claim: 'Excludes vaccination-specific workflows, emergency medicines, depot preparations and independent prescribing.', sourceIds: ["cdc-safe-injection-practices-2026","who-medication-without-harm-2024","nmc-medication-proficiency-2024"], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [{ id: 'B056-CONFLICT-01', topic: 'Order, authorization, product/device and local governance requirements', sources: ["cdc-safe-injection-practices-2026","who-medication-without-harm-2024","nmc-medication-proficiency-2024"], resolution: 'Site, needle length/gauge, volume, skin preparation, aspiration and Z-track are product/population/jurisdiction-specific; vaccination and non-vaccine pathways remain distinct.', blocksPublication: true }],
    proposedSections: ['Authorization and patient verification', 'Product/device preparation', 'Locally approved technique', 'Monitoring and documentation', 'Stop criteria and escalation'],
    videoCandidateIds: ["doctor-education-im-injection-b056", 'registerednurserern-im-injection-b056'],
    releaseRequirements: ['Jurisdictional law, scope and facility authorization verified', 'Exact product/device IFU or laboratory/resuscitation standard confirmed', 'Pharmacist/clinical specialist reviewer recorded where required', 'Direct-observation competency checklist approved', 'Practical video fully reviewed and rights/accessibility cleared']
  },
  {
    id: 'B-057',
    title: 'Adult venepuncture for routine blood sampling',
    workingDraft: {
          "purpose": "Collect an adult venous blood specimen safely and accurately for the requested laboratory tests while maintaining patient identification, specimen integrity and sharps safety.",
          "indications": [
                "A clinician has requested routine venous blood sampling for laboratory investigation.",
                "A repeat or timed specimen is required under a prescribed diagnostic plan.",
                "The practitioner is trained and authorized for adult venepuncture and the collection system used."
          ],
          "equipment": [
                "Current laboratory request and approved specimen collection system.",
                "Appropriate collection needles, holder or syringe system and compatible tubes.",
                "Tourniquet, skin antiseptic, gauze, dressing and gloves.",
                "Sharps container and specimen transport bag.",
                "Patient labels, request form and hand hygiene supplies."
          ],
          "steps": [
                "Verify patient identity using the approved identifiers and match the request form, tests and specimen requirements before preparing equipment.",
                "Explain the procedure, obtain consent and assess allergies, previous difficulties, fainting history, bleeding risk, vascular access restrictions and limb suitability.",
                "Select an appropriate vein and site using current training and local policy. Avoid restricted limbs, damaged skin, areas of infection or sites unsuitable for the requested sample.",
                "Perform hand hygiene and apply gloves. Prepare the collection equipment and tubes required by the laboratory, checking expiry and compatibility.",
                "Apply the tourniquet using the approved method and select the vein. Clean the site with the specified antiseptic and allow it to dry completely.",
                "Perform venepuncture using the trained technique and safety-engineered device. Maintain control of the needle and follow the laboratory's current order-of-draw guidance.",
                "Fill the required tubes according to their device markings and laboratory instructions. Release the tourniquet at the appropriate point and avoid unnecessary prolonged stasis.",
                "Withdraw the needle, activate the safety feature immediately and apply pressure with gauze until bleeding is controlled. Apply a dressing as needed.",
                "Dispose of the needle directly into the sharps container without recapping. Label each tube at the patient's side using the required identifiers, date/time and collector details.",
                "Check the patient for bleeding, dizziness or distress. Place specimens in the approved transport bag, complete documentation and send them to the laboratory under required conditions."
          ],
          "safetyPrecautions": [
                "Confirm patient identity and laboratory requirements before collection; wrong-patient specimens can cause serious harm.",
                "Use a suitable site and respect vascular access, surgery, injury and infection restrictions.",
                "Allow antiseptic to dry and follow the current laboratory order-of-draw guidance; do not rely on memory if uncertain.",
                "Never recap, bend or manually detach a used needle.",
                "Apply pressure and observe patients with bleeding risk or a history of fainting.",
                "Label specimens at the bedside and ensure the request form matches the tubes.",
                "Escalate failed attempts, nerve-like pain, significant bleeding, haematoma or patient deterioration."
          ],
          "evidenceSourceIds": [
                "clsi-pre02-venous-blood-collection-2025",
                "who-medication-without-harm-2024",
                "nmc-standards-proficiency-nurses-2024"
          ],
          "videoCandidateIds": [
                "cec-adult-venepuncture-b057",
                "registerednurserern-venipuncture-b057"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Verify identity and requested tests and check limb/site restrictions.","Select approved equipment and collect/label specimens according to laboratory instructions.","Manage immediate complications and document."],
    evidenceClaims: [{ id: 'B057-C01', claim: 'Excludes blood cultures, arterial sampling, blood donation, therapeutic phlebotomy and central-line sampling.', sourceIds: ["clsi-pre02-venous-blood-collection-2025","who-medication-without-harm-2024","nmc-standards-proficiency-nurses-2024"], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [{ id: 'B057-CONFLICT-01', topic: 'Order, authorization, product/device and local governance requirements', sources: ["clsi-pre02-venous-blood-collection-2025","who-medication-without-harm-2024","nmc-standards-proficiency-nurses-2024"], resolution: 'Order of draw, tube types/fill, site restrictions, tourniquet practice and transport must come from current local and receiving-laboratory standards.', blocksPublication: true }],
    proposedSections: ['Authorization and patient verification', 'Product/device preparation', 'Locally approved technique', 'Monitoring and documentation', 'Stop criteria and escalation'],
    videoCandidateIds: ["cec-adult-venepuncture-b057", 'registerednurserern-venipuncture-b057'],
    releaseRequirements: ['Jurisdictional law, scope and facility authorization verified', 'Exact product/device IFU or laboratory/resuscitation standard confirmed', 'Pharmacist/clinical specialist reviewer recorded where required', 'Direct-observation competency checklist approved', 'Practical video fully reviewed and rights/accessibility cleared']
  },
  {
    id: 'B-058',
    title: 'Assessment and documentation of a peripheral IV site',
    workingDraft: {
          "purpose": "Inspect and document an established adult peripheral IV cannula site and surrounding limb to identify early complications and determine whether the device remains suitable for use.",
          "indications": [
                "At the intervals specified by the current PIVC care plan and local policy.",
                "Before, during or after infusion or medication administration as required by the vascular-access policy.",
                "When the patient reports pain, burning, swelling or discomfort or the infusion device alarms."
          ],
          "equipment": [
                "Current IV access plan and local PIVC assessment tool/scale.",
                "Adequate lighting and access to the insertion site and surrounding limb.",
                "PPE and hand hygiene supplies.",
                "Documentation chart/electronic record and escalation pathway."
          ],
          "steps": [
                "Verify patient identity and identify the catheter site, insertion date, device type, ongoing indication and current infusion/medication plan.",
                "Explain the assessment and ask the patient about pain, tenderness, burning, tightness or other symptoms at the site and along the limb.",
                "Inspect the dressing and securement for cleanliness, dryness, integrity, visibility and signs of dislodgement or damage.",
                "Inspect and gently assess the insertion site and surrounding tissue for redness, warmth, swelling, blanching, leakage, discharge, bruising, palpable cord or other abnormality.",
                "Assess the limb distal to the insertion site for colour, temperature, sensation, movement and perfusion concerns where indicated.",
                "Apply the facility's approved phlebitis or infiltration assessment tool if used. Document the tool and findings rather than substituting an unapproved scale.",
                "Check the infusion system and tubing for kinks, leakage, disconnection or pump alarms. Do not flush the cannula as part of this inspection unless separately indicated and authorized.",
                "If a complication is suspected, stop the infusion when safe and follow the local complication pathway. Notify the responsible clinician and determine whether the device must be removed or replaced under the authorized plan.",
                "Reassess after any intervention and document site findings, symptoms, tool/score, infusion status, actions and escalation."
          ],
          "safetyPrecautions": [
                "Do not continue using a cannula with suspected infiltration, extravasation, phlebitis, infection, dislodgement or mechanical damage.",
                "For suspected vesicant extravasation, follow the specific medication and local extravasation protocol immediately; do not flush the line.",
                "Do not use a single score or appearance alone; combine site findings, patient symptoms and the type of infusate.",
                "Assessment frequency depends on the infusion, patient acuity and local policy; do not apply one universal interval.",
                "Keep the insertion site visible and dressing clean, dry and intact.",
                "Report pain, swelling, leakage, erythema, discharge or systemic infection signs promptly."
          ],
          "evidenceSourceIds": [
                "who-peripheral-intravascular-catheter-guideline-2024",
                "cdc-intravascular-catheter-infection-prevention",
                "acsqhc-pivc-clinical-care-standard-2024",
                "openrn-pivc-assessment-nursing-skills-2023"
          ],
          "videoCandidateIds": [
                "nurse-niezl-vip-assessment-b058"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Inspect existing PIV site, limb and infusion context using the facility-approved assessment method.","Recognize potential complications and escalate according to policy.","Document findings and response."],
    evidenceClaims: [
      { id: 'B058-C01', claim: 'A peripheral IV catheter site should be assessed for local signs of complications and device integrity, with findings documented and acted on according to the locally adopted assessment tool and care pathway.', sourceIds: ["who-peripheral-intravascular-catheter-guideline-2024","cdc-intravascular-catheter-infection-prevention","acsqhc-pivc-clinical-care-standard-2024","openrn-pivc-assessment-nursing-skills-2023"], status: 'evidence_mapped_local_review_required' },
      { id: 'B058-C02', claim: 'Assessment includes observation of the insertion site and surrounding limb, patient-reported pain or discomfort, dressing visibility/integrity, catheter securement and infusion/device function; exact assessment frequency and scoring criteria are jurisdiction- and facility-specific.', sourceIds: ["acsqhc-pivc-clinical-care-standard-2024","openrn-pivc-assessment-nursing-skills-2023","who-peripheral-intravascular-catheter-guideline-2024"], status: 'evidence_mapped_local_review_required' },
      { id: 'B058-C03', claim: 'Potential infiltration/extravasation, phlebitis, infection, occlusion or mechanical complications require prompt escalation and management under the relevant local policy; vesicant extravasation pathways may require the catheter to remain temporarily for aspiration or antidote and must not be replaced by a generic removal instruction.', sourceIds: ["acsqhc-pivc-clinical-care-standard-2024","openrn-pivc-assessment-nursing-skills-2023","who-peripheral-intravascular-catheter-guideline-2024"], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'B058-CONFLICT-01', topic: 'Order, authorization, product/device and local governance requirements', sources: ["who-peripheral-intravascular-catheter-guideline-2024","cdc-intravascular-catheter-infection-prevention","acsqhc-pivc-clinical-care-standard-2024"], resolution: 'Assessment frequency, scoring tool, complication definitions, dressing criteria and removal authority are local; no unvalidated score or universal interval is approved.', blocksPublication: true }],
    proposedSections: ['Authorization and patient verification', 'Product/device preparation', 'Locally approved technique', 'Monitoring and documentation', 'Stop criteria and escalation'],
    videoCandidateIds: ['nurse-niezl-vip-assessment-b058'],
    releaseRequirements: ['Adult applicability and jurisdictional law/scope confirmed', 'Facility-approved PIVC assessment tool, scoring criteria and documentation pathway confirmed', 'Exact catheter, dressing and infusion/device context verified', 'Qualified vascular-access or infusion specialist reviewer recorded', 'Direct-observation competency checklist approved for assessment/escalation only; flushing, access, removal and extravasation treatment separately governed', 'Practical video fully reviewed and rights/accessibility cleared']
  },
  {
    id: 'B-059',
    title: 'Removal of a peripheral IV cannula',
    workingDraft: {
          "purpose": "Remove an established adult peripheral IV cannula when the indication has ended or removal is otherwise authorized, while preventing bleeding, infection and retained-device complications.",
          "indications": [
                "The responsible clinician or approved nurse-led pathway has determined that peripheral IV access is no longer required.",
                "The cannula is no longer suitable for use or a complication requires removal under the local protocol.",
                "The practitioner is trained and authorized to remove the specific peripheral device."
          ],
          "equipment": [
                "Current removal authorization and IV access documentation.",
                "PPE and hand hygiene supplies.",
                "Clean gauze and appropriate dressing.",
                "Sharps container and waste receptacle.",
                "Documentation chart."
          ],
          "steps": [
                "Verify patient identity, removal authorization, catheter type/site and reason for removal. Check whether the device has special securement or restrictions.",
                "Explain the procedure, obtain consent and position the patient comfortably with the site accessible.",
                "Perform hand hygiene and apply gloves/PPE. Stop the infusion and disconnect the administration set using the local aseptic method.",
                "Remove the dressing and securement carefully while stabilizing the catheter hub. Avoid pulling or damaging the skin.",
                "Withdraw the catheter smoothly and steadily along the insertion path. Stop and seek assistance if resistance, pain or unexpected difficulty occurs.",
                "Apply gentle pressure with clean gauze until bleeding has stopped, considering the patient's bleeding risk and local policy. Apply an appropriate dressing.",
                "Inspect the removed catheter to ensure it appears intact and no portion is missing. If damage or incomplete removal is suspected, do not probe the site; escalate promptly.",
                "Dispose of the catheter and sharps safely. Perform hand hygiene and assess the site for bleeding, swelling, pain or other concerns.",
                "Document removal reason, date/time, site condition, catheter integrity, patient tolerance, dressing and any complication or escalation."
          ],
          "safetyPrecautions": [
                "Remove only when authorized and after checking the ongoing need for IV access.",
                "Do not pull against resistance or attempt to retrieve a suspected retained fragment by probing the site.",
                "Apply pressure appropriate to the patient's bleeding risk and local policy; no universal compression time is provided.",
                "Inspect the catheter for integrity after removal and escalate if it appears damaged or incomplete.",
                "If the site shows infection, extravasation or other complication, follow the relevant pathway and document findings.",
                "Dispose of the device safely and maintain hand hygiene."
          ],
          "evidenceSourceIds": [
                "who-peripheral-intravascular-catheter-guideline-2024",
                "cdc-intravascular-catheter-summary-recommendations",
                "acsqhc-pivc-clinical-care-standard-2024"
          ],
          "videoCandidateIds": [
                "openrn-piv-removal-b059"
          ],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Confirm device identity and removal authorization and check infusion/medication implications.","Follow approved removal, integrity-check and disposal policy.","Assess site, document and escalate abnormalities."],
    evidenceClaims: [{ id: 'B059-C01', claim: 'Excludes central/PICC/midline/arterial/dialysis devices and suspected catheter fracture or serious complications.', sourceIds: ["who-peripheral-intravascular-catheter-guideline-2024","cdc-intravascular-catheter-summary-recommendations","acsqhc-pivc-clinical-care-standard-2024"], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [{ id: 'B059-CONFLICT-01', topic: 'Order, authorization, product/device and local governance requirements', sources: ["who-peripheral-intravascular-catheter-guideline-2024","cdc-intravascular-catheter-summary-recommendations","acsqhc-pivc-clinical-care-standard-2024"], resolution: 'Who may authorize/remove, dressing, post-removal observation and management of bleeding or suspected breakage are local; central/PICC/midline/arterial devices are excluded.', blocksPublication: true }],
    proposedSections: ['Authorization and patient verification', 'Product/device preparation', 'Locally approved technique', 'Monitoring and documentation', 'Stop criteria and escalation'],
    videoCandidateIds: ["openrn-piv-removal-b059"],
    releaseRequirements: ['Jurisdictional law, scope and facility authorization verified', 'Exact product/device IFU or laboratory/resuscitation standard confirmed', 'Pharmacist/clinical specialist reviewer recorded where required', 'Direct-observation competency checklist approved', 'Practical video fully reviewed and rights/accessibility cleared']
  },
  {
    id: 'B-060',
    title: 'Adult basic life support and AED use',
    workingDraft: {
          "purpose": "Describe the adult nurse's role in basic life support and AED use, including recognition of suspected cardiac arrest, emergency activation, high-quality CPR within current training, safe AED operation and team communication.",
          "indications": [
                "An adult is unresponsive and not breathing normally or cardiac arrest is otherwise suspected.",
                "The local emergency response or resuscitation pathway has been activated and the nurse has a defined BLS/AED role.",
                "A supervised adult BLS/AED skills session is being performed using the current adopted guideline."
          ],
          "equipment": [
                "Current locally adopted adult BLS/AED algorithm and emergency activation method.",
                "AED with compatible pads and manufacturer instructions.",
                "Resuscitation trolley and barrier/PPE equipment as required by local policy.",
                "Clock/timer or event documentation system.",
                "Emergency response team and access to advanced resuscitation support."
          ],
          "steps": [
                "Ensure scene safety and use appropriate PPE. Check the adult's responsiveness and assess breathing using the method taught in the current adopted BLS guideline.",
                "Activate the local emergency response and call for an AED and resuscitation equipment. Ask a specific person to call for help and bring the AED where possible.",
                "If cardiac arrest is suspected, begin adult CPR immediately within current training and the locally adopted algorithm. Minimize interruptions and use an appropriate surface and positioning.",
                "When the AED arrives, switch it on and follow the device's spoken/visual prompts. Expose and prepare the chest as directed by the manufacturer and local protocol.",
                "Apply the AED pads to the locations shown on the pads/device, ensuring good contact and avoiding placement over clothing or unsuitable surfaces.",
                "Ensure everyone is clear of the patient when the AED analyzes the rhythm. Follow the AED prompt and confirm no one is touching the patient before any advised shock.",
                "If a shock is advised, follow the AED instructions and local safety check. Deliver the shock only as directed by the device and immediately resume CPR when prompted.",
                "If no shock is advised, resume CPR as directed by the AED and current algorithm. Continue until the patient shows signs of life, the resuscitation team takes over, the scene becomes unsafe or the protocol directs otherwise.",
                "When the resuscitation team arrives, provide a concise handover including recognition, emergency activation, CPR/AED actions and any observed response.",
                "After the event, support post-resuscitation care/transfer as directed, replace used AED supplies, report equipment faults and participate in debrief/documentation."
          ],
          "safetyPrecautions": [
                "Follow one current locally adopted adult BLS/AED guideline; do not combine different council algorithms.",
                "Do not delay emergency activation or CPR while searching for non-essential equipment.",
                "Do not touch the patient during AED rhythm analysis or shock delivery; follow the device prompts and team-clear procedure.",
                "Use only AED pads and accessories compatible with the exact device and follow manufacturer instructions.",
                "Do not use this adult guide for paediatric, neonatal or special-circumstance resuscitation; those require separate current training and algorithms.",
                "BLS/AED competence requires current training and practice; this guide does not confer authorization or replace hands-on assessment."
          ],
          "evidenceSourceIds": [
                "aha-adult-bls-healthcare-2025",
                "erc-adult-bls-guideline-2025",
                "rcuk-adult-bls-2025"
          ],
          "videoCandidateIds": ["rcuk-adult-bls-cpr-animation-b060"],
          "reviewStatus": "draft",
          "publicationStatus": "locked_pending_specialist_review"
    },
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Recognize suspected cardiac arrest and activate local emergency response.","Perform adult BLS and use AED according to the current adopted guideline and exact device IFU.","Coordinate with team and participate in post-event review."],
    evidenceClaims: [{ id: 'B060-C01', claim: 'Requires instructor-led or self-directed manikin/AED practice with feedback and formal assessment; excludes ALS and paediatric/neonatal algorithms.', sourceIds: ["aha-adult-bls-healthcare-2025","erc-adult-bls-guideline-2025","rcuk-adult-bls-2025"], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [{ id: 'B060-CONFLICT-01', topic: 'Order, authorization, product/device and local governance requirements', sources: ["aha-adult-bls-healthcare-2025","erc-adult-bls-guideline-2025","rcuk-adult-bls-2025"], resolution: 'Jurisdiction/facility must adopt one current guideline edition and AED model; local activation, special circumstances and competency renewal must be explicit.', blocksPublication: true }],
    proposedSections: ['Authorization and patient verification', 'Product/device preparation', 'Locally approved technique', 'Monitoring and documentation', 'Stop criteria and escalation'],
    videoCandidateIds: ['rcuk-adult-bls-cpr-animation-b060'],
    releaseRequirements: ['Jurisdictional law, scope and facility authorization verified', 'Exact product/device IFU or laboratory/resuscitation standard confirmed', 'Pharmacist/clinical specialist reviewer recorded where required', 'Direct-observation competency checklist approved', 'Practical video fully reviewed and rights/accessibility cleared']
  },

  {
    id: 'A-001',
    title: 'Peripheral IV cannulation',
    track: 'Advanced',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Assess indication, alternatives, site/limb risks and authorization.","Demonstrate supervised aseptic insertion and securement using the exact approved device.","Document and recognize complications and escalation requirements."],
    evidenceClaims: [{ id: 'A001-C01', claim: 'Peripheral IV cannulation requires role-specific authorization, device-specific practice, supervised competency and local escalation governance.', sourceIds: ["who-peripheral-intravascular-catheter-guideline-2024","cdc-intravascular-catheter-infection-prevention","acsqhc-pivc-clinical-care-standard-2024"], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [{ id: 'A001-CONFLICT-01', topic: 'Authorization, device-specific parameters and local governance', sources: ["who-peripheral-intravascular-catheter-guideline-2024","cdc-intravascular-catheter-infection-prevention","acsqhc-pivc-clinical-care-standard-2024"], resolution: 'Authorized roles, indications, site restrictions, device size, attempts, securement, flush/lock and dwell/removal criteria are local/device-specific.', blocksPublication: true }],
    proposedSections: ['Indication and authorization', 'Patient/device risk assessment', 'Device-specific supervised competency', 'Monitoring and documentation', 'Complication response and escalation'],
    videoCandidateIds: ['leveluprn-peripheral-iv-cannulation-a001', 'registerednurserern-peripheral-iv-cannulation-a001'],
    releaseRequirements: ['Legal/employer scope authorization verified', 'Country/subnational and facility policy confirmed', 'Exact device/consumable IFUs reviewed', 'Specialist clinical reviewer/approver recorded', 'Supervised practice and direct-observation validation approved', 'Practical video fully reviewed and reuse rights cleared']
  },
  {
    id: 'A-002',
    title: 'Ultrasound-guided peripheral IV access',
    track: 'Advanced',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Demonstrate supervised ultrasound/probe safety and vascular anatomy assessment.","Use credentialed, device-specific sterile probe-cover/gel and access system.","Recognize complications and escalate."],
    evidenceClaims: [{ id: 'A002-C01', claim: 'Ultrasound-guided peripheral IV access requires role-specific authorization, device-specific practice, supervised competency and local escalation governance.', sourceIds: ["ase-ultrasound-vascular-cannulation-2025","ncbi-ultrasound-guided-iv-access-2025","who-peripheral-intravascular-catheter-guideline-2024"], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [{ id: 'A002-CONFLICT-01', topic: 'Authorization, device-specific parameters and local governance', sources: ["ase-ultrasound-vascular-cannulation-2025","ncbi-ultrasound-guided-iv-access-2025","who-peripheral-intravascular-catheter-guideline-2024"], resolution: 'Credentialing, permitted vessels, training cases, probe/sterile gel requirements, equipment and failed-access escalation are local; basic cannulation authorization is insufficient.', blocksPublication: true }],
    proposedSections: ['Indication and authorization', 'Patient/device risk assessment', 'Device-specific supervised competency', 'Monitoring and documentation', 'Complication response and escalation'],
    videoCandidateIds: ['clarius-ultrasound-guided-iv-placement-a002','practical-anesthesia-us-guided-iv-out-of-plane-a002'],
    releaseRequirements: ['Legal/employer scope authorization verified', 'Country/subnational and facility policy confirmed', 'Exact device/consumable IFUs reviewed', 'Specialist clinical reviewer/approver recorded', 'Supervised practice and direct-observation validation approved', 'Practical video fully reviewed and reuse rights cleared']
  },
  {
    id: 'A-003',
    title: 'Central venous catheter dressing and maintenance',
    track: 'Advanced',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Identify catheter type/lumen and indication and assess site/system integrity.","Maintain the approved device-specific aseptic dressing/access system.","Document and escalate suspected complications."],
    evidenceClaims: [{ id: 'A003-C01', claim: 'Central venous catheter dressing and maintenance requires role-specific authorization, device-specific practice, supervised competency and local escalation governance.', sourceIds: ["cdc-intravascular-catheter-prevention-summary-2024","apic-adult-cabsi-implementation-guide-2025","who-intravascular-catheter-bsi-guidelines-2024"], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [{ id: 'A003-CONFLICT-01', topic: 'Authorization, device-specific parameters and local governance', sources: ["cdc-intravascular-catheter-prevention-summary-2024","apic-adult-cabsi-implementation-guide-2025","who-intravascular-catheter-bsi-guidelines-2024"], resolution: 'Catheter categories, dressing, antiseptic compatibility, connector disinfection, access, flush/lock and change criteria vary by device and facility.', blocksPublication: true }],
    proposedSections: ['Indication and authorization', 'Patient/device risk assessment', 'Device-specific supervised competency', 'Monitoring and documentation', 'Complication response and escalation'],
    videoCandidateIds: ['jove-cvad-dressing-change-a003'],
    releaseRequirements: ['Legal/employer scope authorization verified', 'Country/subnational and facility policy confirmed', 'Exact device/consumable IFUs reviewed', 'Specialist clinical reviewer/approver recorded', 'Supervised practice and direct-observation validation approved', 'Practical video fully reviewed and reuse rights cleared']
  },
  {
    id: 'A-004',
    title: 'Accessing and maintaining an implanted vascular access port',
    track: 'Advanced',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Identify port/device and indication and confirm credentialing.","Demonstrate supervised aseptic access/maintenance using exact port and non-coring needle IFUs.","Document and recognize infection, thrombosis and extravasation concerns."],
    evidenceClaims: [{ id: 'A004-C01', claim: 'Accessing and maintaining an implanted vascular access port requires role-specific authorization, device-specific practice, supervised competency and local escalation governance.', sourceIds: ["international-cancer-vascular-access-consensus-2024","cnsa-vascular-access-flushing-locking","cdc-outpatient-oncology-central-access-2024"], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [{ id: 'A004-CONFLICT-01', topic: 'Authorization, device-specific parameters and local governance', sources: ["international-cancer-vascular-access-consensus-2024","cnsa-vascular-access-flushing-locking","cdc-outpatient-oncology-central-access-2024"], resolution: 'Eligible staff, needle type/length, access frequency, flush/lock, blood sampling and de-access criteria are model/facility-specific.', blocksPublication: true }],
    proposedSections: ['Indication and authorization', 'Patient/device risk assessment', 'Device-specific supervised competency', 'Monitoring and documentation', 'Complication response and escalation'],
    videoCandidateIds: ['openrn-accessing-implantable-port-a004'],
    releaseRequirements: ['Legal/employer scope authorization verified', 'Country/subnational and facility policy confirmed', 'Exact device/consumable IFUs reviewed', 'Specialist clinical reviewer/approver recorded', 'Supervised practice and direct-observation validation approved', 'Practical video fully reviewed and reuse rights cleared']
  },
  {
    id: 'A-005',
    title: 'PICC assessment, dressing and maintenance',
    track: 'Advanced',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Identify PICC type/lumens and restrictions and assess external length/site/securement/limb.","Maintain approved aseptic system and device-specific dressing/connector care.","Document and escalate complications."],
    evidenceClaims: [{ id: 'A005-C01', claim: 'PICC assessment, dressing and maintenance requires role-specific authorization, device-specific practice, supervised competency and local escalation governance.', sourceIds: ["queensland-health-vad-guideline-2025","acsqhc-pivc-clinical-care-standard-2024","cdc-intravascular-catheter-infection-prevention"], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [{ id: 'A005-CONFLICT-01', topic: 'Authorization, device-specific parameters and local governance', sources: ["queensland-health-vad-guideline-2025","acsqhc-pivc-clinical-care-standard-2024","cdc-intravascular-catheter-infection-prevention"], resolution: 'Assessment frequency, external-length criteria, dressing/securement, flush/lock and blood-sampling permissions are local; tip confirmation, removal and declotting are excluded.', blocksPublication: true }],
    proposedSections: ['Indication and authorization', 'Patient/device risk assessment', 'Device-specific supervised competency', 'Monitoring and documentation', 'Complication response and escalation'],
    videoCandidateIds: ['vygon-picc-midline-dressing-flushing-a005'],
    releaseRequirements: ['Legal/employer scope authorization verified', 'Country/subnational and facility policy confirmed', 'Exact device/consumable IFUs reviewed', 'Specialist clinical reviewer/approver recorded', 'Supervised practice and direct-observation validation approved', 'Practical video fully reviewed and reuse rights cleared']
  },
  {
    id: 'A-006',
    title: 'Arterial-line assessment and monitoring',
    track: 'Advanced',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Identify monitoring system and prescribed plan and assess site/limb/circuit integrity.","Recognize unreliable readings and complications within role.","Document and escalate under policy."],
    evidenceClaims: [{ id: 'A006-C01', claim: 'Arterial-line assessment and monitoring requires role-specific authorization, device-specific practice, supervised competency and local escalation governance.', sourceIds: ["german-haemodynamic-monitoring-adults-2024","arterial-pressure-monitoring-practice-survey-2025","esicm-shock-haemodynamic-monitoring-2025","hse-st-lukes-arterial-line-management-2023-rev2026","lhsc-standard-of-care-arterial-line-monitoring-2023"], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [{ id: 'A006-CONFLICT-01', topic: 'Authorization, device-specific parameters and local governance', sources: ["german-haemodynamic-monitoring-adults-2024","arterial-pressure-monitoring-practice-survey-2025","esicm-shock-haemodynamic-monitoring-2025"], resolution: 'Authorized roles, monitoring frequency, transducer setup/zeroing, alarm limits, flush configuration and sampling permissions are device/facility-specific.', blocksPublication: true }],
    proposedSections: ['Indication and authorization', 'Patient/device risk assessment', 'Device-specific supervised competency', 'Monitoring and documentation', 'Complication response and escalation'],
    videoCandidateIds: ['simplenursing-arterial-lines-setup-waveform-a006','nurse-skills-arterial-line-setup-ge-carescape-a006'],
    releaseRequirements: ['Legal/employer scope authorization verified', 'Country/subnational and facility policy confirmed', 'Exact device/consumable IFUs reviewed', 'Specialist clinical reviewer/approver recorded', 'Supervised practice and direct-observation validation approved', 'Practical video fully reviewed and reuse rights cleared']
  },
  {
    id: 'A-007',
    title: 'Arterial blood gas sampling',
    track: 'Advanced',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Verify patient/order and authorized sampling route.","Demonstrate supervised sampling and sample handling under local laboratory policy.","Apply post-sampling safety, document and escalate."],
    evidenceClaims: [{ id: 'A007-C01', claim: 'Arterial blood gas sampling requires role-specific authorization, device-specific practice, supervised competency and local escalation governance.', sourceIds: ["anzsrs-arterial-blood-gas-position-statement-2024","who-phlebotomy-best-practices-2010","johns-hopkins-microbiology-specimen-manual-2024"], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [{ id: 'A007-CONFLICT-01', topic: 'Authorization, device-specific parameters and local governance', sources: ["anzsrs-arterial-blood-gas-position-statement-2024","who-phlebotomy-best-practices-2010","johns-hopkins-microbiology-specimen-manual-2024"], resolution: 'Permitted routes, contraindications, device, sample handling/transport, post-sampling observation and escalation are local; interpretation and ventilator changes are excluded.', blocksPublication: true }],
    proposedSections: ['Indication and authorization', 'Patient/device risk assessment', 'Device-specific supervised competency', 'Monitoring and documentation', 'Complication response and escalation'],
    videoCandidateIds: ['nnuh-clinical-skills-arterial-blood-gas-a007','siemens-arterial-puncture-blood-gas-a007','siemens-arterial-line-blood-gas-sample-a007'],
    releaseRequirements: ['Legal/employer scope authorization verified', 'Country/subnational and facility policy confirmed', 'Exact device/consumable IFUs reviewed', 'Specialist clinical reviewer/approver recorded', 'Supervised practice and direct-observation validation approved', 'Practical video fully reviewed and reuse rights cleared']
  },
  {
    id: 'A-008',
    title: 'Blood-culture collection using an approved aseptic protocol',
    track: 'Advanced',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Verify order and collection source and select laboratory-approved supplies.","Follow validated aseptic protocol and bottle-specific instructions.","Label/document collection details and transport per microbiology requirements."],
    evidenceClaims: [{ id: 'A008-C01', claim: 'Blood-culture collection using an approved aseptic protocol requires role-specific authorization, device-specific practice, supervised competency and local escalation governance.', sourceIds: ["cdc-adult-blood-culture-collection-2026","who-blood-culture-sop-g02-2026","asm-blood-culture-contamination-guideline-2025"], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [{ id: 'A008-CONFLICT-01', topic: 'Authorization, device-specific parameters and local governance', sources: ["cdc-adult-blood-culture-collection-2026","who-blood-culture-sop-g02-2026","asm-blood-culture-contamination-guideline-2025"], resolution: 'Source, bottle type/order, volume, number/timing of sets, antiseptic and line-draw policy are laboratory/protocol-specific; no generic volume or sequence.', blocksPublication: true }],
    proposedSections: ['Indication and authorization', 'Patient/device risk assessment', 'Device-specific supervised competency', 'Monitoring and documentation', 'Complication response and escalation'],
    videoCandidateIds: ['nnuh-clinical-skills-blood-cultures-a008','uct-african-health-oer-blood-culture-a008'],
    releaseRequirements: ['Legal/employer scope authorization verified', 'Country/subnational and facility policy confirmed', 'Exact device/consumable IFUs reviewed', 'Specialist clinical reviewer/approver recorded', 'Supervised practice and direct-observation validation approved', 'Practical video fully reviewed and reuse rights cleared']
  },
  {
    id: 'A-009',
    title: 'Administration and monitoring of blood components',
    track: 'Advanced',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Demonstrate supervised authorization, patient/component identification and traceability checks.","Use approved administration equipment and monitoring pathway.","Recognize and escalate suspected transfusion reactions and document."],
    evidenceClaims: [
      { id: 'A009-C01', claim: 'Blood component administration requires positive patient and component identification at the bedside, traceability and the locally mandated independent or electronic verification process.', sourceIds: ["ghana-nbs-clinical-use-blood-guidelines","nice-ng24-blood-transfusion-2026","anzsbt-administration-blood-products-2024"], status: 'evidence_mapped_local_review_required' },
      { id: 'A009-C02', claim: 'Baseline assessment, early direct observation, ongoing monitoring and prompt recognition/escalation of suspected transfusion reactions are required; observation schedules and component-specific administration parameters remain jurisdiction- and facility-specific.', sourceIds: ["ghana-nbs-clinical-use-blood-guidelines","nice-ng24-blood-transfusion-2026","bsh-acute-transfusion-reactions-2023","lifeblood-suspected-transfusion-reactions"], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'A009-CONFLICT-01', topic: 'Authorization, device-specific parameters and local governance', sources: ["ghana-nbs-clinical-use-blood-guidelines","nice-ng24-blood-transfusion-2026","bsh-acute-transfusion-reactions-2023"], resolution: 'Requires transfusion-service governance; component selection, bedside checks, equipment and reaction pathways are country/facility-specific.', blocksPublication: true }],
    proposedSections: ['Indication and authorization', 'Patient/device risk assessment', 'Device-specific supervised competency', 'Monitoring and documentation', 'Complication response and escalation'],
    videoCandidateIds: ['leveluprn-blood-transfusion-practical-a009', 'shot-pretransfusion-check-video-a009'],
    releaseRequirements: ['Legal/employer scope authorization verified', 'Country/subnational and facility policy confirmed', 'Exact component, administration set, pump/filter and any warming-device IFUs reviewed', 'Specialist transfusion-medicine/blood-bank reviewer and nursing approver recorded', 'Supervised simulation and direct-observation validation approved for the intended component and workflow', 'Practical video fully reviewed, captions checked and reuse rights cleared']
  },
  {
    id: 'A-010',
    title: 'Management of infusion devices and syringe drivers',
    track: 'Advanced',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Identify exact device/model and intended infusion and verify prescription/authorization.","Operate approved device-specific controls and safety library under competency.","Recognize alarms/risks and escalate without unauthorized troubleshooting."],
    evidenceClaims: [{ id: 'A010-C01', claim: 'Management of infusion devices and syringe drivers requires role-specific authorization, device-specific practice, supervised competency and local escalation governance.', sourceIds: ["fda-infusion-pump-risk-reduction-clinicians","ismp-targeted-medication-safety-best-practices-2024","who-medication-without-harm-2024"], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [{ id: 'A010-CONFLICT-01', topic: 'Authorization, device-specific parameters and local governance', sources: ["fda-infusion-pump-risk-reduction-clinicians","ismp-targeted-medication-safety-best-practices-2024","who-medication-without-harm-2024"], resolution: 'Pump library, concentrations, limits, loading, alarm handling, maintenance and user authorization are model/facility-specific.', blocksPublication: true }],
    proposedSections: ['Indication and authorization', 'Patient/device risk assessment', 'Device-specific supervised competency', 'Monitoring and documentation', 'Complication response and escalation'],
    videoCandidateIds: ['medone-bd-alaris-8110-syringe-pump-a010'],
    releaseRequirements: ['Legal/employer scope authorization verified', 'Country/subnational and facility policy confirmed', 'Exact device/consumable IFUs reviewed', 'Specialist clinical reviewer/approver recorded', 'Supervised practice and direct-observation validation approved', 'Practical video fully reviewed and reuse rights cleared']
  },
  {
    id: 'A-011',
    title: 'Preparation and administration of prescribed IV medications',
    track: 'Advanced',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Verify authorization, product, dose/concentration, compatibility, route, line and monitoring.","Prepare/administer only within scope using pharmacy-approved references and device IFUs.","Document and respond to adverse events."],
    evidenceClaims: [
      { id: 'A011-C01', claim: 'IV medication preparation and administration require aseptic preparation, medication-specific verification, compatibility assessment and administration according to the authorized prescription, product information and approved local reference.', sourceIds: ["nmc-medication-proficiency-2024","who-medication-without-harm-2024","cdc-safe-injection-practices-2026","ismp-adult-iv-push-guidelines","openrn-iv-push-medication-chapter"], status: 'evidence_mapped_local_review_required' },
      { id: 'A011-C02', claim: 'IV push and intermittent infusion are distinct administration workflows; preparation, dilution, concentration, rate, line compatibility, flushing and monitoring must not be generalized between medications or devices.', sourceIds: ["ismp-adult-iv-push-guidelines","openrn-iv-push-medication-chapter","ucl-clinical-skills-iv-antibiotic-preparation"], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'A011-CONFLICT-01', topic: 'Authorization, device-specific parameters and local governance', sources: ["nmc-medication-proficiency-2024","who-medication-without-harm-2024","cdc-safe-injection-practices-2026"], resolution: 'Medication-specific preparation, dilution, compatibility, rate, line and monitoring require exact product information and pharmacy/facility approval.', blocksPublication: true }],
    proposedSections: ['Indication and authorization', 'Patient/device risk assessment', 'Device-specific supervised competency', 'Monitoring and documentation', 'Complication response and escalation'],
    videoCandidateIds: ['leveluprn-iv-push-medication-a011', 'ucl-clinical-skills-iv-antibiotic-preparation-a011'],
    releaseRequirements: ['Legal/employer scope authorization verified', 'Country/subnational and facility policy confirmed', 'Exact medication product information, diluent, concentration, compatibility, administration rate and vascular-access IFUs reviewed', 'Pharmacy/medication-safety specialist and nursing approver recorded', 'Supervised simulation and direct-observation validation approved for each intended medication route/workflow', 'Practical video fully reviewed, captions checked and reuse rights cleared']
  },
  {
    id: 'A-012',
    title: 'Administration and monitoring of high-alert or vasoactive infusions',
    track: 'Advanced',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Confirm authorized order, pharmacy-approved concentration, pump/library, line and monitoring plan.","Demonstrate role-specific supervised competency and authorized titration only.","Document and respond to alarms/clinical changes under local pathway."],
    evidenceClaims: [
      { id: 'A012-C01', claim: 'High-alert and vasoactive infusions require explicit role authorization, pharmacy-approved drug/concentration standards, smart-pump and line safeguards, supervised competency and defined escalation governance.', sourceIds: ["ismp-targeted-medication-safety-best-practices-2024","who-medication-without-harm-2024","fda-infusion-pump-risk-reduction-clinicians","chen-vasopressor-peripheral-safety-evidence-2025"], status: 'evidence_mapped_local_review_required' },
      { id: 'A012-C02', claim: 'Vasoactive infusion titration and monitoring require a current patient-specific prescription, approved titration range, hemodynamic monitoring, infusion-device verification and continuous assessment for line complications; peripheral administration must follow an explicit local protocol.', sourceIds: ["chen-vasopressor-peripheral-safety-evidence-2025","fadale-vasopressor-titration-simulation-2014","ismp-targeted-medication-safety-best-practices-2024"], status: 'evidence_mapped_local_review_required' }
    ],
    unresolvedConflicts: [{ id: 'A012-CONFLICT-01', topic: 'Authorization, device-specific parameters and local governance', sources: ["ismp-targeted-medication-safety-best-practices-2024","who-medication-without-harm-2024","fda-infusion-pump-risk-reduction-clinicians"], resolution: 'Drug, concentration, rate, compatibility, dedicated line, monitoring and titration limits must never be inferred; explicit pharmacy/critical-care governance required.', blocksPublication: true }],
    proposedSections: ['Indication and authorization', 'Patient/device risk assessment', 'Device-specific supervised competency', 'Monitoring and documentation', 'Complication response and escalation'],
    videoCandidateIds: ['gloucestershire-noradrenaline-setup-titration-a012'],
    releaseRequirements: ['Legal/employer scope and independent titration authority verified', 'Country/subnational and facility critical-care/ED policy confirmed', 'Exact vasopressor product, concentration, diluent, vascular access, pump, smart-library and connector IFUs reviewed', 'Critical-care physician/pharmacist and specialist nursing approver recorded', 'Supervised simulation and direct-observation competency validated for each authorized drug, device and route', 'Practical video fully reviewed for unsafe/local-only content, captions checked and reuse rights cleared']
  },
  {
    id: 'A-013',
    title: 'Intraosseous vascular access in an authorized emergency role',
    track: 'Advanced',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: ["Confirm emergency indication and explicit role authorization.","Demonstrate supervised device-specific training, site selection, aseptic preparation, confirmation and securement.","Monitor and respond to complications under emergency protocol."],
    evidenceClaims: [{ id: 'A013-C01', claim: 'Intraosseous vascular access in an authorized emergency role requires role-specific authorization, device-specific practice, supervised competency and local escalation governance.', sourceIds: ["ena-ins-io-nurse-position-paper-2025","ncbi-intraosseous-vascular-access-2025","aha-adult-als-guideline-2025"], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [{ id: 'A013-CONFLICT-01', topic: 'Authorization, device-specific parameters and local governance', sources: ["ena-ins-io-nurse-position-paper-2025","ncbi-intraosseous-vascular-access-2025","aha-adult-als-guideline-2025"], resolution: 'Device, permitted sites, age/weight limits, contraindications and post-access management are manufacturer/guideline-specific; no use outside credentialed emergency role.', blocksPublication: true }],
    proposedSections: ['Indication and authorization', 'Patient/device risk assessment', 'Device-specific supervised competency', 'Monitoring and documentation', 'Complication response and escalation'],
    videoCandidateIds: ['teleflex-arrow-ezio-clinical-vignettes-a013'],
    releaseRequirements: ['Legal/employer scope authorization verified', 'Country/subnational and facility policy confirmed', 'Exact device/consumable IFUs reviewed', 'Specialist clinical reviewer/approver recorded', 'Supervised practice and direct-observation validation approved', 'Practical video fully reviewed and reuse rights cleared']
  },

  {
    "id": "B-061",
    "title": "Adult surgical drain care and management",
    "track": "Basic",
    "population": "Adults aged 18 years and over",
    "contentStatus": "draft",
    "review": {
      "status": "draft",
      "reviewerRole": null,
      "reviewerOrganization": null,
      "approvedAt": null,
      "nextReviewAt": null,
      "version": "0.1-draft"
    },
    "availability": {
      "status": "unavailable",
      "jurisdictions": [],
      "subregions": [],
      "facilityRequired": true,
      "facilityIds": []
    },
    "learningOutcomes": [
      "Explain the purpose and indications for adult surgical drain care and management.",
      "Gather equipment specified by the approved patient-specific plan and exact product/device instructions.",
      "Demonstrate the locally approved nursing care sequence in supervised simulation.",
      "Recognize complications, stop criteria and escalation requirements."
    ],
    "workingDraft": {
      "purpose": "Provide routine nursing care and surveillance for an established surgical drain and its collection device under a current surgical plan, preserving patency and securement while identifying complications early.",
      "indications": [
        "An adult has an established surgical drain (for example, a closed-suction reservoir or passive drain) with a documented care plan.",
        "Drain output, reservoir status, dressing or insertion site requires scheduled review or authorized routine care."
      ],
      "equipment": [
        "Current surgical/drain plan and exact drain/reservoir manufacturer instructions.",
        "Hand hygiene supplies and PPE appropriate to anticipated exposure.",
        "Clean/aseptic dressing supplies and prescribed cleansing solution where site care is ordered.",
        "Graduated measuring container or calibrated reservoir markings, and approved output chart.",
        "Waste receptacle, replacement compatible reservoir only if ordered/authorized, and documentation tools."
      ],
      "steps": [
        "Verify patient, drain type/site, indication, prescribed suction or gravity status, expected output characteristics and who is authorized to manipulate or remove it.",
        "Explain care, obtain consent, provide privacy and assess pain before handling the drain.",
        "Perform hand hygiene and apply task-appropriate PPE; position the patient to expose the site without pulling the tubing.",
        "Inspect insertion site, dressing, fixation, tubing, connectors and reservoir for leakage, dislodgement, kinks, dependent loops, damage or signs of infection.",
        "Trace tubing from patient to reservoir and confirm the system remains configured exactly as prescribed. Do not clamp, strip, milk, flush or disconnect unless a specific order, IFU and local protocol authorize it.",
        "Measure and record output using the device markings or an approved graduated container; note amount, colour, consistency, odour and trend. Do not estimate when measurement is possible.",
        "Empty a closed-suction reservoir only when required by its design/capacity and care plan; use the device-specific method to restore suction, if applicable, without contaminating the port.",
        "Perform insertion-site dressing care only as prescribed, maintaining the approved aseptic technique and avoiding traction on the drain.",
        "Reassess patient comfort, site, drain security, function and output after care; promptly escalate unexpected changes.",
        "Document drain type/site, output, appearance, care performed, suction status, patient response and escalation."
      ],
      "safetyPrecautions": [
        "Do not remove, advance, reinsert, flush, clamp, strip or milk a drain without explicit authorization and exact device/local instructions.",
        "Sudden bright-red or rapidly increasing output, absent output with deterioration, dislodgement, severe pain, fever or haemodynamic change requires prompt escalation.",
        "Never reconnect a contaminated or disconnected system by improvisation; follow the device-specific replacement and escalation pathway.",
        "Keep drain secured and avoid dependent loops or traction; do not place the reservoir above the prescribed level.",
        "This draft excludes surgical drain insertion and removal and remains locked pending specialist review, IFU/policy reconciliation, competency validation and video review."
      ],
      "evidenceSourceIds": [
        "rch-surgical-drains-noncardiac",
        "rch-wound-assessment-management"
      ],
      "videoCandidateIds": [
        "b061-surgical-drain-care-video"
      ],
      "reviewStatus": "draft",
      "publicationStatus": "locked_pending_specialist_review"
    },
    "evidenceClaims": [
      {
        "id": "B061-C01",
        "claim": "Adult surgical drain care and management requires patient-specific planning, scope authorization, local policy and exact product/device instructions; the draft is not a standalone authorization to practise.",
        "sourceIds": [
          "rch-surgical-drains-noncardiac",
          "rch-wound-assessment-management"
        ],
        "status": "evidence_mapped_local_review_required"
      }
    ],
    "unresolvedConflicts": [
      {
        "id": "B061-CONFLICT-01",
        "topic": "Scope, indications, patient-specific parameters, device instructions and local governance",
        "sources": [
          "rch-surgical-drains-noncardiac",
          "rch-wound-assessment-management"
        ],
        "resolution": "Resolve against current jurisdictional guidance, facility policy, specialist review and exact manufacturer IFU before release.",
        "blocksPublication": true
      }
    ],
    "proposedSections": [
      "Purpose and indications",
      "Equipment",
      "Step-by-step procedure",
      "Safety precautions",
      "Practical video"
    ],
    "videoCandidateIds": [
      "b061-surgical-drain-care-video"
    ],
    "releaseRequirements": [
      "Jurisdictional scope and facility authorization verified",
      "Current local policy and exact product/device IFU reconciled",
      "Qualified specialist reviewer and approval authority recorded",
      "Supervised simulation and direct-observation competency approved",
      "Practical video reviewed for clinical accuracy, captions, accessibility and rights",
      "Publication lock retained until all release requirements are met"
    ]
  },
  {
    "id": "B-062",
    "title": "Adult suture and surgical staple removal",
    "track": "Basic",
    "population": "Adults aged 18 years and over",
    "contentStatus": "draft",
    "review": {
      "status": "draft",
      "reviewerRole": null,
      "reviewerOrganization": null,
      "approvedAt": null,
      "nextReviewAt": null,
      "version": "0.1-draft"
    },
    "availability": {
      "status": "unavailable",
      "jurisdictions": [],
      "subregions": [],
      "facilityRequired": true,
      "facilityIds": []
    },
    "learningOutcomes": [
      "Explain the purpose and indications for adult suture and surgical staple removal.",
      "Gather equipment specified by the approved patient-specific plan and exact product/device instructions.",
      "Demonstrate the locally approved nursing care sequence in supervised simulation.",
      "Recognize complications, stop criteria and escalation requirements."
    ],
    "workingDraft": {
      "purpose": "Remove selected external skin sutures or staples only when wound healing has been reviewed and a current authorized removal plan specifies timing and extent.",
      "indications": [
        "A responsible clinician has documented that the incision is suitable for removal and specified which sutures/staples and when.",
        "The practitioner has current competency and authorization for the closure type and removal device."
      ],
      "equipment": [
        "Removal order/care plan and wound-closure type information.",
        "Hand hygiene supplies and PPE.",
        "Clean or sterile dressing pack and forceps as specified by local aseptic policy.",
        "Correct sterile suture scissors or staple remover; sharps container.",
        "Approved skin antiseptic/cleansing product, gauze and closure strips/dressing if prescribed.",
        "Wound documentation chart and escalation access."
      ],
      "steps": [
        "Verify identity, order, closure type, planned removal extent and wound-healing review; clarify any discrepancy before starting.",
        "Explain the procedure, obtain consent, assess pain and provide prescribed analgesia if needed.",
        "Inspect incision for approximation, healing, drainage, infection, swelling, tenderness, tissue fragility and dehiscence risk before removing anything.",
        "Stop and obtain surgical review if edges are separated, healing is poor, infection or significant drainage is suspected, or removal plan is unclear.",
        "Prepare equipment, perform hand hygiene and use the aseptic technique required by local policy.",
        "Remove only the number/type specified in the order, using the correct instrument and technique taught for that closure material; avoid pulling contaminated external material through tissue.",
        "After each removal, reassess wound-edge approximation and tissue response before proceeding. Follow the staged/every-other removal plan if prescribed.",
        "Apply closure strips or dressing only when prescribed or included in the authorized plan; do not create tension or force wound edges together.",
        "Dispose of removed sutures/staples as sharps or clinical waste according to policy; count/account for removed items when required.",
        "Document wound appearance, number/type removed, remaining closure material, dressing/strips applied, tolerance and any escalation."
      ],
      "safetyPrecautions": [
        "Do not remove buried, subcuticular, retention or specialty sutures unless specifically trained and authorized for that closure type.",
        "Never proceed against wound separation, poor healing, infection concern or unclear surgical instructions.",
        "Do not infer a universal removal day; timing depends on site, closure, healing and surgeon plan.",
        "Use correct instruments and sharps precautions; do not cut or pull blindly.",
        "Escalate wound dehiscence, bleeding, purulent drainage, spreading inflammation, fever or disproportionate pain.",
        "Draft remains locked pending surgical/wound specialist review, local policy and competency approval."
      ],
      "evidenceSourceIds": [
        "nice-surgical-site-infection-ng125",
        "rch-wound-assessment-management",
        "wounds-canada-bpr-2025"
      ],
      "videoCandidateIds": [
        "b062-suture-staple-removal-video"
      ],
      "reviewStatus": "draft",
      "publicationStatus": "locked_pending_specialist_review"
    },
    "evidenceClaims": [
      {
        "id": "B062-C01",
        "claim": "Adult suture and surgical staple removal requires patient-specific planning, scope authorization, local policy and exact product/device instructions; the draft is not a standalone authorization to practise.",
        "sourceIds": [
          "nice-surgical-site-infection-ng125",
          "rch-wound-assessment-management",
          "wounds-canada-bpr-2025"
        ],
        "status": "evidence_mapped_local_review_required"
      }
    ],
    "unresolvedConflicts": [
      {
        "id": "B062-CONFLICT-01",
        "topic": "Scope, indications, patient-specific parameters, device instructions and local governance",
        "sources": [
          "nice-surgical-site-infection-ng125",
          "rch-wound-assessment-management",
          "wounds-canada-bpr-2025"
        ],
        "resolution": "Resolve against current jurisdictional guidance, facility policy, specialist review and exact manufacturer IFU before release.",
        "blocksPublication": true
      }
    ],
    "proposedSections": [
      "Purpose and indications",
      "Equipment",
      "Step-by-step procedure",
      "Safety precautions",
      "Practical video"
    ],
    "videoCandidateIds": [
      "b062-suture-staple-removal-video"
    ],
    "releaseRequirements": [
      "Jurisdictional scope and facility authorization verified",
      "Current local policy and exact product/device IFU reconciled",
      "Qualified specialist reviewer and approval authority recorded",
      "Supervised simulation and direct-observation competency approved",
      "Practical video reviewed for clinical accuracy, captions, accessibility and rights",
      "Publication lock retained until all release requirements are met"
    ]
  },
  {
    "id": "B-063",
    "title": "Surgical skin preparation for a procedure",
    "track": "Basic",
    "population": "Adults aged 18 years and over",
    "contentStatus": "draft",
    "review": {
      "status": "draft",
      "reviewerRole": null,
      "reviewerOrganization": null,
      "approvedAt": null,
      "nextReviewAt": null,
      "version": "0.1-draft"
    },
    "availability": {
      "status": "unavailable",
      "jurisdictions": [],
      "subregions": [],
      "facilityRequired": true,
      "facilityIds": []
    },
    "learningOutcomes": [
      "Explain the purpose and indications for surgical skin preparation for a procedure.",
      "Gather equipment specified by the approved patient-specific plan and exact product/device instructions.",
      "Demonstrate the locally approved nursing care sequence in supervised simulation.",
      "Recognize complications, stop criteria and escalation requirements."
    ],
    "workingDraft": {
      "purpose": "Prepare intact skin at the planned procedure site using the antiseptic product and technique selected by the procedural team and local surgical-site infection prevention policy.",
      "indications": [
        "A planned invasive procedure requires pre-procedure skin antisepsis under the approved protocol.",
        "The assigned practitioner is trained and authorized to prepare the site using the exact antiseptic product."
      ],
      "equipment": [
        "Procedure-specific site-preparation order and approved antiseptic protocol.",
        "Exact antiseptic product, applicator and manufacturer instructions, including contact and drying requirements.",
        "PPE, hand hygiene supplies and clean gloves; sterile gloves if required by procedure phase/policy.",
        "Absorbent towels, protection for linens and equipment to prevent pooling.",
        "Hair-clipper only if hair removal is specifically indicated and authorized; no razor.",
        "Documentation and allergy/skin-reaction escalation pathway."
      ],
      "steps": [
        "Confirm patient, procedure, site and laterality with the procedural team; verify the approved preparation method and product.",
        "Check allergy history, prior antiseptic reactions, skin condition, mucosal proximity, age-related restrictions and product contraindications.",
        "Explain the preparation, obtain consent as applicable, preserve dignity and position the patient safely.",
        "Inspect skin and identify wounds, burns, irritation, adhesive sensitivity or areas requiring an alternative product or specialist decision.",
        "Perform hand hygiene and apply PPE; protect linens, pooling-prone areas, eyes, ears, mucosa and ignition sources as required by product IFU.",
        "Prepare the site using the exact product applicator and locally approved application field and technique; do not improvise dilution or combine products.",
        "Observe the required contact and drying process exactly as specified by the product IFU and local policy; prevent pooling under the patient or tourniquet/electrodes.",
        "Do not wipe off the antiseptic unless the product instructions or clinical plan specifically require it; allow complete drying before draping or electrosurgery.",
        "Dispose of applicators and contaminated materials safely; remove PPE and perform hand hygiene.",
        "Document product, site, skin condition, any reaction and completion/handover to the procedural team."
      ],
      "safetyPrecautions": [
        "Antiseptic choice, concentration, applicator, field, contact time and drying time are product- and patient-specific; do not publish universal values.",
        "Alcohol-based preparations are flammable until fully dry; prevent pooling and follow electrosurgery/fire-safety precautions.",
        "Protect eyes, ears, mucosa, open wounds and neonate/infant skin according to exact product IFU; this draft is adult focused.",
        "Do not shave with a razor. Hair removal, if required, follows local policy and approved clipping method.",
        "Stop for suspected allergy, chemical injury or unexpected skin reaction and escalate.",
        "Draft remains locked pending perioperative/IPC specialist review and exact product IFU approval."
      ],
      "evidenceSourceIds": [
        "cdc-core-infection-prevention-practices",
        "nice-surgical-site-infection-ng125",
        "nice-cg139-healthcare-infections"
      ],
      "videoCandidateIds": [
        "b063-surgical-skin-preparation-video"
      ],
      "reviewStatus": "draft",
      "publicationStatus": "locked_pending_specialist_review"
    },
    "evidenceClaims": [
      {
        "id": "B063-C01",
        "claim": "Surgical skin preparation for a procedure requires patient-specific planning, scope authorization, local policy and exact product/device instructions; the draft is not a standalone authorization to practise.",
        "sourceIds": [
          "cdc-core-infection-prevention-practices",
          "nice-surgical-site-infection-ng125",
          "nice-cg139-healthcare-infections"
        ],
        "status": "evidence_mapped_local_review_required"
      }
    ],
    "unresolvedConflicts": [
      {
        "id": "B063-CONFLICT-01",
        "topic": "Scope, indications, patient-specific parameters, device instructions and local governance",
        "sources": [
          "cdc-core-infection-prevention-practices",
          "nice-surgical-site-infection-ng125",
          "nice-cg139-healthcare-infections"
        ],
        "resolution": "Resolve against current jurisdictional guidance, facility policy, specialist review and exact manufacturer IFU before release.",
        "blocksPublication": true
      }
    ],
    "proposedSections": [
      "Purpose and indications",
      "Equipment",
      "Step-by-step procedure",
      "Safety precautions",
      "Practical video"
    ],
    "videoCandidateIds": [
      "b063-surgical-skin-preparation-video"
    ],
    "releaseRequirements": [
      "Jurisdictional scope and facility authorization verified",
      "Current local policy and exact product/device IFU reconciled",
      "Qualified specialist reviewer and approval authority recorded",
      "Supervised simulation and direct-observation competency approved",
      "Practical video reviewed for clinical accuracy, captions, accessibility and rights",
      "Publication lock retained until all release requirements are met"
    ]
  },
  {
    "id": "B-064",
    "title": "Adult pressure-area care and pressure-injury prevention",
    "track": "Basic",
    "population": "Adults aged 18 years and over",
    "contentStatus": "draft",
    "review": {
      "status": "draft",
      "reviewerRole": null,
      "reviewerOrganization": null,
      "approvedAt": null,
      "nextReviewAt": null,
      "version": "0.1-draft"
    },
    "availability": {
      "status": "unavailable",
      "jurisdictions": [],
      "subregions": [],
      "facilityRequired": true,
      "facilityIds": []
    },
    "learningOutcomes": [
      "Explain the purpose and indications for adult pressure-area care and pressure-injury prevention.",
      "Gather equipment specified by the approved patient-specific plan and exact product/device instructions.",
      "Demonstrate the locally approved nursing care sequence in supervised simulation.",
      "Recognize complications, stop criteria and escalation requirements."
    ],
    "workingDraft": {
      "purpose": "Reduce avoidable pressure and shear, protect skin and support individualized prevention and early escalation for adults at risk of pressure injury.",
      "indications": [
        "An adult has reduced mobility, sensation, perfusion, moisture control or other documented pressure-injury risk.",
        "A patient requires routine skin protection, repositioning support, pressure-redistributing equipment or care of an existing pressure area under a plan."
      ],
      "equipment": [
        "Individualized pressure-injury prevention and repositioning plan.",
        "Suitable pressure-redistributing mattress, cushion and positioning aids selected for the patient.",
        "Skin-cleansing and barrier products approved for the patient and local policy.",
        "PPE and hand hygiene supplies.",
        "Approved skin assessment/documentation tool and escalation pathway.",
        "Slide sheets or transfer aids to reduce friction and shear."
      ],
      "steps": [
        "Review the individualized risk and prevention plan, mobility restrictions, comfort goals, device-related risks and any existing pressure injury.",
        "Explain care, obtain consent and involve the patient in position choice and self-repositioning where possible.",
        "Perform hand hygiene and use PPE appropriate to contact; ensure privacy, safe moving equipment and adequate assistance.",
        "Inspect skin and pressure-prone areas during care, including beneath/around medical devices; consider colour, temperature, moisture, firmness, pain and tissue change across all skin tones.",
        "Cleanse soiled/moist skin gently, dry without friction and apply approved barrier protection when indicated by the plan.",
        "Reposition using approved handling aids and technique, offloading vulnerable areas while respecting fractures, lines, drains, respiratory status and patient tolerance.",
        "Check that heels and other vulnerable areas are appropriately offloaded and that positioning devices do not create new pressure points.",
        "Ensure prescribed mattress/cushion is functioning, correctly set up and suitable for the patient; report equipment failure or poor fit.",
        "Encourage mobility, nutrition/hydration support and patient participation according to the multidisciplinary plan.",
        "Document skin findings, positions/offloading, equipment, tolerance, education and escalation; update handover and individualized plan as required."
      ],
      "safetyPrecautions": [
        "Do not apply a universal turning interval or position; frequency and method must be individualized and reviewed against current guidance and patient tolerance.",
        "Do not massage or vigorously rub persistent erythema or vulnerable tissue.",
        "Do not use donut/ring devices or unapproved padding that concentrates pressure.",
        "Inspect under devices and securements; device-related pressure injury requires prompt review.",
        "Escalate non-blanching discolouration, blistering, tissue loss, increasing pain, temperature/texture change or suspected deep tissue injury; do not independently stage outside competence.",
        "Draft remains locked pending tissue-viability specialist review, local policy and competency validation."
      ],
      "evidenceSourceIds": [
        "rch-pressure-injury",
        "nice-pressure-ulcers-cg179",
        "rnao-pressure-injury-management-4e-2024",
        "international-pressure-injury-guideline-4e-2026"
      ],
      "videoCandidateIds": [
        "b064-pressure-area-care-video"
      ],
      "reviewStatus": "draft",
      "publicationStatus": "locked_pending_specialist_review"
    },
    "evidenceClaims": [
      {
        "id": "B064-C01",
        "claim": "Adult pressure-area care and pressure-injury prevention requires patient-specific planning, scope authorization, local policy and exact product/device instructions; the draft is not a standalone authorization to practise.",
        "sourceIds": [
          "rch-pressure-injury",
          "nice-pressure-ulcers-cg179",
          "rnao-pressure-injury-management-4e-2024",
          "international-pressure-injury-guideline-4e-2026"
        ],
        "status": "evidence_mapped_local_review_required"
      }
    ],
    "unresolvedConflicts": [
      {
        "id": "B064-CONFLICT-01",
        "topic": "Scope, indications, patient-specific parameters, device instructions and local governance",
        "sources": [
          "rch-pressure-injury",
          "nice-pressure-ulcers-cg179",
          "rnao-pressure-injury-management-4e-2024",
          "international-pressure-injury-guideline-4e-2026"
        ],
        "resolution": "Resolve against current jurisdictional guidance, facility policy, specialist review and exact manufacturer IFU before release.",
        "blocksPublication": true
      }
    ],
    "proposedSections": [
      "Purpose and indications",
      "Equipment",
      "Step-by-step procedure",
      "Safety precautions",
      "Practical video"
    ],
    "videoCandidateIds": [
      "b064-pressure-area-care-video"
    ],
    "releaseRequirements": [
      "Jurisdictional scope and facility authorization verified",
      "Current local policy and exact product/device IFU reconciled",
      "Qualified specialist reviewer and approval authority recorded",
      "Supervised simulation and direct-observation competency approved",
      "Practical video reviewed for clinical accuracy, captions, accessibility and rights",
      "Publication lock retained until all release requirements are met"
    ]
  },
  {
    "id": "B-065",
    "title": "Adult intravenous fluid administration and monitoring",
    "track": "Basic",
    "population": "Adults aged 18 years and over",
    "contentStatus": "draft",
    "review": {
      "status": "draft",
      "reviewerRole": null,
      "reviewerOrganization": null,
      "approvedAt": null,
      "nextReviewAt": null,
      "version": "0.1-draft"
    },
    "availability": {
      "status": "unavailable",
      "jurisdictions": [],
      "subregions": [],
      "facilityRequired": true,
      "facilityIds": []
    },
    "learningOutcomes": [
      "Explain the purpose and indications for adult intravenous fluid administration and monitoring.",
      "Gather equipment specified by the approved patient-specific plan and exact product/device instructions.",
      "Demonstrate the locally approved nursing care sequence in supervised simulation.",
      "Recognize complications, stop criteria and escalation requirements."
    ],
    "workingDraft": {
      "purpose": "Administer a prescribed IV fluid using the approved access device and infusion method, and monitor patient response, fluid balance and device complications.",
      "indications": [
        "A valid prescription specifies fluid type, additives if any, route, rate/volume or titration instructions and review plan.",
        "The patient has an appropriate vascular access device and the practitioner is authorized and competent for the selected infusion device."
      ],
      "equipment": [
        "Current prescription and patient-specific fluid/monitoring plan.",
        "Correct IV fluid container and compatible administration set/extension/connectors.",
        "Infusion pump or gravity equipment approved for the prescription and exact device IFU.",
        "PPE, hand hygiene supplies and aseptic connection supplies.",
        "Approved IV site assessment and fluid balance/observation charts.",
        "Emergency escalation equipment and extravasation/infiltration pathway where indicated."
      ],
      "steps": [
        "Verify patient identity, prescription, fluid, additives, route, rate, volume, compatibility, indication, allergies and planned review; resolve discrepancies before administration.",
        "Assess patient status and relevant fluid balance, prescribed monitoring, vascular access type/site and existing infusion before connecting.",
        "Check fluid container integrity, clarity, expiry, label and any pharmacy-prepared additives against the prescription and local medication/IV policy.",
        "Select compatible administration set and pump; inspect packaging, connectors and device status, and follow exact manufacturer priming and setup instructions.",
        "Perform hand hygiene, use aseptic non-touch technique and task-appropriate PPE; maintain key-part and key-site protection during connection.",
        "Trace the line from fluid container to patient and confirm the correct access route; never connect an IV set to an enteral or other non-IV route.",
        "Prime the set and program the infusion device strictly to the verified prescription; an independent check is required where local high-risk policy specifies it.",
        "Connect to the authorized access device using local aseptic technique, confirm securement and initiate infusion as prescribed.",
        "Reassess the patient and IV site for pain, swelling, leakage, erythema, resistance, coolness, warmth, pump alarms and clinical response at the prescribed frequency.",
        "Monitor input/output, cumulative fluid balance, observations and relevant laboratory results as directed; report overload, inadequate response or deterioration promptly.",
        "At completion or changeover, follow the prescription and device IFU for disconnection, container/set replacement and line care; document fluid, amount, rate, start/finish, access site, monitoring and response."
      ],
      "safetyPrecautions": [
        "Never independently prescribe or alter fluid type, rate, volume, additives or bolus; clarify incomplete or unsafe orders.",
        "Use only compatible, approved devices and sets; verify pump programming and follow required independent checks.",
        "Assess for infiltration, extravasation, phlebitis, infection, occlusion and fluid overload; stop/act/escalate according to the relevant local pathway.",
        "Do not flush or manipulate a line when extravasation or a vesicant-specific complication is suspected; follow the agent-specific protocol.",
        "Do not use a universal monitoring interval; patient acuity, fluid type, access and policy determine monitoring.",
        "Draft remains locked pending infusion specialist/pharmacy review, device IFU and local fluid policy reconciliation."
      ],
      "evidenceSourceIds": [
        "ins-infusion-therapy-standards-2024",
        "fda-infusion-pump-risk-reduction-clinicians",
        "openrn-iv-therapy-management-2023",
        "worcestershire-adult-fluid-balance-policy-2024"
      ],
      "videoCandidateIds": [
        "b065-iv-fluid-monitoring-video"
      ],
      "reviewStatus": "draft",
      "publicationStatus": "locked_pending_specialist_review"
    },
    "evidenceClaims": [
      {
        "id": "B065-C01",
        "claim": "Adult intravenous fluid administration and monitoring requires patient-specific planning, scope authorization, local policy and exact product/device instructions; the draft is not a standalone authorization to practise.",
        "sourceIds": [
          "ins-infusion-therapy-standards-2024",
          "fda-infusion-pump-risk-reduction-clinicians",
          "openrn-iv-therapy-management-2023",
          "worcestershire-adult-fluid-balance-policy-2024"
        ],
        "status": "evidence_mapped_local_review_required"
      }
    ],
    "unresolvedConflicts": [
      {
        "id": "B065-CONFLICT-01",
        "topic": "Scope, indications, patient-specific parameters, device instructions and local governance",
        "sources": [
          "ins-infusion-therapy-standards-2024",
          "fda-infusion-pump-risk-reduction-clinicians",
          "openrn-iv-therapy-management-2023",
          "worcestershire-adult-fluid-balance-policy-2024"
        ],
        "resolution": "Resolve against current jurisdictional guidance, facility policy, specialist review and exact manufacturer IFU before release.",
        "blocksPublication": true
      }
    ],
    "proposedSections": [
      "Purpose and indications",
      "Equipment",
      "Step-by-step procedure",
      "Safety precautions",
      "Practical video"
    ],
    "videoCandidateIds": [
      "b065-iv-fluid-monitoring-video"
    ],
    "releaseRequirements": [
      "Jurisdictional scope and facility authorization verified",
      "Current local policy and exact product/device IFU reconciled",
      "Qualified specialist reviewer and approval authority recorded",
      "Supervised simulation and direct-observation competency approved",
      "Practical video reviewed for clinical accuracy, captions, accessibility and rights",
      "Publication lock retained until all release requirements are met"
    ]
  },
  {
    "id": "B-066",
    "title": "Adult nursing care of casts, splints and traction",
    "track": "Basic",
    "population": "Adults aged 18 years and over",
    "contentStatus": "draft",
    "review": {
      "status": "draft",
      "reviewerRole": null,
      "reviewerOrganization": null,
      "approvedAt": null,
      "nextReviewAt": null,
      "version": "0.1-draft"
    },
    "availability": {
      "status": "unavailable",
      "jurisdictions": [],
      "subregions": [],
      "facilityRequired": true,
      "facilityIds": []
    },
    "learningOutcomes": [
      "Explain the purpose and indications for adult nursing care of casts, splints and traction.",
      "Gather equipment specified by the approved patient-specific plan and exact product/device instructions.",
      "Demonstrate the locally approved nursing care sequence in supervised simulation.",
      "Recognize complications, stop criteria and escalation requirements."
    ],
    "workingDraft": {
      "purpose": "Provide safe nursing surveillance, positioning and patient education for an adult with an applied cast, splint or prescribed traction device; does not teach application or adjustment.",
      "indications": [
        "An adult has a cast, splint or traction device applied by an authorized practitioner and a documented orthopaedic plan.",
        "Routine neurovascular, skin, pain, alignment, device and mobility monitoring is required."
      ],
      "equipment": [
        "Current orthopaedic plan, restrictions and exact device instructions.",
        "Neurovascular observation chart and pain assessment tool.",
        "PPE and hand hygiene supplies.",
        "Positioning aids and prescribed mobility/transfer equipment.",
        "Cast protection and skin-care supplies specified by local policy.",
        "Escalation access and documentation tools."
      ],
      "steps": [
        "Verify patient, limb/site, injury/procedure, device type, weight-bearing and movement restrictions, traction prescription and escalation plan.",
        "Explain care and assess pain, sensation, movement, colour, temperature, swelling and capillary refill using the approved neurovascular assessment pathway.",
        "Inspect cast/splint edges, fit, integrity, pressure areas, skin visibility, odour, wetness and any damage; inspect traction frame, ropes, pulleys, pins and prescribed weights where applicable.",
        "Maintain limb alignment and prescribed elevation/positioning; support a wet cast only using the approved method for its material and manufacturer guidance.",
        "For traction, confirm weights hang freely, ropes remain in pulleys, knots/attachments are intact and the patient remains aligned; do not remove weights or alter traction unless explicitly ordered.",
        "Protect cast/splint from moisture and contamination according to product instructions; do not insert objects or powders beneath it.",
        "Support prescribed exercises and mobility only within the weight-bearing and movement plan; use appropriate transfer aids and assistance.",
        "Reassess pain and neurovascular status at the prescribed frequency and after repositioning or movement; compare trends and escalate deterioration.",
        "Teach the patient to report increasing pain, numbness, tingling, swelling, colour/temperature change, tightness, wetness, odour, drainage or device damage.",
        "Document observations, device condition, traction checks, mobility assistance, patient education and escalation."
      ],
      "safetyPrecautions": [
        "Do not apply, remove, split, bivalve, reshape or adjust casts, splints, pins, traction or weights unless separately authorized and competent.",
        "Pain out of proportion, pain on passive stretch, progressive swelling, sensory/motor change, pallor/coolness or impaired perfusion may indicate neurovascular compromise/compartment syndrome and requires urgent escalation.",
        "Never allow traction weights to rest on the floor or bed, or alter prescribed weight/alignment.",
        "Do not use objects to scratch beneath a cast or insert padding without an approved plan.",
        "Do not assume one neurovascular observation interval applies to all injuries; follow the orthopaedic plan and local policy.",
        "Draft remains locked pending orthopaedic specialist review and competency validation."
      ],
      "evidenceSourceIds": [
        "leveluprn-immobilization-devices-2025",
        "openstax-clinical-nursing-skills-transferring-patients",
        "osha-safe-patient-handling-healthcare"
      ],
      "videoCandidateIds": [
        "b066-cast-traction-care-video"
      ],
      "reviewStatus": "draft",
      "publicationStatus": "locked_pending_specialist_review"
    },
    "evidenceClaims": [
      {
        "id": "B066-C01",
        "claim": "Adult nursing care of casts, splints and traction requires patient-specific planning, scope authorization, local policy and exact product/device instructions; the draft is not a standalone authorization to practise.",
        "sourceIds": [
          "mater-dei-clinical-nursing-guide",
          "openstax-clinical-nursing-skills-transferring-patients",
          "osha-safe-patient-handling-healthcare"
        ],
        "status": "evidence_mapped_local_review_required"
      }
    ],
    "unresolvedConflicts": [
      {
        "id": "B066-CONFLICT-01",
        "topic": "Scope, indications, patient-specific parameters, device instructions and local governance",
        "sources": [
          "mater-dei-clinical-nursing-guide",
          "openstax-clinical-nursing-skills-transferring-patients",
          "osha-safe-patient-handling-healthcare"
        ],
        "resolution": "Resolve against current jurisdictional guidance, facility policy, specialist review and exact manufacturer IFU before release.",
        "blocksPublication": true
      }
    ],
    "proposedSections": [
      "Purpose and indications",
      "Equipment",
      "Step-by-step procedure",
      "Safety precautions",
      "Practical video"
    ],
    "videoCandidateIds": [
      "b066-cast-traction-care-video"
    ],
    "releaseRequirements": [
      "Jurisdictional scope and facility authorization verified",
      "Current local policy and exact product/device IFU reconciled",
      "Qualified specialist reviewer and approval authority recorded",
      "Supervised simulation and direct-observation competency approved",
      "Practical video reviewed for clinical accuracy, captions, accessibility and rights",
      "Publication lock retained until all release requirements are met"
    ]
  },

  {
    id: 'B-067',
    title: 'Adult nebulized medication administration using a small-volume nebulizer',
    track: 'Basic',
    population: 'Adults aged 18 years and over',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: [
      'Verify the prescribed nebulized medicine, dose, route, device and patient-specific instructions.',
      'Prepare and administer a prescribed treatment using the approved small-volume nebulizer system.',
      'Assess and document the patient response and recognize treatment-related deterioration or adverse effects.'
    ],
    workingDraft: {
      purpose: 'Administer a prescribed inhaled medication to an adult using a compatible small-volume nebulizer while monitoring respiratory response and medication-related effects.',
      indications: [
        'A valid prescription or locally authorized protocol specifies a medication for administration by small-volume nebulizer.',
        'The patient requires the prescribed nebulized treatment and can use the selected mouthpiece, mask or other approved interface.',
        'A supervised skills session is being conducted with a compatible nebulizer and simulated or appropriately consented patient.'
      ],
      equipment: [
        'Current medication prescription or authorized protocol, medication administration record and patient identification method.',
        'Prescribed nebulizer medication and any prescribed diluent, checked against the product instructions.',
        'Compatible small-volume nebulizer chamber, tubing, mouthpiece or aerosol mask.',
        'Prescribed compressed-gas source or approved nebulizer compressor and compatible flow control.',
        'Pulse oximeter and other respiratory observation equipment required by the patient plan.',
        'PPE, hand-hygiene supplies and approved equipment cleaning/disinfection materials.'
      ],
      steps: [
        'Confirm patient identity, prescription, medicine, dose, route, time, allergies, expiry and any relevant contraindications or precautions.',
        'Assess and record baseline respiratory status, work of breathing, respiratory rate, oxygen saturation where indicated, heart rate and other medicine-specific observations.',
        'Explain the treatment, obtain consent and position the patient comfortably, usually upright when tolerated.',
        'Perform hand hygiene and prepare the medication using the prescribed dose and exact product instructions; do not substitute or combine medicines without an authorized order.',
        'Assemble the nebulizer chamber, tubing and prescribed mouthpiece or mask according to the exact device instructions and check that connections are secure.',
        'Add the prescribed medication and diluent to the chamber using the required aseptic handling method and avoid contaminating the chamber or medication.',
        'Connect the nebulizer to the prescribed gas source or compressor and use only the flow or operating setting specified for that exact device and treatment.',
        'Apply the mouthpiece or mask correctly and coach the patient to breathe as instructed for the device; maintain observation throughout treatment.',
        'Continue until the prescribed treatment is complete or the device indicates completion, and stop/escalate if the patient deteriorates or develops a concerning reaction.',
        'Reassess respiratory status and relevant medication effects, document the medicine, dose, time, device, response and any adverse effects or escalation.',
        'Dismantle, clean, disinfect, dry and store reusable components exactly as specified by the device manufacturer and local infection-prevention policy; perform hand hygiene.'
      ],
      safetyPrecautions: [
        'A video demonstration does not authorize medication administration; follow the prescription, local scope and medication policy.',
        'Do not copy medication doses, diluent volumes or gas-flow settings from a video; these depend on the prescription, medicine and exact nebulizer model.',
        'Do not mix medicines unless compatibility and the combined prescription are confirmed by an authorized source.',
        'Use the prescribed oxygen or compressed-gas source; do not assume oxygen is the correct driving gas for every patient or device.',
        'Monitor for worsening respiratory distress, hypoxaemia, paradoxical bronchospasm, tachycardia, tremor or other medicine-specific adverse effects and escalate promptly.',
        'Do not share single-patient interfaces or reusable components without the required cleaning, disinfection or replacement process.'
      ],
      evidenceSourceIds: ['openstax-clinical-nursing-skills-inhaled-medications-2023', 'utoledo-nebulizer-policy-3364-125-23'],
      videoCandidateIds: ['stlcc-small-volume-nebulizer-b067'],
      reviewStatus: 'draft',
      publicationStatus: 'locked_pending_specialist_review'
    },
    evidenceClaims: [{ id: 'B067-C01', claim: 'Adult small-volume nebulizer medication administration requires a valid prescription, compatible device setup, patient monitoring and device-specific cleaning and processing.', sourceIds: ['openstax-clinical-nursing-skills-inhaled-medications-2023', 'utoledo-nebulizer-policy-3364-125-23'], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [],
    proposedSections: ['Prescription and patient checks', 'Equipment preparation', 'Medication preparation', 'Nebulizer administration', 'Monitoring and documentation', 'Cleaning and storage'],
    videoCandidateIds: ['stlcc-small-volume-nebulizer-b067'],
    releaseRequirements: [
      'Medication and nebulizer device instructions checked against the exact products used',
      'Local oxygen/compressed-gas, medication and infection-prevention policies reconciled',
      'Practical video reviewed for clinical accuracy, patient privacy, captions and rights',
      'Direct-observation competency expectations defined for the intended learner group'
    ]
  },

  {
    id: 'B-068',
    title: 'Adult colostomy pouch change and stoma care',
    track: 'Basic',
    population: 'Adults aged 18 years and over with an established colostomy',
    contentStatus: 'draft',
    review: { status: 'draft', reviewerRole: null, reviewerOrganization: null, approvedAt: null, nextReviewAt: null, version: '0.1-draft' },
    availability: { status: 'unavailable', jurisdictions: [], subregions: [], facilityRequired: true, facilityIds: [] },
    learningOutcomes: [
      'Assess an established colostomy stoma, output and surrounding skin.',
      'Remove and replace a compatible colostomy pouching system while protecting peristomal skin.',
      'Recognize complications, document findings and escalate concerns.'
    ],
    workingDraft: {
      purpose: 'Provide routine care of an established adult colostomy by assessing the stoma and peristomal skin and changing a compatible pouching system while maintaining comfort, dignity and skin integrity.',
      indications: [
        'An established colostomy pouch requires emptying or replacement because it is full, leaking, damaged or due for change under the patient-specific plan.',
        'Peristomal skin and stoma assessment is required during routine pouch care.',
        'A supervised skills session is being conducted using a compatible pouching system and simulated or appropriately consented patient.'
      ],
      equipment: [
        'Patient-specific colostomy pouching system and compatible replacement accessories.',
        'Clean gloves, apron and additional PPE according to anticipated exposure and local policy.',
        'Warm water or approved skin-cleaning materials, soft wipes or gauze and a towel.',
        'Stoma measuring guide, scissors if required by the product, and a template for the correct opening size.',
        'Waste bag, disposal supplies and hand-hygiene materials.',
        'Skin barrier or other accessories only when indicated by the patient plan and exact product instructions.'
      ],
      steps: [
        'Confirm patient identity, explain the procedure, obtain consent, provide privacy and check the patient-specific stoma and pouching plan.',
        'Assess pain, general condition, stoma output and the current pouch for leakage, wear, fit or damage; note any recent change in output.',
        'Prepare the correct replacement system and accessories before removing the existing pouch. Perform hand hygiene and apply appropriate PPE.',
        'If the pouch contains output, empty it into the designated receptacle using the approved method before removal.',
        'Gently loosen the adhesive barrier while supporting the surrounding skin; use only an approved adhesive remover if required by the product and care plan.',
        'Inspect the stoma and peristomal skin for colour, moisture, size, shape, bleeding, irritation, breakdown, leakage or other changes.',
        'Clean the peristomal skin with the approved method, avoid unnecessary friction and dry the area thoroughly before applying the new barrier.',
        'Measure the stoma when required and prepare the barrier opening according to the exact pouching-system instructions, allowing the correct fit without constricting the stoma or exposing excessive skin.',
        'Apply the barrier and pouch in the correct position, smooth and secure the seal, and check that the outlet is closed and the system is comfortable.',
        'Dispose of used materials safely, remove PPE and perform hand hygiene.',
        'Document stoma appearance, peristomal skin condition, output characteristics when relevant, pouch system used, patient tolerance, education and any escalation.'
      ],
      safetyPrecautions: [
        'Follow the patient-specific ostomy plan and exact manufacturer instructions; do not apply a universal pouch-change interval.',
        'Do not forcefully remove an adhesive barrier or scrub fragile peristomal skin.',
        'Do not use powders, creams, solvents or skin products unless they are approved for the patient and compatible with the pouching system.',
        'A dusky, purple or black stoma, significant or persistent bleeding, severe pain, marked retraction or prolapse, obstruction symptoms, severe skin breakdown or sudden high output requires prompt clinical assessment and escalation.',
        'Do not generalize a colostomy demonstration to ileostomy or urostomy care; output characteristics, hydration risks and product plans differ.',
        'A video does not replace ostomy specialist instruction, supervised practice or patient-specific assessment.'
      ],
      evidenceSourceIds: ['openrn-wound-assessment-nursing-skills-2023'],
      videoCandidateIds: ['nursingcom-colostomy-pouch-change-b068'],
      reviewStatus: 'draft',
      publicationStatus: 'locked_pending_specialist_review'
    },
    evidenceClaims: [{ id: 'B068-C01', claim: 'Adult colostomy pouch care requires stoma and peristomal skin assessment, a compatible pouching system and patient-specific product instructions.', sourceIds: ['openrn-wound-assessment-nursing-skills-2023'], status: 'evidence_mapped_local_review_required' }],
    unresolvedConflicts: [],
    proposedSections: ['Stoma and skin assessment', 'Pouch removal', 'Peristomal skin care', 'New pouch application', 'Documentation and escalation'],
    videoCandidateIds: ['nursingcom-colostomy-pouch-change-b068'],
    releaseRequirements: [
      'Exact pouching system and accessories matched to the intended patient group',
      'Local waste, skin-care and ostomy specialist escalation pathways reconciled',
      'Practical video reviewed for clinical accuracy, captions and rights',
      'Supervised competency expectations defined for the intended learner group'
    ]
  },
];

export function getDraftProcedure(id) {
  return draftProcedures.find(procedure => procedure.id === id) || null;
}
