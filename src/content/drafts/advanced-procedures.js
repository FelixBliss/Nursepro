// Structured draft metadata for Advanced A-014–A-040.
// This collection is intentionally separate from governed learner content.
const baseReview = () => ({
  status: 'draft',
  reviewerRole: null,
  reviewerOrganization: null,
  approvedAt: null,
  nextReviewAt: null,
  version: '0.1-draft'
});

const baseAvailability = () => ({
  status: 'unavailable',
  jurisdictions: [],
  subregions: [],
  facilityRequired: true,
  facilityIds: []
});

const releaseRequirements = [
  'Applicable country and subnational scope/authorization verified',
  'Current jurisdiction-specific clinical guideline and facility policy reviewed',
  'Exact device/consumable manufacturer instructions for use reviewed',
  'Qualified specialist clinical reviewer and approval authority recorded',
  'Supervised simulation and direct-observation competency criteria approved',
  'Practical demonstration fully reviewed, captions checked and usage rights cleared',
  'Complications, stop criteria, escalation and review/withdrawal triggers documented',
  'Governed jurisdiction and facility/device profile activated before learner release'
];

const makeDraft = ({
  id, title, outcomes, claims, conflict, sections, videos = [], reviewer, workingDraft = null
}) => ({
  id,
  title,
  track: 'Advanced',
  population: 'Adults aged 18 years and over',
  contentStatus: 'draft',
  review: baseReview(),
  availability: baseAvailability(),
  learningOutcomes: outcomes,
  evidenceClaims: claims.map((claim, index) => ({
    id: `${id.replace('-', '')}-C${String(index + 1).padStart(2, '0')}`,
    claim,
    sourceIds: conflict.sourceIds,
    status: 'evidence_mapped_local_review_required'
  })),
  unresolvedConflicts: [{
    id: `${id.replace('-', '')}-CONFLICT-01`,
    topic: conflict.topic,
    sources: conflict.sourceIds,
    resolution: conflict.resolution,
    blocksPublication: true
  }],
  proposedSections: sections,
  workingDraft,
  videoCandidateIds: videos,
  requiredReviewer: reviewer,
  releaseRequirements: [...releaseRequirements]
});

export const advancedDraftProcedures = [
  makeDraft({
    id: 'A-014', title: 'Adult oropharyngeal airway insertion',
    workingDraft: {
      purpose: 'To provide a temporary oropharyngeal airway conduit that helps prevent the tongue and soft tissues from obstructing the upper airway in an appropriately selected unconscious adult, particularly during assisted ventilation. It is an adjunct and does not protect against aspiration or replace definitive airway management.',
      indications: [
        'An unconscious or deeply obtunded adult requires an airway adjunct and has no elicitable gag reflex, with upper-airway obstruction from loss of pharyngeal tone or a need to facilitate bag-mask ventilation.',
        'Use only within the practitioner’s current airway-adjunct authorization, the adopted adult airway algorithm and the exact device instructions.'
      ],
      equipment: [
        'Adult oropharyngeal airways in a range of sizes, with the exact model and manufacturer instructions available.',
        'Appropriate gloves and other PPE required by the exposure and infection-prevention risk.',
        'Suction unit with a suitable oral suction catheter immediately available.',
        'Bag-valve-mask with compatible adult mask and oxygen connection, plus the locally approved oxygen supply.',
        'Pulse oximeter and other monitoring required by the airway/emergency protocol.',
        'Alternative airway adjuncts and emergency airway equipment available under the local airway plan.'
      ],
      steps: [
        'Activate the appropriate emergency response and call for airway-skilled assistance when indicated. Maintain continuous attention to airway, breathing and circulation; do not delay basic airway opening, oxygenation or ventilation while preparing an adjunct.',
        'Confirm that the patient is an adult and that OPA placement is within your current role authorization and the adopted airway algorithm. Explain the action if the patient can hear or respond, while recognizing that an OPA is generally reserved for an unconscious or deeply obtunded patient without a gag reflex.',
        'Assess consciousness and airway reflexes. Do not insert an OPA in a conscious or semi-conscious patient with an intact or uncertain gag reflex, or when insertion provokes gagging, coughing or retching. Select another locally authorized airway strategy and escalate.',
        'Inspect the mouth for obstruction, loose teeth, dentures, blood, vomit, oral injury or restricted mouth opening. Remove only readily visible material when trained and permitted; suction secretions or vomit as indicated. Do not blindly sweep the mouth.',
        'Position the head and neck using the locally approved airway-opening manoeuvre. If cervical-spine injury is suspected, maintain spinal precautions and use the approved jaw-thrust approach rather than an unapproved head-tilt manoeuvre.',
        'Select the exact OPA model and size using its manufacturer instructions and the locally taught anatomical landmark method. Common external estimates use the corner of the mouth to the angle of the mandible; do not assume that one sizing method applies to every device or patient.',
        'Open the mouth using the approved technique and inspect the oral cavity. If the mouth cannot be opened safely, do not force the device; use the alternative airway plan and obtain skilled assistance.',
        'Insert the OPA using the technique taught for that specific device and approved by the local airway protocol. A trained clinician may use a tongue-depressor technique to guide the airway in its anatomical orientation; any rotation technique must be specifically taught and must avoid levering against the palate. Never force the airway against resistance.',
        'Advance only until the flange rests at the lips/teeth as intended by the device. Do not push the flange into the mouth or use the OPA to lever the jaw. Stop and remove it if gagging, retching, vomiting, bleeding, new trauma or unexpected resistance occurs.',
        'Reassess airway patency immediately. Look for improved airflow and chest movement and assess ventilation effectiveness using the monitoring and clinical measures required by the emergency protocol. An OPA does not by itself guarantee a patent airway or effective ventilation.',
        'If ventilation remains ineffective, reassess positioning, airway obstruction, device size and placement, mask seal and equipment. Suction when indicated and escalate promptly to the next step in the adopted difficult-airway/resuscitation pathway; do not repeatedly force or blindly reposition the adjunct.',
        'Secure or support the device only as specified by the manufacturer and local protocol. Continue close observation for displacement, obstruction, oral trauma, bleeding, vomiting or deterioration; remove or replace it only within the authorized airway plan.',
        'When the adjunct is no longer required, remove it using the approved technique, reassess airway and breathing, and continue the indicated airway support. Document indication, device/type/size, response, complications, escalation and practitioner role according to local policy.'
      ],
      safetyPrecautions: [
        'An intact or uncertain gag reflex is a contraindication: insertion can trigger gagging, vomiting, laryngospasm and aspiration.',
        'Do not use an OPA as a substitute for airway positioning, suction, oxygenation, ventilation or escalation. It is not a definitive airway and does not prevent aspiration.',
        'Incorrect sizing or placement can worsen obstruction or cause oral, dental, palatal or pharyngeal injury.',
        'Do not force insertion or use the device to lever the jaw. Stop for resistance, bleeding, trauma or gagging and reassess.',
        'Use spinal precautions and the locally approved manoeuvre when cervical-spine injury is suspected.',
        'Keep suction, bag-valve-mask equipment and skilled airway assistance immediately available.',
        'This is an adult simulation-first draft. It does not authorize independent clinical practice, paediatric use, foreign-body removal or advanced airway procedures.'
      ],
      evidenceSourceIds: ['merck-professional-opa-insertion', 'aha-adult-als-guideline-2025', 'erc-adult-als-guideline-2025-airway'],
      videoCandidateIds: ['geeky-medics-opa-adult-a014'],
      reviewStatus: 'draft',
      publicationStatus: 'locked_pending_specialist_review'
    },
    outcomes: ['Identify the adult OPA indication, contraindications and limits as an airway adjunct.', 'Demonstrate device identification, approved sizing and placement on an adult manikin under supervision.', 'Reassess airway patency and recognize trauma, gagging, vomiting, displacement or ineffective ventilation.', 'Escalate according to the adopted adult airway algorithm and role authorization.'],
    claims: ['OPA selection and use are dependent on adult airway assessment, role authorization and the adopted airway algorithm.', 'Device sizing, placement and complication response require exact-device training and supervised competency.'],
    conflict: {topic:'Adult airway adjunct indication, contraindications and device-specific sizing',sourceIds:['aha-adult-als-guideline-2025','erc-adult-als-guideline-2025-airway'],resolution:'Confirm current adult airway guidance, local credentialing and the exact OPA IFU. Do not publish a universal size or treat an OPA as a definitive airway.'},
    sections:['Indication and role limits','Contraindication screening','OPA types and manufacturer information','Supervised manikin competency','Reassessment, complications and escalation'],
    videos:['geeky-medics-opa-adult-a014'], reviewer:'Authorized airway clinician and emergency nursing educator'
  }),
  makeDraft({
    id: 'A-015', title: 'Adult nasopharyngeal airway insertion',
    workingDraft: {
      purpose: 'To provide a temporary nasopharyngeal airway conduit that can help relieve upper-airway obstruction in a selected adult who cannot tolerate an oropharyngeal airway or has limited mouth opening, while preserving close monitoring and readiness to escalate.',
      indications: [
        'An adult requires an airway adjunct and an OPA is not tolerated or cannot be placed, including selected patients with trismus or oral/jaw injury, when NPA use is permitted by the adopted airway protocol.',
        'Use only after screening for facial, skull-base and nasal contraindications and only within the practitioner’s current authorization and exact device instructions.'
      ],
      equipment: [
        'Adult nasopharyngeal airways in a range of internal diameters and lengths, with exact device instructions available.',
        'Water-soluble, device-compatible lubricant; do not use petroleum-based products unless the manufacturer explicitly permits them.',
        'Appropriate gloves and other PPE required by the exposure and infection-prevention risk.',
        'Suction unit with suitable oral/nasal suction equipment immediately available.',
        'Bag-valve-mask with compatible adult mask and oxygen connection, plus locally approved oxygen supply.',
        'Pulse oximeter and other monitoring required by the airway/emergency protocol.',
        'Alternative airway adjuncts and emergency airway equipment available under the local airway plan.'
      ],
      steps: [
        'Activate the appropriate emergency response and obtain airway-skilled assistance when indicated. Maintain airway positioning, oxygenation and ventilation support as required; do not delay essential resuscitation while preparing the adjunct.',
        'Confirm adult status, indication, role authorization and the adopted airway protocol. Explain the procedure if the patient can respond and obtain cooperation where possible.',
        'Screen carefully for suspected basilar skull fracture, significant mid-face or facial trauma, disruption of the nasal/nasopharyngeal anatomy, active severe nasal bleeding or obstruction. Do not insert when a contraindication is present; follow the local trauma/airway pathway and select an alternative adjunct.',
        'Identify relative risk factors such as recent nasal surgery, nasal deformity, polyps, coagulopathy, anticoagulant therapy or recurrent epistaxis. Seek senior airway review and follow the local protocol before proceeding; do not treat these risks as universally safe or unsafe without clinical context.',
        'Inspect both nares for patency, injury, bleeding, obstruction and anatomical asymmetry. Select the nostril and device only after this assessment; do not assume the same nostril or size is suitable for every patient.',
        'Select the device diameter and length using the exact manufacturer instructions and the locally approved adult sizing method. External estimates such as nostril-to-tragus/earlobe distance are only guides and must not override device-specific instructions or anatomy.',
        'Prepare suction, oxygenation/ventilation equipment and monitoring before insertion. Perform hand hygiene, apply appropriate PPE and lubricate the external shaft with a compatible water-soluble lubricant while keeping the lumen clear.',
        'Position the patient according to the airway and trauma plan. Align the airway with the nasal passage and advance gently along the floor of the nostril, directed posteriorly rather than upwards, following the natural passage and device curvature.',
        'Do not force the device. Stop immediately for resistance, significant pain, bleeding or evidence of false passage. Withdraw and reassess; any attempt using the other nostril or a different size must follow the local protocol and clinical reassessment.',
        'Advance only to the depth and endpoint specified for the selected device, leaving the flange correctly positioned externally. Do not advance beyond the device’s intended depth or use an improvised measurement.',
        'Reassess airway patency, airflow, respiratory effort, oxygenation and ventilation response using the measures required by the emergency protocol. An NPA may not relieve obstruction caused by other pathology and does not replace definitive airway management.',
        'If obstruction, bleeding, trauma, worsening respiratory status or ineffective ventilation occurs, stop and follow the local airway escalation pathway. Provide suction or alternative airway support only within training and authorization; do not blindly pass suction catheters through the NPA unless the device instructions and local competency explicitly permit it.',
        'Continue close monitoring for displacement, blockage, bleeding, pressure injury and deterioration. Remove or replace the adjunct only according to the adopted airway plan and practitioner authorization.',
        'Document indication, contraindication screening, nostril, device/type/size, insertion tolerance, airway response, complications and escalation according to local policy.'
      ],
      safetyPrecautions: [
        'Do not insert an NPA in suspected basilar skull fracture or significant mid-face trauma when prohibited by the adopted adult trauma/airway guideline; use the alternative airway pathway.',
        'Nasal bleeding is a recognized complication and may be more consequential with anticoagulation or coagulopathy. Stop for significant bleeding and escalate.',
        'Recent nasal surgery, polyps, deformity, obstruction and other nasal pathology require clinical review under local policy.',
        'Never force the device or direct it upwards. Advance gently along the floor of the nasal passage and stop for resistance, pain or bleeding.',
        'Use only compatible lubricant and keep the lumen clear. Do not use petroleum-based products unless explicitly permitted by the manufacturer.',
        'Do not assume a single size, nostril, insertion depth or suction practice applies across all devices and patients.',
        'This is an adult simulation-first draft. It does not authorize independent clinical practice, nasotracheal intubation, paediatric use or advanced airway procedures.'
      ],
      evidenceSourceIds: ['ncbi-statpearls-npa', 'aha-adult-als-guideline-2025', 'erc-adult-als-guideline-2025-airway'],
      videoCandidateIds: ['geeky-medics-npa-adult-a015'],
      reviewStatus: 'draft',
      publicationStatus: 'locked_pending_specialist_review'
    },
    outcomes:['Distinguish NPA from OPA and identify the adult use pathway.', 'Recognize facial, nasal and skull-base injury risks using the adopted policy.', 'Demonstrate supervised device-specific preparation and insertion on an adult task trainer.', 'Recognize bleeding, trauma, obstruction, displacement and ineffective airway support.'],
    claims:['NPA use and contraindication screening must follow current adult airway guidance and the exact device IFU.','Adult NPA practice must not be inferred from paediatric-only guidance or generalized across devices.'],
    conflict:{topic:'Trauma-related contraindications, sizing and device-specific technique',sourceIds:['rch-nasopharyngeal-airway','das-difficult-intubation-adults-2025'],resolution:'RCH is paediatric and may only inform age-separated comparison. Obtain adult airway authority and local policy before approval.'},
    sections:['Indication and contraindication screening','Adult anatomy and device identification','Supervised simulation','Reassessment and complication response'],
    videos:['geeky-medics-npa-adult-a015'],reviewer:'Authorized adult airway clinician'
  }),
  makeDraft({
    id:'A-016',title:'Adult bag-valve-mask ventilation',
    workingDraft: {
      purpose: 'To provide temporary positive-pressure ventilation to an adult with apnoea or inadequate spontaneous ventilation using a self-inflating bag, one-way valve and appropriately sized face mask. BVM is a bridge while the cause is treated and further airway support is arranged; it does not replace airway assessment, suction, oxygenation, monitoring or escalation.',
      indications: [
        'Adult apnoea, agonal breathing or inadequate respiratory effort with ineffective ventilation/oxygenation, including during resuscitation when bag-mask ventilation is part of the current adult life-support algorithm.',
        'Assisted ventilation as directed by an authorized clinician for acute respiratory failure or peri-procedural care, using the patient-specific plan and exact equipment instructions.',
        'Use only within current resuscitation/airway competency, role authorization and the adopted local emergency or critical-care protocol.'
      ],
      equipment: [
        'Adult self-inflating resuscitation bag with functioning one-way patient valve and compatible adult face masks in suitable sizes.',
        'Oxygen source with compatible tubing and reservoir when supplemental oxygen is indicated; verify the actual device setup and supply.',
        'Appropriate PPE based on infection risk and current transmission-based precautions; use an in-line high-efficiency filter when indicated and compatible with the device and local protocol.',
        'Working suction unit and suitable suction catheter immediately available.',
        'Pulse oximeter and ECG/haemodynamic monitoring as indicated; waveform capnography when required by the resuscitation or airway pathway and equipment availability.',
        'OPA/NPA and other airway adjuncts only when indicated, screened for contraindications and used by an authorized practitioner.',
        'Emergency airway equipment and skilled airway support immediately available.'
      ],
      steps: [
        'Recognize inadequate or absent breathing, activate the emergency/resuscitation response and call for airway-skilled assistance. Assess responsiveness, airway and breathing, and begin the current adult resuscitation pathway when cardiac arrest is suspected; do not delay indicated CPR or defibrillation while assembling the BVM.',
        'Assign team roles and confirm the ventilation plan. Distinguish cardiac-arrest ventilation from ventilation of a patient with a pulse: compression-to-ventilation coordination and ventilation rate must follow the current algorithm and local protocol. Do not apply one fixed rate to every clinical situation.',
        'Apply the required PPE and infection-control precautions. If a high-consequence respiratory pathogen is suspected or confirmed, follow current local transmission precautions, room/team controls and compatible in-line filter guidance. Avoid improvised filters or equipment combinations.',
        'Inspect the bag, valve, mask, oxygen tubing and reservoir for damage, correct assembly and compatibility. Test the self-inflating bag and one-way valve according to the manufacturer instructions. Connect oxygen and reservoir as prescribed by the local protocol; do not assume that oxygen connection alone proves adequate delivery.',
        'Select an adult mask that covers the nose and mouth without extending over the eyes or below the chin. Check for facial hair, facial injury, oedema, dentures, secretions, anatomical difficulty or other factors likely to impair a seal. Do not force a mask onto injured anatomy.',
        'Position the patient to optimize airway patency when safe and appropriate. Use head-tilt/chin-lift unless cervical-spine injury is suspected; use the locally approved jaw-thrust/spinal-protection approach in suspected trauma. Positioning must not delay urgent ventilation.',
        'Open and inspect the mouth. Suction visible secretions or vomit when indicated and within training; do not perform blind finger sweeps. Consider an OPA or NPA only after screening for the relevant contraindications and within role authorization.',
        'Whenever staffing and circumstances permit, use a two-person technique: one trained rescuer uses both hands to maintain mask seal and jaw lift while the second squeezes the bag. The two-handed jaw-lift approach is generally more effective than a one-handed seal. Use a one-person method only when necessary and within competency.',
        'Place the mask over the nose and mouth using the manufacturer-recommended orientation. Maintain a seal while lifting the mandible to open the airway; use the bony mandible for lift and avoid compressing soft tissues beneath the chin or neck. Do not press the mask down in a way that closes the airway.',
        'Deliver each breath in accordance with the applicable adult resuscitation or ventilation protocol, using only enough bag compression to produce visible chest rise. During adult cardiac arrest, follow the current algorithm; 2025 RCUK/ERC guidance describes each inspiratory breath over approximately one second with visible chest rise. Do not use this arrest-specific timing as a universal rate for patients with a pulse.',
        'Observe chest rise and fall, mask leak, patient response and available oxygenation/ventilation indicators. Visible chest rise is a practical sign of delivered ventilation but does not alone confirm adequate gas exchange or correct airway placement.',
        'If the chest does not rise or ventilation is ineffective, troubleshoot promptly: reposition the airway, improve the mask seal, use a two-person technique, check bag/valve/oxygen connections, suction when indicated and consider an appropriate adjunct after contraindication screening. Escalate to the next step in the local airway algorithm; do not repeatedly squeeze harder or faster.',
        'Avoid excessive ventilation. Rapid or large breaths can cause gastric inflation, regurgitation, aspiration and haemodynamic harm; inadequate breaths can also be harmful. Use the lowest effective ventilation that achieves the target specified by the applicable protocol and clinical response.',
        'If there is persistent failure to ventilate, significant facial trauma preventing a seal, suspected complete upper-airway obstruction, worsening hypoxaemia or deterioration, summon advanced airway support immediately and follow the local difficult-airway/resuscitation pathway. BVM must not delay definitive airway management when indicated.',
        'Continue reassessment throughout ventilation: airway patency, chest movement, oxygen saturation, respiratory effort, haemodynamics and capnography when indicated. Reassess after any change in position, adjunct, mask, operator or equipment.',
        'When spontaneous ventilation or an alternative airway/ventilation method is established, transition only under the authorized clinical plan. Document indication, device and mask, oxygen/filter configuration as relevant, team technique, response, monitoring, complications, escalation and practitioner roles.'
      ],
      safetyPrecautions: [
        'This is an adult simulation-first draft, not authorization to independently ventilate a patient. Follow current local resuscitation/airway algorithms, scope of practice and supervised competency requirements.',
        'Ventilation rate and compression coordination differ between cardiac arrest, a patient with a pulse and patients with advanced airways. Never apply a single rate or ratio to all patients.',
        'Use a two-person, two-handed mask-seal technique when feasible and trained; ineffective seal and airway obstruction are common causes of failed ventilation.',
        'Deliver only enough volume to achieve visible chest rise. Avoid rapid or excessive bag compression because of gastric inflation, regurgitation, aspiration and haemodynamic effects.',
        'Suspected cervical-spine injury requires the approved spinal-protection airway manoeuvre. Do not use an unapproved head-tilt/chin-lift.',
        'Facial trauma, oedema, anatomical obstruction or complete upper-airway obstruction may prevent effective mask ventilation; escalate early rather than persisting with ineffective attempts.',
        'Suction, airway adjuncts, filters and oxygen accessories must be compatible with the exact equipment and local policy. Do not improvise connections or use an adjunct without contraindication screening.',
        'Use transmission-based PPE and compatible filtration when indicated by current infection-control guidance. BVM can generate aerosols; follow local risk controls and team guidance.',
        'Monitor continuously for ineffective ventilation, gastric inflation, regurgitation, aspiration, barotrauma risk, hypoxia and deterioration. Stop and escalate when harm or failure is suspected.'
      ],
      evidenceSourceIds: ['resuscitation-council-uk-adult-als-2025', 'aha-adult-bls-healthcare-2025', 'msd-professional-bvm-video'],
      videoCandidateIds: ['west-london-nhs-bvm-demonstration-a016', 'msd-professional-bvm-video-a016'],
      reviewStatus: 'draft',
      publicationStatus: 'locked_pending_specialist_review'
    },

    outcomes:['Identify compatible adult bag, mask, reservoir, oxygen source and adjuncts.', 'Demonstrate the locally taught one-person and/or two-person manikin technique.', 'Assess mask seal, airway patency, visible ventilation and patient response in simulation.', 'Recognize ineffective ventilation, leak, obstruction, gastric inflation risk and equipment failure.'],
    claims:['Adult BVM ventilation requires team- and device-specific training with continuous reassessment.','Ventilation parameters and oxygen configuration must follow current resuscitation guidance and local equipment policy.'],
    conflict:{topic:'Adult BVM technique, team configuration and device setup',sourceIds:['aha-adult-als-guideline-2025','erc-adult-als-guideline-2025-airway'],resolution:'Reconcile current resuscitation council guidance, local algorithm and stocked equipment; do not publish a universal ventilation rate or oxygen flow.'},
    sections:['Equipment compatibility and checks','Airway positioning and mask seal','One-/two-person simulation','Reassessment and escalation'],
    videos:['west-london-nhs-bvm-2026-a016','uct-oer-bvm-a016','dvids-bvm-apneic-adult-a016'],reviewer:'Resuscitation instructor and airway clinician'
  }),
  makeDraft({
    id:'A-017',title:'Adult supraglottic airway insertion',
    workingDraft: {
      purpose:'To establish a temporary supraglottic airway in an appropriately selected adult when an authorized airway clinician determines that the device is indicated. An SGA may support oxygenation and ventilation during resuscitation, anaesthesia or a rescue-airway pathway; it does not provide the same protection from aspiration as a correctly placed cuffed tracheal tube.',
      indications:[
        'Adult airway support during a locally approved resuscitation, anaesthesia or emergency airway pathway when an SGA is appropriate for the patient and clinical goal.',
        'Rescue airway after ineffective or unsuccessful basic airway manoeuvres or other airway intervention, when the adopted difficult-airway algorithm specifies an SGA.',
        'Insertion only by a clinician with current, device-specific training, competency and authorization; nursing assistance or familiarity with one model does not confer independent insertion authority.'
      ],
      equipment:[
        'Exact adult SGA model selected for the clinical goal, with manufacturer IFU and current model-specific size chart.',
        'Compatible bag-valve-mask or breathing circuit, oxygen supply and connectors; verify compatibility before use.',
        'Appropriate PPE and infection-prevention equipment.',
        'Working suction with suitable oral suction catheters.',
        'Waveform capnography and compatible sampling adapter; pulse oximetry and ECG/haemodynamic monitoring as indicated.',
        'Water-soluble lubricant approved by the device manufacturer; do not use oil-based products.',
        'Manufacturer-compatible securing device or tape and an appropriate bite block only when the model requires it.',
        'For cuffed devices: syringe and cuff-pressure manometer where specified by the IFU; for devices with a gastric channel, compatible gastric drainage equipment when indicated.',
        'Rescue airway equipment, including BVM and the locally designated difficult-airway plan, immediately available.'
      ],
      steps:[
        'Activate the appropriate emergency or anaesthesia response, summon the credentialed airway clinician and clarify the team leader, operator, assistant and monitoring roles. Do not delay basic airway opening, oxygenation, CPR or defibrillation when indicated.',
        'Confirm the adult patient, indication, intended airway strategy and that SGA use is permitted by the current local algorithm, practitioner credential and facility policy. Identify aspiration risk, airway obstruction, mouth opening, anatomy, trauma, cervical-spine precautions and any device-specific contraindication or warning.',
        'Explain the intervention and obtain consent when the patient is conscious and circumstances permit. An SGA is generally not tolerated in an awake patient with intact airway reflexes unless an authorized anaesthesia plan provides appropriate conditions; follow the exact device IFU and clinical pathway.',
        'Prepare a primary plan and explicit failure/rescue plan before insertion. Confirm that BVM ventilation, suction, oxygen, waveform capnography and advanced airway support are available. Assign a team member to monitor oxygenation, ventilation and haemodynamics continuously.',
        'Perform hand hygiene and apply required PPE. Position the patient to optimize airway access and patency when clinically safe. Use the locally approved trauma/cervical-spine approach if injury is suspected; do not force neck movement.',
        'Select the exact device model and adult size using that manufacturer’s current IFU, patient factors and size chart. Do not transfer size numbers or weight ranges between brands or device families.',
        'Inspect packaging, expiry, device integrity, airway lumen, connectors and any cuff or gastric channel. For an inflatable-cuff model, check and prepare the cuff exactly as the IFU directs. For a non-inflatable model such as i-gel, do not attempt cuff inflation.',
        'Prepare and lubricate only the surfaces specified by the exact IFU using a thin layer of compatible water-soluble lubricant. Keep lubricant away from openings or channels where it could obstruct the device or be displaced into the airway.',
        'Suction visible secretions or vomit when indicated and within the team member’s competency. Do not perform blind finger sweeps. Maintain oxygenation/preoxygenation as directed by the airway clinician and applicable pathway.',
        'The credentialed operator inserts the SGA using the exact model-specific technique. For i-gel, the manufacturer describes directing the leading tip along the hard palate and advancing gently until definitive resistance; other SGA models have different insertion and cuff-management steps. Never combine techniques or force the device against resistance.',
        'If insertion meets unexpected resistance, stop and follow the device IFU and difficult-airway algorithm. Do not force, repeatedly advance or make blind adjustments. The airway clinician should decide whether repositioning, a different size/model, another ventilation method or escalation is safest.',
        'Connect the compatible ventilation device and begin ventilation according to the patient’s condition and the applicable adult resuscitation or anaesthesia protocol. Avoid excessive pressure or volume and monitor for leak, gastric inflation and regurgitation.',
        'Confirm effective ventilation using a sustained waveform capnography trace when available and required by the pathway, together with chest movement, bilateral air entry, oxygenation, ventilation parameters and clinical response. Chest rise or auscultation alone is not sufficient confirmation. If confirmation is absent or ventilation is ineffective, treat placement as unconfirmed and immediately ventilate by the safest alternative while escalating.',
        'Once effective ventilation and position are confirmed, secure the device with the exact approved holder or method. Avoid excessive traction or pressure. Manage a cuff only according to the device IFU and monitor cuff pressure when specified; never inflate a non-inflatable cuff.',
        'Reassess waveform capnography, chest movement, air entry, oxygenation, ventilation, haemodynamics, device depth/securement and leak continuously and after every patient movement, transfer, repositioning or change in circuit. Reconfirm immediately if deterioration or displacement is suspected.',
        'Use a gastric drainage channel only if the exact device includes one and the operator is trained and authorized to use it. Follow the IFU and local pathway; do not assume every SGA has a gastric channel or that it eliminates aspiration risk.',
        'If ventilation remains inadequate, capnography is absent, obstruction or major leak persists, regurgitation occurs, or the patient deteriorates, call for immediate advanced airway support and follow the difficult-airway rescue pathway. Do not persist with repeated insertion attempts at the expense of oxygenation.',
        'Document indication, device make/model and size, operator and assistant roles, number of attempts, confirmation method and waveform findings, ventilation response, securement, complications, escalation and handover. Record ongoing monitoring and any device-specific care plan.'
      ],
      safetyPrecautions:[
        'This is an advanced airway intervention. Learner content is for supervised simulation and governance review; it does not authorize independent insertion. Follow jurisdictional scope, credentialing and facility policy.',
        'SGA devices are not interchangeable. Use the exact current manufacturer IFU for preparation, size selection, insertion, cuff management, securement and permitted duration/use.',
        'Do not assume an SGA protects against aspiration. Assess regurgitation/aspiration risk and choose the airway strategy under the authorized clinician and local algorithm.',
        'Do not insert into an awake patient with intact airway reflexes outside an appropriately authorized anaesthesia plan. Apply device-specific contraindications and warnings rather than a generic checklist.',
        'Do not force insertion or repeatedly manipulate against resistance; stop and escalate according to the difficult-airway plan.',
        'A sustained waveform capnography trace is the preferred confirmation of effective airway placement when available and required. Chest rise, auscultation or oxygen saturation alone cannot reliably exclude malposition.',
        'Do not inflate a non-inflatable device. For cuffed devices, use only the IFU-specified inflation method and pressure limits; avoid overinflation and mucosal injury.',
        'Maintain continuous oxygenation, ventilation and haemodynamic monitoring. Reassess after movement, transfer, circuit change or any deterioration.',
        'Have suction, BVM and an explicit rescue airway plan immediately available. If SGA ventilation fails, prioritize oxygenation and timely escalation rather than repeated attempts.',
        'Use only compatible filters, connectors, circuits, lubricants and securing devices. Do not improvise combinations or obstruct the airway/gastric channels.'
      ],
      evidenceSourceIds:['intersurgical-igel-adult-ifu-2016','aha-adult-als-guideline-2025','das-difficult-intubation-adults-2025'],
      videoCandidateIds:['intersurgical-igel-training-a017','litfl-supraglottic-airway-demonstration-a017'],
      reviewStatus:'draft',
      publicationStatus:'locked_pending_specialist_review'
    },
    outcomes:['Identify the exact SGA model and authorized adult-use pathway.', 'Explain device-specific sizing, preparation and confirmation requirements.', 'Demonstrate supervised insertion and reassessment on an adult manikin.', 'Recognize malposition, leak, obstruction, regurgitation risk and inadequate ventilation.'],
    claims:['SGA insertion technique, size selection, cuff management and confirmation are model-specific and require the current manufacturer IFU.','SGA use is restricted to appropriately authorized and assessed practitioners; an SGA does not eliminate aspiration risk.'],
    conflict:{topic:'SGA model differences, aspiration risk, credentialing and confirmation',sourceIds:['intersurgical-igel-adult-ifu-2016','aha-adult-als-guideline-2025','das-difficult-intubation-adults-2025'],resolution:'Use the exact model IFU and locally adopted airway algorithm. Keep i-gel and cuffed LMA techniques separate; require specialist airway and nursing review before any learner release.'},
    sections:['Purpose and indications','Equipment','Step-by-step procedure','Safety precautions','Practical video'],
    videos:['intersurgical-igel-training-a017','litfl-supraglottic-airway-demonstration-a017'],reviewer:'Credentialed airway specialist and nursing clinical-governance reviewer'
  }),
  makeDraft({
    id:'A-018',title:'Assistance with adult endotracheal intubation',
    workingDraft:{
      purpose:'To support a credentialed airway clinician during planned or emergency adult endotracheal intubation by preparing equipment, coordinating the team, assisting within an assigned role, monitoring the patient and responding promptly to complications. This procedure describes the assisting clinician’s responsibilities only; it does not teach or authorize independent laryngoscopy, tube passage or intubation.',
      indications:[
        'A credentialed airway clinician has determined that adult endotracheal intubation is indicated under the local emergency, anaesthesia or critical-care pathway and has requested nursing or team assistance.',
        'Preparation for a planned procedure or emergency airway intervention where a trained assistant is assigned a defined role by the airway team leader.',
        'Use only within the assistant’s current competency, professional scope, facility policy and explicit role allocation. Intubation itself remains the responsibility of an appropriately credentialed operator.'
      ],
      equipment:[
        'Adult airway trolley and locally approved difficult-airway checklist, with primary and rescue airway equipment checked by the assigned team member.',
        'Oxygen source, compatible delivery devices and preoxygenation equipment as directed by the airway clinician.',
        'Working suction with appropriate suction catheters and backup suction where required by local policy.',
        'Bag-valve-mask with compatible adult masks, oxygen reservoir and airway adjuncts for rescue ventilation.',
        'Laryngoscope/video-laryngoscope selected by the operator, checked for function, compatible blades and charged/powered display as applicable.',
        'Endotracheal tubes in sizes selected by the operator, with compatible stylet or bougie only as directed, cuff syringe and tube-securing device.',
        'Waveform capnography with compatible adapter, plus pulse oximetry, ECG and blood-pressure monitoring.',
        'Ventilator or breathing circuit, filter, connectors and humidification equipment as prescribed and checked for compatibility.',
        'PPE appropriate to the procedure and infection-prevention risk, including eye/face protection where indicated.',
        'Emergency drugs and vascular access supplies only as prescribed and prepared under local medication safety policy; verify labels, concentrations, patient and orders with the authorized clinician.',
        'Documentation tools, time source and communication method for recording attempts, confirmation and handover.'
      ],
      steps:[
        'Confirm that the airway team leader has requested assistance and identify the operator, assistant, medication role, monitoring role and team leader. Use a brief, closed-loop briefing so each person knows their assigned task and who is responsible for each intervention.',
        'Confirm patient identity and indication when circumstances permit. Check allergies, relevant airway/aspiration risks, fasting status when applicable, current observations, oxygenation, haemodynamic status, relevant history and documented escalation preferences. In an immediate life-threatening emergency, do not delay lifesaving care for nonessential checks; communicate known risks promptly.',
        'Confirm that the procedure is within the facility pathway and that the operator is credentialed for the planned technique. Clarify the planned primary approach, backup plan, failed-airway triggers and who will call for additional help. Do not independently select or change the airway strategy.',
        'Apply hand hygiene and required PPE. Prepare the patient environment, bed positioning, lighting, suction, oxygen, monitoring and emergency access. Use the positioning and cervical-spine precautions directed by the operator and local trauma pathway.',
        'Attach and verify ECG, pulse oximetry and blood-pressure monitoring. Ensure alarms are audible and appropriate. Prepare waveform capnography and confirm that the sampling line/adapter is compatible and ready before tube placement.',
        'Prepare oxygenation and preoxygenation equipment as directed by the airway clinician. Assist with the prescribed method and monitor response; report falling oxygen saturation, poor tolerance, agitation, hypotension or other deterioration immediately.',
        'Check suction function and place the suction unit within immediate reach. Prepare the requested catheter and backup equipment. Suction only within training and the assigned role; do not perform unrequested invasive airway manoeuvres.',
        'Check the laryngoscope/video-laryngoscope, blade, screen, light source and battery according to the manufacturer instructions and local checklist. Report faults and obtain a working alternative before the attempt begins.',
        'Present the requested tube, stylet/bougie, cuff syringe and securing device. Check packaging integrity, expiry, size and compatibility. Do not pre-shape, modify, lubricate or insert equipment unless the operator requests it and the task is within your competency and policy.',
        'If assigned medication responsibilities, follow the local medication administration policy and explicit prescription/order. Independently verify patient, drug, dose, concentration, route, timing, allergies and documentation requirements; use closed-loop read-back. Never select or administer induction or neuromuscular-blocking medication from assumption or verbal ambiguity.',
        'During laryngoscopy and tube placement, perform only the role assigned by the operator, such as monitoring, passing equipment, managing suction or documenting events. Do not manipulate the laryngoscope, apply external laryngeal pressure, advance a tube or bougie, or perform any airway manoeuvre unless specifically directed, trained and authorized.',
        'Observe and announce changes in oxygen saturation, heart rate, blood pressure, rhythm, ventilation, patient movement or equipment function. Use concise closed-loop communication. If deterioration occurs, state it clearly and activate the agreed escalation response rather than continuing routine tasks silently.',
        'After the operator places the tube, connect the prepared waveform capnography and ventilation circuit as directed. The authorized operator must confirm tracheal placement using sustained waveform capnography in accordance with current airway guidance and local policy. Chest movement, auscultation, misting or oxygen saturation alone must not be used to exclude oesophageal placement.',
        'If sustained waveform capnography is absent or placement is uncertain, immediately announce that confirmation is not established and support the operator’s failed-airway response. Do not reassure the team based on chest rise or auscultation alone. Assist with rescue oxygenation/ventilation and escalation only within your assigned competency.',
        'Once placement is confirmed, assist with tube securement using the approved device and the operator’s direction. Record the documented tube depth/reference point and device type as stated by the operator. Do not independently advance, withdraw or reposition the tube.',
        'Assist with transition to the prescribed ventilator or breathing circuit. Check connections, filter, alarms and circuit security; observe for disconnection, leak, obstruction or deterioration. Report any change in waveform, ventilation, oxygenation or haemodynamics immediately.',
        'Support post-intubation care under the authorized plan: ongoing monitoring, prescribed sedation/analgesia, pressure-area and oral care planning, tube security checks, ventilator safety and handover. Medication and ventilator settings must be prescribed or directed by an authorized clinician and governed by local protocols.',
        'Document the assistant role, operator, indication, equipment checks, monitoring, preoxygenation support, medication tasks performed, number of attempts as reported by the operator, tube type/size and documented depth, waveform capnography confirmation, complications, escalation and handover. Do not record an unverified placement as confirmed.',
        'At completion, account for equipment and sharps, dispose of single-use items safely, clean reusable equipment according to infection-prevention policy and participate in a structured team debrief, including equipment or system issues requiring follow-up.'
      ],
      safetyPrecautions:[
        'This is an assisting-role procedure, not an independent intubation guide. It does not authorize nurses or other assistants to perform laryngoscopy, pass a tube or bougie, or independently manage an airway outside their scope and credentialing.',
        'A credentialed operator and an explicit primary and rescue airway plan must be in place. Escalate early if the operator, equipment, monitoring or rescue resources are unavailable.',
        'Waveform capnography with a sustained trace is required to confirm tracheal placement in accordance with current guidance and local policy. Chest rise, auscultation, tube misting or oxygen saturation alone cannot reliably rule out oesophageal placement.',
        'If waveform confirmation is absent or uncertain, treat placement as unconfirmed and immediately support the operator’s rescue pathway. Do not delay escalation or provide false reassurance.',
        'Maintain continuous oxygenation, ventilation and haemodynamic monitoring. Report deterioration immediately and ensure alarms are audible.',
        'Medication preparation and administration require a valid order, independent checks and local medication policy. Never infer a drug, dose, concentration or timing from a previous case.',
        'Use only equipment and accessories compatible with the exact device and manufacturer instructions. Check function, expiry, packaging and power before use.',
        'Use cervical-spine precautions and patient positioning directed by the authorized airway clinician and applicable trauma pathway.',
        'Do not independently change tube size, device choice, ventilator settings, tube depth, cuff management or airway strategy.',
        'Document only observed or operator-confirmed facts. Record attempts and complications accurately and maintain a clear handover.'
      ],
      evidenceSourceIds:['das-difficult-intubation-adults-2025','erc-adult-als-guideline-2025-airway'],
      videoCandidateIds:['qrs-nurse-assisting-endotracheal-intubation-a018'],
      reviewStatus:'draft',
      publicationStatus:'locked_pending_specialist_review'
    },
    outcomes:['Describe the airway team roles, briefing and closed-loop communication.', 'Prepare the locally approved equipment under the assigned role.', 'Demonstrate safe assistance, monitoring, documentation and escalation in team simulation.', 'Recognize suspected unrecognized oesophageal placement, deterioration and failed airway pathway triggers.'],
    claims:['Intubation assistance is a team role and does not confer independent laryngoscopy or intubation authority.','Waveform capnography is required for confirmation; auscultation or chest rise alone cannot exclude oesophageal placement.'],
    conflict:{topic:'Role boundaries, capnography confirmation, medication safety and difficult-airway escalation',sourceIds:['das-difficult-intubation-adults-2025','erc-adult-als-guideline-2025-airway'],resolution:'Require specialist airway and nursing review, local scope/credentialing alignment and facility-specific role/medication policy. Video remains an editorial candidate only; no generic demonstration may authorize independent intubation.'},
    sections:['Purpose and indications','Equipment','Step-by-step procedure','Safety precautions','Practical video'],
    videos:['qrs-nurse-assisting-endotracheal-intubation-a018'],reviewer:'Airway lead and critical-care nursing educator'
  }),
  makeDraft({
    id:'A-019',title:'Adult endotracheal tube care and monitoring',
    workingDraft:{
      purpose:'To maintain the safety and function of an established adult endotracheal tube (ETT), reduce avoidable airway-related complications and recognize deterioration early. Care includes verification of the documented tube reference point, securement and circuit checks, oral and skin care, monitoring and escalation. It does not authorize independent tube movement, repositioning, cuff manipulation or ventilator changes.',
      indications:[
        'Ongoing nursing care for an adult with an established oral or nasal ETT in an emergency, operating theatre, recovery, intensive-care or other appropriately equipped clinical setting.',
        'Routine and event-triggered checks after transfer, repositioning, procedures, circuit disconnection, change in ventilation or any concern about tube position or function.',
        'Only staff trained and authorized for the relevant airway-care tasks may perform them; apply the patient-specific airway plan, facility policy and exact device instructions.'
      ],
      equipment:[
        'Patient-specific airway/ventilation plan and most recent documented tube type, route, size and reference depth at the teeth or lips.',
        'Appropriate PPE and hand-hygiene supplies.',
        'ECG, pulse oximetry, blood-pressure monitoring and waveform capnography where available/required by the local airway pathway.',
        'Working suction and compatible oral/airway suction equipment; use a separate oral suction device when required by infection-control policy.',
        'Oral-care kit, soft toothbrush or approved oral swabs, water/solution and oral moisturizer according to local oral-care protocol.',
        'Approved ETT holder or fixation system, replacement securement supplies and skin-protection products compatible with the device.',
        'Cuff-pressure manometer only when cuff-pressure measurement is within the practitioner’s authorization and local protocol.',
        'Ventilator circuit, compatible filter, humidification system and connectors as prescribed; emergency manual ventilation equipment immediately accessible.',
        'Documentation chart or electronic record and escalation/airway emergency contact pathway.'
      ],
      steps:[
        'Review the patient-specific airway and ventilation plan, documented tube type/route/size and reference depth, securement method, cuff-management plan, target observations and escalation instructions. Clarify any discrepancy with the responsible airway clinician before routine manipulation or care.',
        'Perform hand hygiene and apply PPE. Explain care where the patient can understand, preserve privacy and use an appropriate number of trained staff for turns or procedures where accidental displacement is possible.',
        'Assess respiratory status and monitor trends: oxygen saturation, respiratory rate/effort where assessable, ventilator alarms and delivered parameters, haemodynamics, waveform capnography where used, patient comfort/synchrony and level of sedation as prescribed. Escalate deterioration promptly.',
        'Inspect the ETT and fixation at the documented reference point. Compare the visible depth marking with the most recent verified documentation and assess for migration, loose fixation, bite damage, kinking, obstruction, secretion accumulation or visible damage. Do not advance or withdraw the tube to correct a discrepancy.',
        'Check that the tube holder or tape is secure without excessive pressure and that the circuit is supported and not pulling on the tube. Check lips, cheeks, oral mucosa and skin beneath or adjacent to the fixation device for pressure injury, moisture damage, bleeding or swelling.',
        'Verify that circuit connections, filter and humidification components are secure, correctly assembled and compatible. Check for condensation, kinks, disconnection, leak and ventilator alarm activation. Do not silence or disable alarms without identifying and addressing the cause under local policy.',
        'Confirm the cuff-management plan and whether cuff pressure monitoring is assigned to your role. If authorized, measure using the approved manometer and technique at the interval specified by local policy and the device/airway plan; compare with the locally prescribed target and report out-of-range readings. Do not inflate/deflate based on guesswork or use a universal target without local direction.',
        'Provide oral care according to the facility’s current adult ventilated-patient protocol. Inspect oral tissues, clean teeth and mucosa with approved products, remove pooled secretions using the authorized method and apply oral moisturizer as appropriate. Avoid excessive fluid pooling and protect the airway from aspiration.',
        'Reposition the ETT at the lip or mouth only when a specific repositioning plan exists and the task is explicitly within your competency and facility policy. Use trained assistance and continuous observation; if no approved plan exists, request the airway clinician rather than moving the tube.',
        'Change or adjust the fixation device only under the local protocol, with adequate trained staff, continuous airway observation and a clear rescue plan. Maintain the tube at the documented depth throughout; stop and call for help if securement cannot be maintained.',
        'Assess for pressure injury and rotate pressure points or alter fixation only as permitted by the exact holder instructions and local policy. Document skin and mucosal findings and escalate persistent redness, ulceration, bleeding, swelling or device-related injury.',
        'Suction the ETT only when clinically indicated and by staff trained in the applicable open or closed suction method. Follow the separate adult artificial-airway suction procedure, exact catheter/system instructions and local protocol; do not suction on a fixed schedule without indication.',
        'Monitor for signs of tube obstruction or displacement, including increased airway pressures, reduced delivered/exhaled volume, abnormal capnography, desaturation, asymmetric chest movement, audible leak, inability to pass a suction catheter when clinically indicated or sudden respiratory distress. Treat as urgent and call the airway/critical-care team.',
        'If accidental extubation, partial displacement or loss of ventilation is suspected, activate the emergency response immediately. Call for airway-skilled help, provide oxygenation/ventilation support only within current competency and local emergency protocol, and do not blindly reinsert or advance the tube.',
        'After transfers, bed turns, imaging, procedures or circuit changes, recheck tube reference point, fixation, circuit connections, waveform/ventilation indicators and patient response. Reassess immediately after any event that could cause displacement.',
        'Document assessment findings, reference depth as observed, securement and skin condition, oral care, cuff checks performed within authorization, circuit observations, suction or other care provided, patient response, escalation and handover. Clearly identify any task deferred or discrepancy requiring review.'
      ],
      safetyPrecautions:[
        'An ETT is a critical airway device. Never independently advance, withdraw, rotate, replace or reinsert it unless specifically authorized under a defined local protocol and competency; routine nursing care does not imply such authority.',
        'Use the documented reference depth and patient-specific airway plan. A change in marking, capnography, ventilation or clinical condition requires immediate escalation, not an informal adjustment.',
        'Accidental extubation or suspected displacement is an airway emergency. Activate help immediately and support oxygenation/ventilation only within competency and local emergency policy.',
        'Waveform capnography should be used for ongoing confirmation/monitoring where required by the airway pathway; assess the full clinical picture and escalate a changed or absent trace.',
        'Cuff pressure targets, measurement frequency and who may manipulate the cuff are facility- and device-specific. Do not apply an assumed universal target or inflate/deflate without authorization.',
        'Use only the approved ETT holder, tape, skin barrier and oral-care products compatible with the device and local infection-prevention policy.',
        'Avoid circuit traction, unsupported tubing, excessive oral-care fluid and actions that may dislodge the tube. Use trained assistance during turns and secure the circuit before movement.',
        'ETT suction is indication-led and governed by a separate procedure; unnecessary suction can cause hypoxaemia, trauma and other complications.',
        'Never silence or ignore ventilator alarms. Identify the cause, assess the patient first and escalate promptly when ventilation or oxygenation is compromised.',
        'Document only verified findings and actions. Report skin injury, bleeding, pressure damage, cuff leak, obstruction, suspected infection or device malfunction.'
      ],
      evidenceSourceIds:['aarc-patient-ventilator-assessment-2024','aarc-artificial-airway-suction-guideline-2022'],
      videoCandidateIds:['icu-nurse-ett-care-demonstration-a019'],
      reviewStatus:'draft',
      publicationStatus:'locked_pending_specialist_review'
    },
    outcomes:['Identify ETT type, fixation, documented reference depth and patient-specific airway plan.', 'Assess tube security, oral tissues, circuit connections and patient response.', 'Demonstrate locally approved oral care and fixation checks on an adult task trainer.', 'Recognize displacement, obstruction, cuff leak, pressure injury and accidental extubation.'],
    claims:['ETT nursing care requires device- and facility-specific assessment, fixation and oral-care protocols.','Tube repositioning, cuff targets and ventilator adjustments are not universal nursing actions.'],
    conflict:{topic:'ETT fixation systems, cuff management and ventilator-linked care',sourceIds:['aarc-patient-ventilator-assessment-2024','aarc-artificial-airway-suction-guideline-2022'],resolution:'Keep cuff manipulation, tube movement, suction technique and ventilator changes under explicit local authorization. Specialist critical-care nursing and airway review required; video candidate needs full editorial review.'},
    sections:['Purpose and indications','Equipment','Step-by-step procedure','Safety precautions','Practical video'],
    videos:['icu-nurse-ett-care-demonstration-a019'],reviewer:'Critical-care specialist nurse and airway clinician'
  }),
  makeDraft({
    id:'A-020',title:'Adult endotracheal suctioning',
    workingDraft:{
      purpose:'To remove retained secretions from an adult endotracheal tube when clinically indicated, maintain airway patency and support effective ventilation. Suctioning is an invasive intervention that can cause hypoxaemia, mucosal trauma, dysrhythmia and haemodynamic disturbance; it must be performed only by trained, authorized clinicians using the exact open or closed system instructions and local policy.',
      indications:[
        'Visible secretions in the ETT or airway, audible coarse breath sounds consistent with retained secretions, or a sawtooth pattern on the ventilator flow waveform.',
        'Clinical evidence suggesting secretion-related airway obstruction or increased airway resistance, after prompt assessment of other causes such as tube kinking, biting, bronchospasm, circuit obstruction or displacement.',
        'Suction only when indicated by the patient’s condition; do not perform routine scheduled suctioning without a clinical indication.'
      ],
      equipment:[
        'Patient-specific airway/ventilation plan, current ETT size and type, and locally approved adult suctioning protocol.',
        'Appropriate PPE and hand-hygiene supplies; eye/face protection as indicated.',
        'Working suction regulator, collection canister, connecting tubing and compatible suction catheter/system.',
        'For closed suction: in-line closed suction catheter of compatible size and connector, with protective sleeve and flush/cleaning port only as supplied by the manufacturer.',
        'For open suction: sterile single-use suction catheter, sterile gloves and sterile field/aseptic supplies required by local policy.',
        'Oxygen delivery/ventilator preoxygenation function and monitoring equipment, including pulse oximetry, ECG and blood pressure as clinically indicated.',
        'Waveform capnography and ventilator monitoring where available/required to observe ventilation changes.',
        'Sterile water or approved flush solution only for the catheter/device cleaning port when specified by the manufacturer; do not routinely instil saline into the ETT.',
        'Bag-valve-mask and emergency airway support immediately available under the patient’s airway plan.'
      ],
      steps:[
        'Review the patient’s airway plan, ETT size, current ventilation and oxygenation, baseline observations, relevant haemodynamic or neurological risks and the local open/closed suction procedure. Confirm that suctioning is within your current competency and authorization.',
        'Assess whether suction is clinically indicated. Look for visible secretions, relevant breath sounds, ventilator waveform changes, increased airway resistance or ineffective secretion clearance. Assess the patient first and consider alternative causes of deterioration; do not suction solely because a routine time has arrived.',
        'Explain the procedure where possible, provide privacy, perform hand hygiene and apply the required PPE. Ensure the patient is appropriately positioned and that the ETT and ventilator circuit are supported to prevent accidental displacement.',
        'Check suction function, regulator, tubing, collection canister and catheter/system integrity. Set the vacuum to the lowest effective level within the adult limits in the current local protocol and device instructions. AARC 2022 guidance advises adult suction pressure below −200 mm Hg; this is an upper limit, not a target to routinely use.',
        'Check the catheter size against the ETT internal diameter and the current guideline. AARC 2022 recommends an adult catheter that occludes less than 50% of the ETT lumen. Do not guess based only on external catheter colour or use a size chart from a different device family.',
        'Record baseline oxygen saturation, heart rate, rhythm, blood pressure and ventilator observations as indicated. Identify instability or high-risk features and seek senior/respiratory/airway support before proceeding when the risk exceeds your competency or the patient-specific plan.',
        'Preoxygenate the adult patient using the ventilator or oxygen-delivery method specified by the local protocol and individualized to the patient. Do not disconnect the ventilator or manually hyperventilate routinely just to preoxygenate; follow the authorized pathway.',
        'Choose the open or closed method according to the patient, ventilation circuit, infection-control needs, available equipment and local policy. Both systems can be used safely and effectively in adults when correctly performed; do not assume one method is universally superior.',
        'For a closed system, keep the catheter within its protective sleeve, connect it to the compatible in-line assembly and confirm the ventilator circuit remains connected. Check the manufacturer instructions for catheter advancement markings, suction control, locking mechanism and flush-port use.',
        'For an open system, prepare and maintain the sterile field and sterile catheter technique required by local policy. Disconnect the ventilator only as specified by the local procedure and minimize disconnection time; ensure an appropriate oxygenation plan is maintained.',
        'Advance the catheter gently only to the prescribed shallow depth or the device’s specified limit, without applying suction during insertion. Do not force against resistance. Routine shallow suctioning is preferred; deep suctioning should be reserved for when shallow suction is ineffective and must follow local authorization and the exact system instructions.',
        'Apply suction only while withdrawing the catheter, using the control and rotation method specified by the manufacturer. Keep each suction application brief and no longer than 15 seconds. Use the lowest effective pressure; do not repeatedly pass the catheter without reassessing the patient.',
        'For a closed system, withdraw the catheter fully into its protective sleeve and use the supplied cleaning/flush port exactly as directed by the manufacturer. Do not inject flush solution into the patient’s airway. For open suction, discard the catheter after the procedure and restore the ventilator connection promptly according to local policy.',
        'Observe oxygen saturation, heart rate/rhythm, blood pressure, ventilator waveforms, airway pressures, patient response and secretion characteristics throughout. Stop suction immediately for significant desaturation, bradycardia/tachyarrhythmia, haemodynamic instability, marked distress or other adverse response; restore oxygenation/ventilation and escalate.',
        'Allow recovery and reoxygenation between passes. Reassess whether further suction is actually required. Do not continue repeated passes simply to obtain a clear sound or a predetermined number of passes.',
        'If secretions remain despite shallow suction, catheter passage is difficult, airway resistance remains high or ventilation does not improve, stop and escalate to the respiratory therapist/airway clinician. Check for tube obstruction, kinking, biting, displacement, bronchospasm or need for another intervention; do not force the catheter or improvise deep suction.',
        'After suctioning, restore the prescribed ventilator settings and circuit configuration, confirm connections and alarms, and reassess oxygenation, ventilation, breath sounds, haemodynamics and patient comfort. Confirm that the ETT remains at its documented reference depth and securement is intact.',
        'Dispose of open-system single-use items safely, clean/disinfect equipment according to policy, perform hand hygiene and document the indication, system used, catheter size, relevant pressure setting, number/duration of passes, secretion characteristics, patient response, adverse events and escalation.'
      ],
      safetyPrecautions:[
        'Suction only when clinically indicated. Unnecessary suctioning exposes the patient to hypoxaemia, dysrhythmia, haemodynamic changes and airway trauma.',
        'AARC 2022 adult guidance recommends catheter occlusion of less than 50% of the ETT lumen, adult suction pressure below −200 mm Hg, and each suction event no longer than 15 seconds. Use the lowest effective pressure and shorter duration where possible; reconcile with current local policy and device IFU.',
        'Preoxygenate adults before suctioning using the patient-specific authorized method. Do not assume every patient requires the same oxygen concentration or use routine manual hyperventilation.',
        'Use sterile technique for open suctioning according to current guideline and local infection-prevention policy. Maintain the closed system intact when using an in-line catheter.',
        'Routine shallow suctioning is preferred. Deep suctioning is not routine and should be considered only when shallow suction is ineffective, with attention to trauma and physiological effects.',
        'Avoid routine normal-saline instillation into the ETT. Use flush solution only in the device’s designated cleaning port and exactly as the manufacturer directs.',
        'Never force the catheter against resistance or continue during significant desaturation, dysrhythmia, haemodynamic instability or distress. Stop, restore oxygenation/ventilation and escalate.',
        'Do not disconnect the ventilator unnecessarily. For open suction, minimize disconnection and follow the local oxygenation and reconnection procedure.',
        'Use only a catheter and in-line assembly compatible with the exact ETT and ventilator circuit. Do not transfer numerical settings or connection methods between different products without checking the IFU.',
        'This procedure is for trained and authorized clinicians. It does not replace the separate tracheostomy suction procedure or authorize bronchoscopy, tube manipulation or independent ventilator changes.'
      ],
      evidenceSourceIds:['aarc-artificial-airway-suction-guideline-2022','aarc-patient-ventilator-assessment-2024'],
      videoCandidateIds:['nursing-laboratory-center-closed-ett-suction-a020'],
      reviewStatus:'draft',
      publicationStatus:'locked_pending_specialist_review'
    },
    outcomes:['Identify indications for suction and distinguish ETT from tracheostomy suction.', 'Identify the open or closed catheter system and compatible equipment.', 'Demonstrate supervised suction preparation, monitoring and reassessment in simulation.', 'Recognize hypoxaemia, dysrhythmia, trauma, bleeding and ineffective secretion clearance.'],
    claims:['Artificial-airway suctioning should be indication-led; both open and closed systems are acceptable for adults when correctly used.','Adult catheter size, vacuum pressure and suction duration must follow current evidence, local policy and exact device instructions.'],
    conflict:{topic:'Open/closed system, numerical device parameters, preoxygenation and deep suction authorization',sourceIds:['aarc-artificial-airway-suction-guideline-2022','aarc-patient-ventilator-assessment-2024'],resolution:'Review current AARC guidance against the exact local device IFU and facility policy. Confirm adult-only catheter/pressure/duration values and role authorization before learner release; keep tracheostomy suction separate.'},
    sections:['Purpose and indications','Equipment','Step-by-step procedure','Safety precautions','Practical video'],
    videos:['nursing-laboratory-center-closed-ett-suction-a020'],reviewer:'Critical-care specialist nurse or respiratory therapist'
  }),
  makeDraft({
    id:'A-021',title:'Adult tracheostomy care and assessment',
    workingDraft:{
      purpose:'To maintain the patency, security and cleanliness of an established adult tracheostomy; support ventilation, humidification, communication and comfort; and identify complications early. This routine-care procedure does not authorize tracheostomy insertion, tube change, decannulation, cuff adjustment outside an authorized plan or emergency tube manipulation.',
      indications:[
        'Routine nursing care and monitoring for an adult with an established tracheostomy in an acute-care setting.',
        'Stoma, surrounding skin, tube security, inner-cannula, humidification and secretion-management care according to the individualized tracheostomy plan.',
        'Reassessment after routine care, a change in secretions, a change in respiratory status or a concern about tube patency or position.'
      ],
      equipment:[
        'Current patient-specific tracheostomy plan, bedside emergency algorithm and visible tracheostomy identification/bedhead sign.',
        'Patient-matched emergency tracheostomy equipment and spare tube(s) specified by the local emergency plan; verify availability and expiry/condition.',
        'Hand-hygiene supplies and PPE appropriate to standard and transmission-based precautions.',
        'Clean preparation surface, approved stoma-cleaning solution, sterile or clean gauze/applicators as required by local policy, and a compatible dressing if indicated.',
        'Correct replacement inner cannula or manufacturer-approved cleaning equipment for the exact tube model; a clean spare inner cannula where applicable.',
        'Compatible tracheostomy tube holder/ties and the manufacturer-specified fitting instructions.',
        'Suction equipment and compatible catheter/system only when clinically indicated and separately authorized under the suction procedure.',
        'Prescribed humidification and oxygen-delivery equipment compatible with the tracheostomy.',
        'Cuff-pressure manometer only when cuff monitoring is prescribed and the clinician is trained and authorized.',
        'Monitoring equipment appropriate to the patient, including pulse oximetry when clinically indicated.'
      ],
      steps:[
        'Confirm the patient using required identifiers, explain the care and obtain cooperation. Review the current tracheostomy plan, indication and insertion date if available, tube type/size/model, cuff status, inner-cannula design, upper-airway patency information, prescribed oxygen/humidification, communication and swallowing plan, and individualized emergency instructions.',
        'Before starting, check that the bedside tracheostomy sign and emergency algorithm are present and legible. Confirm that the patient-matched emergency equipment and required spare tube(s) are immediately available. If essential emergency equipment or the plan is missing, escalate and obtain it before non-urgent care.',
        'Perform hand hygiene and apply PPE according to infection-prevention policy. Prepare equipment on a clean surface, maintain clean/aseptic technique appropriate to the task and avoid contaminating components that enter the airway.',
        'Assess the patient first: respiratory rate and effort, oxygen saturation and prescribed oxygen support, chest movement, breath sounds as indicated, level of consciousness, comfort, cough effectiveness and secretion amount/colour/consistency. Compare with baseline and the prescribed observation plan.',
        'Inspect the tube and neck: confirm the flange position and documented external reference, check the holder/ties for security and skin pressure, inspect the stoma and surrounding skin for redness, swelling, bleeding, discharge, odour, granulation, moisture or breakdown, and inspect the dressing for contamination or displacement.',
        'Check that prescribed humidification is connected, functioning and appropriate for the patient and device. Review secretion thickness and volume; escalate dry or tenacious secretions, recurrent plugging or a change in respiratory status for review of the humidification and airway-clearance plan.',
        'If the tube has an inner cannula, identify whether it is reusable or single-use and follow the exact manufacturer instructions. Remove, inspect, clean and dry a reusable cannula only by the approved method; replace a single-use cannula with the correct compatible sterile/clean replacement as specified. Never interchange cannulas between models or leave the airway without a patent inner cannula when the device design requires one.',
        'If inner-cannula removal or replacement is difficult, resistance is encountered, the patient deteriorates or ventilation is dependent on a circuit that would be disrupted, stop and obtain experienced airway support. Do not force, improvise, or disconnect a ventilator circuit outside the approved plan.',
        'Clean the stoma and surrounding skin using the approved solution and technique. Gently remove visible secretions without probing the stoma or applying pressure to the tube. Dry the skin thoroughly and apply only a compatible dressing if required; keep the site clean and dry and change a wet or soiled dressing.',
        'Assess the tube holder/ties. Replace them only when indicated and within the clinician’s competency, using the exact device instructions and local policy. Use an assistant to stabilize the tube throughout a holder change when required by the plan or policy. Do not release the existing securement until the replacement is safely positioned; do not tighten enough to cause pressure injury or compromise circulation.',
        'If cuff-pressure monitoring is prescribed, check it with a suitable calibrated manometer and use only the patient-specific target set by the responsible airway team and local policy. Document the measured value and escalate an out-of-range result or persistent leak. Do not estimate pressure by palpation, inflate to an assumed universal value or manipulate the cuff without authorization.',
        'Provide oral care and secretion management according to the patient’s plan. Do not offer oral fluids or food unless swallowing/oral intake has been cleared by the responsible team. Use communication aids and prescribed speaking-valve arrangements only when the cuff and upper-airway requirements have been assessed and authorized.',
        'Reconnect or verify prescribed oxygen, humidification and ventilator connections after care. Check the circuit for secure connections and ensure that the prescribed support has been restored without unauthorized changes to ventilator settings or oxygen targets.',
        'Reassess respiratory effort, oxygenation, comfort, tube security, patency and stoma condition. Compare with baseline and respond to any deterioration immediately. Confirm the patient can access the call system or communication aid where appropriate.',
        'Dispose of single-use items and clean reusable equipment according to the exact manufacturer instructions and facility infection-prevention policy. Return emergency equipment to its designated bedside location and replace any item used during care.',
        'Document the tube type/size and external reference as recorded, respiratory observations, stoma and skin findings, inner-cannula care and type, securement/dressing care, humidification/oxygen support, cuff measurement if authorized, patient tolerance, complications, escalation and any care deferred with its reason.'
      ],
      safetyPrecautions:[
        'This is an adult routine-care draft for an established tracheostomy. It excludes insertion, first or subsequent tube change, decannulation, tracheostomy suction technique, ventilator setup, speaking-valve initiation and emergency tube removal; each requires its own authorized procedure and competency.',
        'Tube designs, inner cannulas, cuffs, fenestrations, subglottic ports, ties and cleaning methods differ. Verify the exact model and current manufacturer instructions before every device-specific action; never generalize a method from another tube.',
        'A fresh or immature tract, recent tube change, difficult airway, altered neck anatomy, laryngectomy, upper-airway obstruction or known stenosis requires the specialist plan and escalation pathway. Do not assume the upper airway is patent or that oral/nasal ventilation is possible.',
        'Never leave a patient with a tracheostomy without the patient-specific emergency plan and required emergency equipment immediately available. Staff must know how to summon the airway/emergency team and access the local tracheostomy emergency algorithm.',
        'Do not force an inner cannula, suction catheter or other device against resistance. Inability to pass a catheter, unexpected resistance, reduced airflow or suspected mucus plug may indicate obstruction or displacement and requires urgent assessment and escalation.',
        'Do not remove, advance, withdraw, rotate or reinsert the tracheostomy tube as part of routine care. Do not change a tube holder in a way that leaves the tube unsupported; use the approved assistance method.',
        'Cuff pressure targets and monitoring frequency are patient- and policy-specific. Do not use a generic numeric target, inflate a cuff to treat aspiration, or manipulate a cuff without a prescription/plan, suitable equipment and authorization.',
        'Do not disconnect a ventilator circuit or interrupt prescribed oxygen unnecessarily. Any required disconnection or change must follow the patient-specific plan, exact device instructions and local authorization.',
        'Stop routine care and activate the local emergency response for respiratory distress, falling oxygen saturation, cyanosis, reduced/absent airflow, suspected displacement, significant bleeding, rapidly increasing work of breathing or altered consciousness. Do not delay escalation while completing routine care.',
        'All actions are limited to the clinician’s training, credentialing and local scope of practice. This draft is not a substitute for specialist review, local policy, device IFU or supervised competency assessment.'
      ],
      evidenceSourceIds:['aarc-adult-tracheostomy-guideline-2021','ntsp-adult-tracheostomy-resources'],
      videoCandidateIds:['ntsp-adult-inner-cannula-video-a021','leveluprn-tracheostomy-care-a021'],
      reviewStatus:'draft',
      publicationStatus:'locked_pending_specialist_review'
    },
    outcomes:['Identify tube type, inner cannula, cuff, fixation and individualized emergency plan.', 'Assess airway patency, secretions, stoma, skin and respiratory status.', 'Demonstrate routine care for the exact tube design on a task trainer.', 'Recognize obstruction, displacement, bleeding, infection and respiratory deterioration.'],
    claims:['Adult tracheostomy care must be matched to the exact tube design and specialist plan.','Routine care and emergency tube management are separate competencies.'],
    conflict:{topic:'Tube design, tract maturity, cuff and inner-cannula care',sourceIds:['aarc-adult-tracheostomy-guideline-2021','ntsp-adult-tracheostomy-resources'],resolution:'Use adult specialist resources and exact device IFU; do not transplant paediatric guidance or generalize actions across tube designs.'},
    sections:['Tube and emergency-plan identification','Routine assessment','Device-specific stoma and inner-cannula care','Complications and escalation'],
    videos:['ntsp-adult-inner-cannula-video-a021','leveluprn-tracheostomy-care-a021'],reviewer:'Tracheostomy specialist nurse'
  }),
  makeDraft({
    id:'A-022',title:'Adult tracheostomy suctioning',
    workingDraft:{
      purpose:'To remove retained secretions from an established adult tracheostomy when clinically indicated, maintain airway patency and support effective ventilation. Tracheostomy suction is invasive and carries risks including hypoxaemia, mucosal trauma, bleeding, dysrhythmia and haemodynamic disturbance. This procedure is distinct from endotracheal-tube suction and must match the exact tracheostomy tube, suction system, patient plan and local authorization.',
      indications:[
        'Visible or audible secretions in the tracheostomy that the patient cannot clear effectively with cough or other less invasive measures.',
        'Clinical signs consistent with retained secretions, such as coarse breath sounds, increased work of breathing or reduced air entry, interpreted with baseline and overall condition.',
        'A sawtooth pattern on the ventilator flow waveform or other ventilator evidence consistent with secretion retention when applicable.',
        'Suspected secretion-related tube obstruction requiring prompt assessment and escalation; suction only when the catheter can be passed safely and the emergency pathway is followed.'
      ],
      equipment:[
        'Current patient-specific tracheostomy plan, tube identification and bedside emergency algorithm; verify tube type, size, length, cuff status and inner-cannula configuration.',
        'Appropriate PPE and hand-hygiene supplies according to standard and transmission-based precautions.',
        'Functional suction source with regulator, collection canister, tubing and compatible connector; verify the system before connecting to the patient.',
        'Correct sterile suction catheter sized for the tracheostomy tube and inner-cannula configuration; confirm the catheter occupies less than 50% of the airway lumen where the adult AARC recommendation applies.',
        'Sterile gloves and sterile single-use catheter for open suction, or a compatible closed/in-line suction catheter system for the exact tube and ventilator circuit.',
        'Oxygen delivery and prescribed humidification equipment, with a means to provide the patient’s prescribed preoxygenation support.',
        'Pulse oximeter and other monitoring appropriate to the patient’s condition; ECG monitoring when clinically indicated by risk and local policy.',
        'Approved cleaning supplies for external catheter flushing only when specified by the closed-system manufacturer; do not routinely instil saline into the airway.',
        'Waste receptacle and cleaning/disinfection supplies for reusable equipment according to manufacturer instructions and local infection-prevention policy.'
      ],
      steps:[
        'Confirm patient identity, explain the intervention where possible and review the current tracheostomy plan, tube type/model/size, inner-cannula status, prescribed oxygen, baseline observations, suction limits and escalation instructions. Confirm suctioning is within your training, authorization and local scope.',
        'Assess the patient and confirm a clinical indication rather than suctioning on a fixed schedule. Check respiratory effort, oxygen saturation, colour, consciousness, cough effectiveness, secretion amount/character and breath sounds as appropriate. Consider positioning, coached cough and other less invasive measures when safe and effective.',
        'Identify the exact tube and airway lumen through which the catheter will pass. Check whether an inner cannula is present and whether it must remain in place during suction. Never assume a catheter suitable for an ETT or another tracheostomy model is compatible.',
        'Explain the expected sensations, provide privacy and position the patient to support breathing and access, usually with the head elevated when clinically appropriate and not contraindicated. Ensure emergency equipment and a means to summon help are immediately available.',
        'Perform hand hygiene and apply appropriate PPE. Prepare and test the suction unit, tubing, regulator, collection canister and catheter/system. Set suction pressure according to current adult guidance, local policy and device instructions, using the lowest effective pressure; the AARC adult upper limit is below −200 mm Hg and is not a target setting.',
        'Select the smallest effective catheter compatible with the tube. For adults, the AARC guideline recommends a catheter that occludes less than 50% of the tracheostomy tube lumen. Verify the exact tube internal diameter and catheter outer diameter rather than relying on colour coding or memory.',
        'Choose open or closed suction according to clinical needs, ventilation arrangement, infection-prevention policy and compatible equipment. Both systems may be used in adults when correctly applied; do not disconnect a ventilator circuit unnecessarily.',
        'For open suction, prepare a sterile field and use sterile technique with a sterile single-use catheter. For closed suction, check that the in-line catheter and adapter are the exact compatible type, the sleeve is intact and the system is assembled according to its manufacturer instructions.',
        'Preoxygenate the patient using the prescribed oxygen/ventilator method and local protocol before suctioning. Monitor oxygen saturation and clinical response. Do not independently change ventilator settings or oxygen targets unless specifically authorized.',
        'If clinically safe, remove an inner cannula only when the patient-specific plan and exact tube instructions require it before suction. Maintain airway patency and have the correct replacement immediately available. Do not remove an inner cannula if doing so would compromise ventilation or contradict device instructions.',
        'Advance the catheter gently without applying suction, using the measured/documented insertion depth or device-specific depth limit. Routine shallow suction is preferred. Do not force the catheter, probe beyond the planned depth or use resistance as a reason to push further.',
        'Apply suction only while withdrawing the catheter, using a gentle rotating movement if recommended for that system. Keep each suction event as brief as possible and never exceed 15 seconds. Avoid repeated passes; allow recovery and reassess between attempts.',
        'For a closed system, maintain the circuit connection and operate the valve and catheter exactly as the manufacturer directs. Flush the catheter within the closed sleeve only by the approved method and only when required; do not instil saline through the catheter into the trachea.',
        'Observe continuously for oxygen desaturation, distress, coughing, bleeding, dysrhythmia, haemodynamic change or reduced air entry. Stop immediately if the patient deteriorates, significant bleeding occurs, the catheter meets resistance or suction is ineffective. Restore prescribed oxygenation/ventilation and escalate.',
        'After the pass, reassess respiratory effort, oxygen saturation, breath sounds as indicated, secretion clearance, tube patency and patient comfort. Allow recovery to baseline before considering another pass. Repeated or ineffective suction requires senior/airway-team review rather than escalating force or depth.',
        'If the inner cannula was removed, replace it with the exact compatible component as directed by device instructions and patient plan; verify it is correctly seated and airway patency is restored. Reconfirm oxygen, humidification and ventilator connections without altering prescribed settings.',
        'Dispose of single-use equipment safely. Clean and store reusable components and the suction unit according to manufacturer instructions and infection-prevention policy. Document indication, tube/system used, catheter size, insertion depth if recorded, suction events, secretion characteristics, patient response, observations, complications and escalation.'
      ],
      safetyPrecautions:[
        'Suction only for a clinical indication, not routinely by the clock. Consider cough, humidification, positioning and other less invasive measures when appropriate.',
        'This is an adult tracheostomy procedure. Do not substitute ETT technique, ETT insertion-depth assumptions or ETT-only video for tracheostomy-specific training. Tube design, length, inner cannula and connector differ.',
        'Use a catheter that occludes less than 50% of the adult tracheostomy tube lumen where the AARC adult recommendation applies. Check actual dimensions and device instructions; an oversized catheter can cause severe airway obstruction and hypoxaemia.',
        'Use the lowest effective suction pressure and follow current local policy/device instructions. The AARC adult upper limit is below −200 mm Hg; this is a ceiling, not a routine target. Do not transfer adult limits to paediatric patients.',
        'Preoxygenate according to the prescribed plan and monitor the patient. Each suction event must not exceed 15 seconds; use shorter durations when possible and allow recovery between passes.',
        'Routine shallow suction is preferred. Deep suction is reserved for when shallow suction is ineffective and only when specifically permitted by local policy, the patient plan and clinician competency.',
        'Maintain sterile technique for open suction. Closed suction must be compatible with the exact tracheostomy and circuit and handled according to its IFU. Do not disconnect ventilator circuits unnecessarily.',
        'Do not routinely instil normal saline into the tracheostomy to loosen secretions. Do not force the catheter, suction against resistance or continue when oxygenation, rhythm or haemodynamics deteriorate.',
        'If a catheter cannot pass, suspect obstruction, inner-cannula blockage, tube displacement or an incorrect tube/catheter combination. Stop, call for urgent experienced airway support and follow the local adult tracheostomy emergency algorithm; do not force, remove or replace the tube unless specifically authorized under the emergency pathway.',
        'Significant bleeding, sudden respiratory distress, falling oxygen saturation, cyanosis, reduced/absent airflow, suspected displacement, inability to ventilate or altered consciousness requires immediate emergency escalation. Do not delay escalation for repeated suction attempts.',
        'Do not change cuff pressure, ventilator settings, oxygen targets, tube position or tracheostomy configuration as part of this procedure unless separately prescribed and explicitly authorized.',
        'This draft does not authorize independent practice. Specialist review, local policy reconciliation, exact device IFU review, supervised simulation and competency sign-off are required before learner release.'
      ],
      evidenceSourceIds:['aarc-artificial-airway-suction-guideline-2022','aarc-adult-tracheostomy-guideline-2021','ntsp-adult-tracheostomy-resources'],
      videoCandidateIds:['ntsp-adult-tracheostomy-suction-video-a022','leveluprn-tracheostomy-suction-a022'],
      reviewStatus:'draft',
      publicationStatus:'locked_pending_specialist_review'
    },
    outcomes:['Assess indication for suction and identify the exact tracheostomy system.', 'Demonstrate supervised suction setup and technique on an adult tracheostomy manikin.', 'Monitor response and reassess airway patency and respiratory status.', 'Recognize inability to pass catheter, obstruction, bleeding, desaturation and displacement.'],
    claims:['Tracheostomy suction is distinct from ETT suction and must follow adult specialist and device-specific guidance.','Inability to pass a catheter or acute deterioration requires the local emergency pathway.'],
    conflict:{topic:'Tracheostomy design, suction system and emergency response',sourceIds:['aarc-artificial-airway-suction-guideline-2022','aarc-adult-tracheostomy-guideline-2021'],resolution:'Match demonstration to the exact tube and system; ETT footage cannot substitute for tracheostomy suction competency.'},
    sections:['Indication and tube identification','System preparation','Supervised simulation','Reassessment and emergency escalation'],
    videos:['ntsp-adult-tracheostomy-suction-video-a022','leveluprn-tracheostomy-suction-a022'],reviewer:'Tracheostomy specialist nurse'
  }),
  makeDraft({
    id:'A-023',title:'Adult tracheostomy tube change in an authorized role',
    workingDraft:{
      purpose:'To support a planned adult tracheostomy tube change only when it is explicitly prescribed, covered by the patient-specific airway plan and performed by clinicians with current competency and authorization. Tube change is a high-risk airway intervention. The first change, an immature or uncertain tract, complex anatomy and any failed or emergency change require specialist-led management; this draft is not a generic bedside instruction or authority to change a tube.',
      indications:[
        'A planned tube change documented in the current adult tracheostomy care plan, with the reason, timing, tube model and responsible airway team identified.',
        'A tube change required for a device-specific clinical reason, after review and explicit direction by the responsible tracheostomy/airway team.',
        'A supervised competency demonstration in a simulation setting using the exact tube model and local emergency algorithm.'
      ],
      equipment:[
        'Current written patient-specific airway plan, tube-change order/authorization, documented tract maturity and first-change status, and local emergency algorithm.',
        'Credentialed airway/tracheostomy clinician responsible for the change and an appropriately experienced assistant; additional airway/anaesthetic support as required by risk.',
        'Exact replacement tube model and size specified in the plan, plus the prescribed alternative/spare tube and any model-specific obturator, inner cannula, flange or connector.',
        'Patient-matched emergency airway equipment, oxygen delivery, suction and compatible ventilation equipment immediately available and checked before starting.',
        'Monitoring appropriate to the patient and setting, including continuous oxygen saturation and other monitoring specified by the responsible team.',
        'PPE, hand-hygiene supplies and sterile/aseptic field materials according to local infection-prevention policy and the procedure plan.',
        'Manufacturer-approved lubricant and other insertion accessories only if specified for the exact tube model and local technique.',
        'Tube securement device/ties and compatible dressing or stoma-care supplies as specified by the plan.',
        'Communication equipment and means to summon the emergency airway team without leaving the patient unattended.'
      ],
      steps:[
        'Verify patient identity, the documented indication and explicit authorization for the change. Confirm that the planned operator is credentialed for this exact type of change and that an experienced assistant is present. If authorization, competence or required support is absent, do not proceed; escalate to the responsible airway team.',
        'Review the patient-specific plan with the team: exact tube make/model/size/length, cuff and inner-cannula configuration, tract maturity, date and details of previous changes, upper-airway patency, ventilation dependence, difficult-airway features, stoma concerns and the agreed rescue plan.',
        'Treat the first tube change, an immature or uncertain tract, a recent complicated insertion, altered anatomy, known difficult airway or previous failed change as specialist-led. Do not undertake these as a routine nursing change or extrapolate from a mature-tract protocol.',
        'Brief the team using closed-loop communication. Assign the operator, assistant, monitoring, oxygenation/ventilation, equipment and emergency-response roles. Agree explicit stop criteria and how help will be summoned.',
        'Explain the planned intervention to the patient where possible, obtain consent according to policy, provide appropriate analgesia/sedation only when prescribed and managed by authorized clinicians, and prepare for communication needs.',
        'Position the patient and prepare the stoma and surrounding area according to the patient-specific plan, exact device instructions and local policy. Maintain appropriate infection-prevention technique and avoid disturbing the existing tube before the team is ready.',
        'Check and lay out the exact replacement tube and all model-specific components. Confirm size, length, cuff configuration, inner cannula, connector and compatibility with prescribed oxygen/ventilation equipment. Check integrity, packaging, expiry and manufacturer instructions.',
        'Check and test suction, oxygen delivery, ventilation equipment, monitoring and all patient-matched emergency equipment. Confirm that the rescue tube(s), appropriate airway adjuncts and emergency algorithm are immediately accessible, not stored elsewhere.',
        'Perform a final team pause: reconfirm patient, indication, authorization, tract maturity, tube model, operator competency, assistant, monitoring, rescue equipment and escalation plan. Do not begin if any critical check is incomplete or the patient is unstable without a specialist-led emergency decision.',
        'In a supervised simulation, demonstrate the local approved model-specific tube-change sequence only under direct observation by the credentialed airway educator. At the bedside, the actual change must be performed by the authorized operator according to the current patient-specific plan, exact manufacturer instructions and local protocol; this draft intentionally does not prescribe a universal insertion manoeuvre.',
        'The assistant maintains the agreed role, observes the patient and reports any resistance, loss of airflow, desaturation, bleeding, distress or change in consciousness immediately. The operator must stop and activate the agreed rescue pathway rather than force the tube or continue through resistance.',
        'After the authorized change, the responsible airway clinician confirms tube position and patency using the approved clinical confirmation method for the setting and patient. Restore prescribed oxygenation/ventilation and monitoring; do not rely on appearance, chest movement or auscultation alone when the local protocol requires objective confirmation.',
        'Secure the tube using the exact device instructions and approved method. Check the flange/reference position, holder/ties, skin and stoma; confirm any cuff or inner-cannula components are configured exactly as prescribed. Do not independently alter cuff pressure or ventilator settings.',
        'Reassess respiratory effort, oxygen saturation, ventilation, comfort, tube security, stoma and any bleeding. Continue observation at the frequency specified by the responsible airway team and escalate any uncertainty or deterioration immediately.',
        'Document the indication and authorization, operator and assistant, old and new tube details, tract/first-change status, confirmation method and findings, securement, cuff/inner-cannula configuration, observations, complications, escalation and revised care plan. Update the bedside tracheostomy identification and emergency information.'
      ],
      safetyPrecautions:[
        'This is a high-risk adult airway intervention. It does not authorize an uncredentialed clinician to change a tracheostomy tube. Training content is not a substitute for supervised competency sign-off and explicit local authorization.',
        'First tube change and subsequent changes are not interchangeable. First change, immature/uncertain tract, difficult anatomy or failed previous change require specialist-led planning and performance.',
        'Never proceed without the current patient-specific plan, correct replacement tube and components, experienced assistance, functioning oxygen/suction/ventilation equipment and patient-matched emergency rescue equipment at the bedside.',
        'Do not use a generic tube size, insertion depth, timing interval or technique. Tube model, length, cuff, fenestration, obturator and inner-cannula design differ; verify exact manufacturer IFU and the responsible airway team’s plan.',
        'Do not force a tube against resistance, make repeated blind attempts, probe the tract or blindly reinsert a tube into a potentially false passage. Stop and activate the local emergency airway pathway.',
        'Loss of airway, inability to ventilate, falling oxygen saturation, cyanosis, significant bleeding, suspected false passage or altered consciousness is an emergency. Call the airway/emergency team immediately and follow the local adult tracheostomy emergency algorithm.',
        'Do not remove the existing tube until the authorized team, equipment and rescue plan are ready. The sequence and whether the old tube can be retained during preparation are determined by the specialist plan and clinical urgency.',
        'Do not assume oral/nasal ventilation is possible. Upper-airway patency, laryngectomy status, obstruction and altered anatomy must be known and incorporated into the rescue plan.',
        'Cuff management, tube confirmation, ventilator reconnection and post-change observation must follow the exact device instructions and patient-specific plan. Do not infer successful placement from visual appearance alone.',
        'Any video must be checked against the exact tube model, adult population, local policy and current guidance. A video is a learning aid only and does not confer competence or permission to perform a tube change.',
        'This draft remains locked until specialist clinical review, local policy and device IFU reconciliation, video editorial/rights review, simulation validation and competency governance are complete.'
      ],
      evidenceSourceIds:['ntsp-adult-tracheostomy-tube-change','nsw-adult-tracheostomy-clinical-guide-2021-review-2026'],
      videoCandidateIds:['ntsp-adult-tracheostomy-tube-change-a023','ntsp-tracheostomy-tube-change-a023'],
      reviewStatus:'draft',
      publicationStatus:'locked_pending_specialist_review'
    }
  }),
  makeDraft({
    id:'A-024',title:'Adult non-invasive ventilation setup and monitoring',
    outcomes:['Confirm the prescribed NIV mode, interface, targets and escalation plan.', 'Check the exact device, circuit, filter and interface compatibility.', 'Demonstrate supervised setup, fitting, leak/comfort assessment and alarm awareness.', 'Recognize intolerance, aspiration risk, deterioration and device failure.'],
    claims:['NIV setup and monitoring depend on prescription, patient selection, device model and interface.','Nurses must not independently prescribe or alter NIV settings unless explicitly authorized.'],
    conflict:{topic:'NIV prescription, interface, device settings and escalation',sourceIds:['bts-adult-oxygen-guideline','tsanz-acute-oxygen-adults-position-statement'],resolution:'The existing video candidate is device-specific; review the full video against current local respiratory policy and exact IFU. No universal settings or targets.'},
    sections:['Prescription and patient assessment','Device/circuit compatibility','Interface fitting and monitoring','Alarm, intolerance and escalation response'],
    videos:['west-yorkshire-niv-cpap-setup-a024'],reviewer:'Respiratory or critical-care specialist'
  }),
  makeDraft({
    id:'A-025',title:'Adult invasive mechanical ventilation monitoring and nursing care',
    outcomes:['Identify ventilator model, prescribed mode/settings, airway device and patient plan.', 'Perform a systematic patient-airway-circuit-ventilator assessment.', 'Respond to alarms with immediate patient assessment and authorized escalation.', 'Recognize disconnection, obstruction, accidental extubation and ventilator failure.'],
    claims:['Patient-ventilator assessment and alarm response require current specialist guidance and exact ventilator familiarity.','Ventilator prescription and independent setting changes are outside this learning object general nursing scope.'],
    conflict:{topic:'Ventilator model, prescribed settings, alarm limits and nursing authority',sourceIds:['aarc-patient-ventilator-assessment-2024','ucdavis-adult-critical-care-ventilation-skills-checklist-2025','baccn-safe-management-invasive-ventilation-quicklook'],resolution:'No sufficiently reviewed standalone practical nursing-care video is approved. Commission an exact-device simulation; all settings and limits remain prescriber/facility controlled.'},
    sections:['Device and prescription identification','Patient-airway-circuit-ventilator assessment','Alarm response and circuit safety','Documentation and escalation'],
    videos:['bmj-ventilator-care-bundle-video-a025','ana-ventilator-alarms-assessment-troubleshooting-a025'],
    reviewer:'Critical-care/ventilation specialist'
  }),
  makeDraft({
    id:'A-026',title:'Adult advanced life support',
    videos:['rcuk-casdemo-adult-als-a026'],
    outcomes:['Identify the selected current resuscitation-council algorithm and adult population boundary.', 'Demonstrate role-specific team actions in multidisciplinary manikin simulation.', 'Use closed-loop communication, role allocation and event documentation.', 'Participate in post-event handover, equipment readiness and debrief.'],
    claims:['Adult ALS actions must follow one explicitly selected current council algorithm and local team governance.','ALS competence requires current instructor-led simulation and role-specific assessment.'],
    conflict:{topic:'Different resuscitation-council algorithms and local role authorization',sourceIds:['aha-adult-als-guideline-2025','erc-adult-als-guideline-2025','rcuk-adult-als-guideline-2025'],resolution:'Do not synthesize AHA, ERC/RCUK or other algorithms. Select the current authority for the jurisdiction and keep medication, shock and airway details tied to that version.'},
    sections:['Algorithm and role selection','Team preparation and communication','Scenario-based adult simulation','Post-event care and debrief'],
    reviewer:'Resuscitation medical lead and instructor'
  }),
  makeDraft({
    id:'A-027',title:'Adult manual defibrillation',
    outcomes:['Distinguish manual defibrillation from AED, synchronized cardioversion and pacing.', 'Identify exact defibrillator model, accessories and pre-use checks.', 'Demonstrate authorized device operation and team-clearance communication in simulation.', 'Recognize equipment faults and return to the locally governed resuscitation workflow.'],
    claims:['Manual defibrillation controls and safety checks are device- and algorithm-specific.','Energy selection and rhythm-treatment decisions require current guideline and role authorization.'],
    conflict:{topic:'Defibrillator model, algorithm version and energy selection',sourceIds:['aha-adult-als-guideline-2025','erc-adult-als-guideline-2025'],resolution:'Use exact-model manufacturer training and the selected council algorithm; do not publish universal energy settings.'},
    sections:['Device and role authorization','Pre-use checks and accessories','Adult manikin demonstration','Team safety and documentation'],
    videos:['practical-anesthesia-zoll-r-series-defibrillation-a027'],reviewer:'Authorized resuscitation instructor'
  }),
  makeDraft({
    id:'A-028',title:'Adult synchronized cardioversion assistance and monitoring',
    outcomes:['Distinguish synchronized cardioversion from unsynchronized defibrillation and pacing.', 'Prepare monitoring and exact device under direction from the responsible clinician.', 'Verify synchronization mode only as authorized and device-specific.', 'Monitor response and recognize synchronization failure, deterioration and complications.'],
    claims:['Synchronized cardioversion requires exact-device mode verification and current clinical authorization.','Sedation, energy selection and treatment decisions must follow local medical and medication governance.'],
    conflict:{topic:'Synchronization controls, sedation and treatment authority',sourceIds:['aha-adult-als-guideline-2025','erc-adult-als-guideline-2025'],resolution:'Use the exact monitor/defibrillator IFU and selected council algorithm; do not extrapolate controls or settings between devices.'},
    sections:['Indication and team roles','Device synchronization verification','Monitoring and supervised simulation','Post-procedure observation and escalation'],
    videos:['stryker-lifepak15-synchronized-cardioversion-a028'],reviewer:'Cardiology/critical-care clinician and educator'
  }),
  makeDraft({
    id:'A-029',title:'Adult transcutaneous pacing assistance and monitoring',
    outcomes:['Distinguish transcutaneous pacing from defibrillation and cardioversion.', 'Identify the prescribed plan, exact device and monitoring requirements.', 'Demonstrate authorized model-specific setup in simulation.', 'Assess and communicate capture indicators, perfusion, discomfort and complications.'],
    claims:['Transcutaneous pacing setup and controls are monitor/defibrillator-specific.','Electrical capture indicators require clinical reassessment and do not alone establish adequate perfusion.'],
    conflict:{topic:'Device-specific pacing controls, prescribed parameters and analgesia/sedation',sourceIds:['aha-adult-als-guideline-2025','erc-adult-als-guideline-2025'],resolution:'No universal pacing values. Require current local protocol, exact model training and authorized clinician direction.'},
    sections:['Role and prescription','Exact device/pad identification','Supervised pacing simulation','Capture/perfusion reassessment and escalation'],
    videos:['stryker-lifepak15-pacing-a029'],reviewer:'Cardiology/critical-care clinician'
  }),
  makeDraft({
    id:'A-030',title:'Adult continuous ECG and cardiac rhythm monitoring',
    outcomes:['Identify monitor, lead set, electrode type and approved configuration.', 'Demonstrate skin preparation, electrode placement and signal-quality checks.', 'Recognize artifact and lead-off conditions and assess the patient when alarms occur.', 'Apply local alarm and escalation governance without unauthorized limit changes.'],
    claims:['Continuous ECG monitoring standards depend on indication, lead configuration and clinical context.','Monitor alarms require patient assessment and governed escalation; they are not a substitute for diagnostic ECG interpretation.'],
    conflict:{topic:'Monitoring indication, lead configuration and alarm governance',sourceIds:['aha-ecg-monitoring-hospital-2017','acc-aha-ecg-competence-statement'],resolution:'Use the exact monitor and local alarm policy; separate continuous monitoring from 12-lead acquisition and diagnostic interpretation.'},
    sections:['Indication and monitor selection','Electrode placement and signal quality','Alarm response and escalation','Documentation and limitations'],
    videos:['stryker-lifepak15-ecg-monitoring-a030'],reviewer:'Cardiac/critical-care educator'
  }),
  makeDraft({
    id:'A-031',title:'Adult invasive arterial pressure monitoring',
    outcomes:['Identify arterial catheter, transducer, tubing, flush system and monitor channel.', 'Assess insertion site, distal perfusion, connections and waveform plausibility.', 'Explain leveling and zeroing and perform only locally authorized actions.', 'Recognize bleeding, air-entry, thrombosis/ischaemia, infection and artifact.'],
    claims:['Invasive arterial pressure measurement reliability depends on correct system setup and patient/device assessment.','Arterial line manipulation, sampling and numeric alarm thresholds require local authorization and device policy.'],
    conflict:{topic:'Transducer system, reference level, zeroing and alarm limits',sourceIds:['arterial-pressure-monitoring-practice-survey-2025','anzsrs-arterial-blood-gas-position-statement-2024'],resolution:'The video candidate is device-specific; confirm the actual transducer/monitor, facility procedure and authorized line-management actions.'},
    sections:['System components and patient assessment','Transducer reference and waveform concepts','Authorized system checks','Complications and escalation'],
    videos:['stryker-lifepak15-invasive-pressure-a031'],reviewer:'Critical-care specialist'
  }),
  makeDraft({
    id:'A-032',title:'Adult central venous pressure monitoring',
    outcomes:['Identify catheter lumen, transducer, reference level and documented measurement conditions.', 'Explain the influence of position, respiratory phase and system integrity.', 'Demonstrate only locally authorized setup checks on the exact system.', 'Recognize artifact, disconnection, air-entry risk, infection and thrombosis.'],
    claims:['CVP measurement and interpretation are sensitive to measurement conditions and should not be used as a standalone fluid-responsiveness test.','Transducer setup and line manipulation require exact system instructions and local authorization.'],
    conflict:{topic:'Reference landmark, patient position, measurement conditions and interpretation',sourceIds:['cvp-measurement-interpretation-review-2025','association-anaesthetists-cvp-review-2025'],resolution:'No universal CVP target or treatment trigger. Require current specialist review and exact monitor/transducer setup.'},
    sections:['CVP system identification','Measurement conditions','Authorized setup and documentation','Interpretation limits and escalation'],
    videos:['critical-rn-skills-cvp-monitoring-a032'],reviewer:'Critical-care specialist'
  }),
  makeDraft({
    id:'A-033',title:'Adult indwelling urinary catheter insertion',
    outcomes:['Confirm indication, alternatives, consent, privacy, allergies and patient-specific risk.', 'Distinguish adult female and male pathways and exact catheter/device requirements.', 'Demonstrate aseptic insertion separately on appropriate task trainers.', 'Recognize resistance, pain, bleeding, suspected injury and infection risk.'],
    claims:['Adult catheter insertion requires indication review, aseptic practice and device-specific selection.','Female and male insertion pathways require separate demonstration and assessment; local scope and product IFU govern practice.'],
    conflict:{topic:'Indication, anatomy-specific technique, catheter selection and authorization',sourceIds:['eaun-indwelling-catheterisation-adults-2024','nice-qs61-urinary-catheter-quality-standard'],resolution:'Use adult urology/continence guidance and local policy; do not substitute paediatric RCH guidance or patient-facing videos for nurse competency.'},
    sections:['Indication, consent and risk assessment','Female pathway','Male pathway','Asepsis, stop criteria and documentation'],
    videos:['geekymedics-female-catheterisation-a033','registerednurserern-male-foley-a033','leveluprn-female-catheter-insertion-removal-a033-a034'],reviewer:'Urology/continence specialist educator'
  }),
  makeDraft({
    id:'A-034',title:'Adult indwelling urinary catheter removal',
    outcomes:['Confirm removal authorization, catheter type and any specialist plan.', 'Identify the exact balloon system and follow its IFU.', 'Demonstrate supervised removal and post-removal assessment.', 'Recognize resistance, pain, incomplete balloon deflation, bleeding and catheter damage.'],
    claims:['Catheter removal is a distinct competency with device-specific balloon management and stop criteria.','Post-removal voiding/retention assessment must follow the local adult pathway.'],
    conflict:{topic:'Balloon design, removal authorization and post-removal pathway',sourceIds:['eaun-indwelling-catheterisation-adults-2024','nice-qs61-urinary-catheter-quality-standard'],resolution:'Review insertion and removal video segments separately; do not assume a video that shows insertion adequately teaches removal.'},
    sections:['Authorization and device identification','Balloon deflation and supervised removal','Post-removal observation','Documentation and escalation'],
    videos:['leveluprn-female-catheter-insertion-removal-a033-a034','leveluprn-male-catheter-removal-a034'],reviewer:'Urology/continence specialist educator'
  }),
  makeDraft({
    id:'A-035',title:'Adult bladder irrigation under an authorized protocol',
    outcomes:['Distinguish continuous bladder irrigation from intermittent irrigation and manual washout.', 'Verify the specific urology order, catheter configuration, solution and equipment.', 'Demonstrate approved setup and monitoring on a task trainer after specialist review.', 'Recognize obstruction, pain, leakage, bladder distension and bleeding/clot concerns.'],
    claims:['Bladder irrigation type, solution, flow and monitoring depend on the urology order and exact catheter/system.','Manual washout and continuous irrigation are distinct interventions and must not be conflated.'],
    conflict:{topic:'No approved practical video; solution, flow, catheter and escalation pathway are order-specific',sourceIds:['eaun-indwelling-catheterisation-adults-2024','nice-qs61-urinary-catheter-quality-standard'],resolution:'Maintain video gap. Commission a urology-reviewed simulation with the exact three-way catheter and irrigation set; no volumes or rates may be invented.'},
    sections:['Indication and order verification','Three-way catheter/system identification','Specialist-reviewed simulation','Input/output, obstruction and escalation'],
    videos:['ctmf-continuous-bladder-irrigation-a035'],
    reviewer:'Urology specialist'
  }),
  makeDraft({
    id:'A-036',title:'Adult nasogastric tube insertion',
    outcomes:['Confirm indication, contraindications/precautions, consent and local pathway.', 'Identify NG tube type, intended use and manufacturer instructions.', 'Demonstrate supervised adult insertion simulation and stop criteria.', 'Keep the tube unavailable for use until approved position verification is documented.'],
    claims:['NG insertion is separate from position verification and from feeding/medication administration.','A newly inserted tube must not be used until position is confirmed by the approved local method.'],
    conflict:{topic:'Adult insertion technique and local verification policy',sourceIds:['nhs-wales-ng-insertion-policy-2024','nhs-england-ng-tube-position-safety-standards'],resolution:'Use current adult policy and exact tube IFU; paediatric guidance and animations cannot substitute for an adult hands-on demonstration.'},
    sections:['Indication and risk screening','Tube and equipment identification','Supervised insertion simulation','Stop criteria and no-use-until-verified gate'],
    videos:['nursing-school-explained-ng-insertion-a036'],reviewer:'Enteral/nutrition specialist'
  }),
  makeDraft({
    id:'A-037',title:'Adult nasogastric tube position verification',
    outcomes:['Identify the current local adult NG verification policy and permitted methods.', 'Demonstrate approved pH sampling/testing only where permitted by local policy.', 'Identify when radiography is required and who may interpret/authorize it.', 'Reject air insufflation with auscultation and do not use a tube when confirmation is absent or inconclusive.'],
    claims:['NG tube position verification is an independent safety gate before tube use.','Air insufflation with auscultation is not a safe confirmation method; local approved pH/radiographic pathways govern.'],
    conflict:{topic:'No approved practical video; verification rules differ by jurisdiction and policy',sourceIds:['nhs-england-ng-tube-position-safety-standards','nhs-wales-ng-insertion-policy-2024'],resolution:'Maintain video gap. Commission separate jurisdiction-labelled pH and radiography simulations with radiology/enteral review; fail closed when verification is inconclusive.'},
    sections:['Policy and authorized verifier','Approved pH pathway','Radiographic pathway and authorization','Unsafe methods and fail-closed decision'],
    videos:['leveluprn-ng-tube-pH-placement-check-a037','chss-ng-position-confirmation-safety-video-a037'],
    reviewer:'Enteral specialist and radiology governance lead'
  }),
  makeDraft({
    id:'A-038',title:'Adult enteral feeding through an established and verified tube',
    outcomes:['Confirm prescription, patient, formula, route, tube identity and verified position.', 'Distinguish pump, gravity and bolus delivery systems.', 'Demonstrate approved setup, handling, administration and monitoring for the exact system.', 'Recognize intolerance, aspiration concern, displacement, obstruction and device failure.'],
    claims:['Enteral feeding requires a verified tube, current prescription and device/formula-specific workflow.','Pump, gravity and bolus methods and flush plans are distinct and governed by local nutrition policy.'],
    conflict:{topic:'Formula, pump model, delivery method and flush plan',sourceIds:['bapen-enteral-feed-monitoring','rch-enteral-feeding-medication'],resolution:'Use adult nutrition guidance and local prescription; RCH is paediatric and only a comparison source. Do not generalize rates, formula or flush volumes.'},
    sections:['Prescription and tube verification gate','Pump method','Gravity/bolus method','Monitoring, complications and documentation'],
    videos:['leveluprn-enteral-tube-feeding-a038'],reviewer:'Nutrition/enteral specialist'
  }),
  makeDraft({
    id:'A-039',title:'Adult gastrostomy tube site and device care',
    outcomes:['Identify PEG, balloon-retained tube, button, RIG or jejunal extension and insertion/tract maturity details.', 'Assess stoma, skin, leakage, fixation and patient comfort.', 'Demonstrate only routine care approved for the exact device and tract stage.', 'Recognize displacement, blockage, bleeding, peritonism and infection.'],
    claims:['Gastrostomy care must distinguish device type and tract maturity; rotation, advancement and balloon checks are not universal.','Device manipulation and replacement require exact IFU and specialist authorization.'],
    conflict:{topic:'PEG/button/RIG/PEG-J design, tract maturity and model-specific actions',sourceIds:['asge-gastrostomy-tube-guideline-2025','eaun-indwelling-catheterisation-adults-2024'],resolution:'Review exact device and specialist instructions; translate non-English candidates and verify terminology before use. No generic tube-care video is sufficient.'},
    sections:['Device identification and tract maturity','Stoma/skin assessment','Device-specific routine care','Displacement and complication escalation'],
    videos:['zorgwijs-peg-button-care-a039'],reviewer:'Gastroenterology/enteral specialist'
  }),
  makeDraft({
    id:'A-040',title:'Adult negative-pressure wound therapy dressing and system management',
    outcomes:['Verify wound plan, exact NPWT model, dressing type and prescribed settings.', 'Identify pump, canister, tubing, dressing and alarm indicators.', 'Demonstrate checks or dressing application only for the exact product and authorized competency.', 'Recognize bleeding, seal failure, blockage, infection concerns and device malfunction.'],
    claims:['NPWT dressing and system management are manufacturer-, dressing- and wound-specific.','A demonstration for one NPWT system cannot be generalized to another manufacturer or dressing family.'],
    conflict:{topic:'System-specific dressing technique, prescribed settings and wound suitability',sourceIds:['npwt-expert-panel-recommendations-2025','wounds-canada-npwt-bpr-2025'],resolution:'Separate RENASYS, PICO and other systems; require wound specialist and exact IFU review. Settings and dressing intervals remain prescription/device-specific.'},
    sections:['Wound plan and device identification','System components and checks','Exact-system dressing demonstration','Alarms, complications and escalation'],
    videos:['smith-nephew-renasys-edge-npwt-a040','dbth-renasys-gauze-application-a040'],reviewer:'Wound-care specialist'
  })
];


const attachWorkingDraft = (id, content) => {
  const target = advancedDraftProcedures.find(item => item.id === id);
  if (!target) throw new Error(`Cannot attach working draft to ${id}`);
  target.workingDraft = {
    ...content,
    reviewStatus: 'draft',
    publicationStatus: 'locked_pending_specialist_review'
  };
};

attachWorkingDraft('A-024', {
  purpose:'To support safe setup, supervised initiation and ongoing nursing monitoring of prescribed adult non-invasive ventilation (NIV), while recognizing intolerance, treatment failure and the need for timely escalation. This draft does not authorize independent diagnosis, prescription or alteration of ventilator settings.',
  indications:['A responsible clinician has prescribed NIV for a defined adult indication and documented the intended mode, interface, goals, review interval and escalation ceiling.','The patient has been assessed as suitable for a non-invasive approach, with airway protection, secretion burden, cooperation, haemodynamic status and aspiration risk considered by the responsible team.','A supervised simulation or competency session is being conducted using the exact device, circuit and interface used by the facility.'],
  equipment:['Current prescription and patient-specific NIV plan, including mode, settings, oxygen plan, targets, review time and escalation/ceiling-of-care instructions.','Exact NIV device, compatible circuit, filters, exhalation port/valve and humidification components specified by the manufacturer.','Patient-matched mask or interface in appropriate type and size, headgear, skin-protection products approved for the interface and spare compatible interface.','Prescribed oxygen source and compatible connection; pulse oximetry and additional monitoring indicated by acuity and local policy.','Suction and airway clearance equipment when clinically indicated; emergency call system and equipment for escalation to higher-level respiratory support.','PPE, hand hygiene materials, cleaning supplies and device instructions for use.'],
  steps:['Verify identity, prescription, intended NIV indication, mode, interface, oxygen plan, target range, review interval and documented escalation plan with the responsible clinician. Clarify discrepancies before setup.','Check suitability and immediate risks using the documented clinical plan: consciousness and ability to protect the airway, vomiting/aspiration risk, secretion clearance, facial injury or interface contraindication, haemodynamic instability and ability to cooperate. Escalate concerns before application.','Identify the exact device and confirm the circuit, exhalation port/valve, filter, humidifier and interface are compatible. Inspect integrity, power, oxygen connection and alarms according to the manufacturer instructions.','Explain the therapy, agree a communication signal and call bell access, position the patient as prescribed and prepare the skin. Select only an interface approved for the device and patient plan.','Assemble and configure the system strictly to the prescription, local protocol and exact device IFU. A qualified prescriber/authorized clinician must resolve settings; do not independently select or change mode, pressures, backup rate or alarm limits.','Apply the interface with the patient involved. Adjust headgear to obtain a clinically acceptable seal without excessive tension; check pressure points, eyes, bridge of nose, skin integrity, comfort, claustrophobia and ability to remove/communicate if required.','Initiate therapy only under the authorized plan. Observe the patient and device together: work of breathing, respiratory pattern, consciousness, oxygenation, synchrony, leak indicators, delivered support display and tolerance. Device numbers do not replace patient assessment.','Reassess at the prescribed early review interval and after every intervention or clinical change. Document interface, settings as displayed/prescribed, oxygen, observations, tolerance, skin, leak/alarm issues and response.','Respond to alarms by assessing the patient first, checking for displacement, disconnection, obstruction, leak, power/gas supply and circuit assembly. Correct only faults within training and authorization; seek respiratory/critical-care support promptly.','Escalate immediately for worsening work of breathing, deteriorating consciousness, inability to protect airway, vomiting/aspiration, refractory hypoxaemia, haemodynamic compromise, exhaustion, poor tolerance or failure to improve within the prescribed review window. Do not delay definitive airway management when indicated.','At discontinuation or interface breaks, follow the prescribed plan, maintain the ordered oxygen/monitoring and reassess. Clean, store and hand over the device per infection-prevention and manufacturer instructions.'],
  safetyPrecautions:['No universal NIV settings, oxygen targets, duration or review interval are provided; prescription, patient-specific goals, current guideline and local protocol govern.','NIV is not a substitute for timely airway protection or invasive ventilation when clinically indicated. Escalation must not be delayed by repeated mask adjustment or prolonged trials in a deteriorating patient.','Potential contraindications and relative contraindications require clinician review; impaired airway protection, active vomiting, inability to clear secretions, severe instability and facial/interface problems may make NIV unsafe.','Do not independently initiate NIV or alter prescribed mode, pressures, backup rate, oxygen or alarm limits unless explicitly authorized and competent under local governance.','Avoid excessive headgear tension. Inspect skin and pressure areas frequently according to risk and interface instructions; respond to pain, blanching, breakdown, eye irritation or significant leak.','Never block or remove an intentional exhalation port, substitute incompatible circuits or use a mask/circuit combination without checking the exact IFU.','Treat sudden deterioration or disconnection as an emergency. Stay with the patient, summon help and use the local escalation/rescue pathway.','This draft remains locked pending respiratory specialist review, local policy/device IFU reconciliation, video review and rights clearance, simulation validation and competency approval.'],
  evidenceSourceIds:['bts-adult-oxygen-guideline','tsanz-acute-oxygen-adults-position-statement'],
  videoCandidateIds:['west-yorkshire-niv-cpap-setup-a024']
});

attachWorkingDraft('A-025', {
  purpose:'To provide a structured nursing approach to monitoring an adult receiving invasive mechanical ventilation, maintaining airway and circuit safety, recognizing deterioration and escalating alarms. This is not a ventilator prescription or independent ventilator-adjustment guide.',
  indications:['An adult is receiving invasive mechanical ventilation through an endotracheal or tracheostomy tube under a documented respiratory/critical-care plan.','A nurse is assigned to monitor the patient, airway, ventilator and circuit within demonstrated competency and local authorization.','Supervised simulation is being used to practise systematic assessment and alarm response on the exact ventilator model.'],
  equipment:['Patient-specific ventilation prescription, airway plan, target ranges, alarm limits, sedation/analgesia plan and escalation instructions.','Exact ventilator model with current IFU, compatible breathing circuit, humidification system, filters and approved accessories.','Continuous monitoring appropriate to acuity, including oxygen saturation, ECG and invasive/non-invasive haemodynamic monitoring as prescribed.','Airway securement and documentation supplies; suction, manual ventilation equipment with oxygen and patient-matched emergency airway equipment immediately available.','PPE, oral-care supplies and infection-prevention materials per local policy.'],
  steps:['Receive a structured handover covering diagnosis, airway type/size and documented depth, cuff plan, prescribed mode/settings, recent changes, targets, blood-gas plan, sedation, secretion burden and escalation ceiling.','Verify the ventilator identity, power/gas supply, prescribed mode and displayed settings against the current order and handover. Check alarm limits and humidification only within local authorization; resolve mismatches before assuming care.','Assess the patient first: consciousness/sedation, chest movement, respiratory effort, synchrony, colour, oxygenation, haemodynamics and signs of distress. Do not allow the monitor display to replace bedside assessment.','Assess airway security and patency: tube position marking against documented reference, fixation, cuff-management plan, oral/tracheal secretions and evidence of obstruction, displacement or trauma. Do not advance, withdraw or manipulate the tube outside authorization.','Trace the breathing circuit from patient to ventilator. Check connections, kinks, water accumulation, filter/humidifier orientation, visible damage and potential disconnection without breaking the circuit unnecessarily.','Review ventilator displays and trends in context: mode, prescribed parameters, measured volumes/pressures, respiratory rate, minute ventilation, leak and waveform trends. Interpret using the patient plan and escalate unexpected change; do not independently change settings.','For any alarm, go to the patient immediately and assess airway, breathing, circulation and oxygenation. Call for help early if unstable; use the local emergency ventilation pathway and manual ventilation only if trained, authorized and indicated.','If the patient is stable, check likely causes systematically: patient effort/secretions/bronchospasm, tube position/patency, circuit obstruction or disconnection, water, filter, gas supply, power and ventilator fault. Correct only simple faults within competency and policy.','Provide prescribed oral care, repositioning, secretion management, pressure-area care, communication support and prevention bundles using the current care plan. Coordinate interventions to avoid accidental extubation or circuit disconnection.','Reassess after every intervention and document patient response, airway/circuit findings, displayed values relevant to the plan, alarms, actions, escalation and handover. Report any unplanned setting change or device fault immediately.'],
  safetyPrecautions:['Do not prescribe ventilation, independently change ventilator mode/settings, set alarm limits, adjust PEEP/FiO2 or alter treatment targets unless explicitly authorized under a defined competency and local protocol.','An alarm is a clinical warning. Assess the patient immediately; never silence, disable or widen alarm limits to suppress repeated alarms without identifying and addressing the cause.','Accidental extubation, inability to ventilate, severe desaturation, sudden haemodynamic compromise or suspected tension pneumothorax is an emergency requiring immediate team activation and local algorithm.','Keep compatible manual ventilation equipment, oxygen, suction and patient-matched airway rescue equipment available and checked according to unit policy.','Avoid unnecessary circuit disconnections. Use the approved closed suction/humidification system where prescribed and follow infection-prevention guidance.','Do not use a displayed ventilator number alone to conclude adequate ventilation or oxygenation; correlate with patient examination, trends and ordered investigations.','Cuff pressure, tube depth, alarm limits, blood-gas timing and ventilator targets are patient-, device- and policy-specific; do not apply generic values.','This draft remains locked pending critical-care specialist review, exact ventilator IFU/local policy reconciliation, simulation and competency validation, and video editorial/rights review.'],
  evidenceSourceIds:['aarc-patient-ventilator-assessment-2024','ucdavis-adult-critical-care-ventilation-skills-checklist-2025','baccn-safe-management-invasive-ventilation-quicklook'],
  videoCandidateIds:['bmj-ventilator-care-bundle-video-a025','ana-ventilator-alarms-assessment-troubleshooting-a025']
});

attachWorkingDraft('A-026', {
  purpose:'To support role-specific participation in adult advanced life support (ALS) through a single selected, current resuscitation-council algorithm, structured team communication, simulation and post-event care. This draft does not combine different councils’ algorithms or independently authorize ALS interventions.',
  indications:['An adult has cardiac arrest or a peri-arrest emergency requiring the locally adopted adult ALS response.','A clinician is assigned a defined ALS team role for which they have current training and local authorization.','A multidisciplinary simulation is conducted using the exact local algorithm, equipment and role allocation.'],
  equipment:['Current locally adopted adult ALS algorithm and facility cardiac-arrest policy, with version/date visible.','Resuscitation trolley, defibrillator/monitor and accessories checked under local equipment policy.','Airway and ventilation equipment, oxygen, suction and emergency drugs/equipment managed under the local resuscitation system.','Appropriate monitoring, vascular access equipment, timer/clock and event-recording documentation.','PPE, communication tools and post-resuscitation/handover resources.'],
  steps:['Activate the local emergency response, identify the adult ALS team lead and confirm team roles using closed-loop communication.','Confirm the selected resuscitation council and current adult algorithm. Do not mix drug sequences, shock pathways or timing from different guideline authorities.','Ensure high-quality basic life support and immediate rhythm assessment are undertaken by trained team members without avoidable interruption, following the selected algorithm.','Prepare the defibrillator, airway/ventilation, monitoring, access and medication resources according to assigned roles and local protocol. Perform only actions within current competence and authorization.','Communicate rhythm findings, interventions, response and elapsed time clearly. The team lead coordinates decisions; team members repeat back critical instructions and report completion or barriers.','Deliver rhythm-specific interventions only as directed by the team lead and selected algorithm. Shock decisions, medication choice/dose, airway strategy and reversible-cause treatment remain algorithm- and authorization-dependent.','Reassess rhythm and patient response at the algorithm-defined points, minimizing interruption to essential resuscitation actions. Document events contemporaneously where the assigned role permits.','If return of spontaneous circulation occurs, transition to the local post-resuscitation pathway, protect airway/oxygenation and haemodynamics under medical direction, and arrange definitive critical-care review.','If resuscitation is terminated, follow authorized decision-making, family communication, documentation, equipment reset and team debrief policies.','After the event, complete structured handover, record key times/actions/medications/shocks as applicable, report equipment issues and participate in a supportive debrief.'],
  safetyPrecautions:['Use one current council algorithm selected by the jurisdiction/facility. AHA, ERC/RCUK and other pathways must not be merged into a hybrid sequence.','Only trained and authorized personnel perform defibrillation, airway interventions, vascular access and medication administration. Role assignment does not replace competency.','Use the exact defibrillator IFU and local electrical-safety procedure. Ensure the team is clear before shock delivery and avoid contact with patient, bed and connected equipment as specified by protocol.','Medication, energy, airway and timing parameters are deliberately not generalized in this draft; the current adopted algorithm and prescriber/team lead govern.','Use closed-loop communication, clear role allocation and explicit confirmation of critical actions. Escalate equipment failure immediately.','Protect staff with appropriate PPE and follow local post-exposure and sharps procedures.','This draft remains locked pending resuscitation medical-lead and instructor review, algorithm version verification, local scope approval, simulation validation and video rights review.'],
  evidenceSourceIds:['aha-adult-als-guideline-2025','erc-adult-als-guideline-2025','rcuk-adult-als-guideline-2025'],
  videoCandidateIds:['rcuk-casdemo-adult-als-a026']
});

attachWorkingDraft('A-027', {
  purpose:'To support safe, role-authorized preparation and operation of an adult manual defibrillator during a resuscitation, including device checks, team communication and post-use readiness. Rhythm interpretation, treatment selection and energy settings remain governed by the selected algorithm and authorized clinician.',
  indications:['An adult resuscitation requires manual defibrillation under the locally adopted adult ALS algorithm.','The clinician has a defined, current authorization to prepare or operate the specific defibrillator model.','A supervised manikin simulation is used to demonstrate model-specific controls and electrical safety.'],
  equipment:['Current locally adopted adult ALS algorithm and exact defibrillator manufacturer IFU/training guide.','Defibrillator/monitor with approved battery/power supply, pads or paddles and compatible cables.','Adult defibrillation electrodes of the model-approved type, skin-preparation items if required and spare electrodes.','ECG monitoring leads, printer/recording function and event documentation tools as available.','PPE, oxygen/airway equipment and resuscitation trolley per local policy.'],
  steps:['Confirm the patient and resuscitation context with the team lead and identify the selected adult algorithm and operator role.','Check the defibrillator make/model, service status, battery/power, cables, electrode compatibility and self-test/readiness indicators according to the exact IFU. Remove faulty equipment from service and obtain a replacement.','Prepare the patient and apply electrodes in the model- and protocol-approved positions, ensuring appropriate contact and avoiding placement over medication patches or implanted device sites as directed by policy.','Connect monitoring and obtain a clear rhythm display. Rhythm interpretation and decision to defibrillate must be made by the authorized clinician under the selected algorithm.','Select manual mode and controls only as directed and authorized. Verify the intended mode and selected parameters aloud with the team; do not rely on familiarity with a different manufacturer’s layout.','Before shock delivery, announce the action, ensure oxygen/airway equipment and personnel are clear according to local safety policy, visually confirm nobody is in contact with the patient or bed and obtain explicit team clearance.','Deliver the shock only when directed by the team lead and the algorithm, using the exact model-specific control sequence. Resume the algorithm immediately as directed and avoid unnecessary pauses.','Report device prompts, failed delivery, pad disconnection or unexpected device behaviour immediately. Use the local alternative-device pathway if the defibrillator fails.','After the event, preserve event data if required, remove/replace used accessories, clean the device, check readiness and report faults according to equipment governance.'],
  safetyPrecautions:['Manual defibrillation is restricted to trained, currently competent and locally authorized clinicians. This draft does not grant permission to select rhythm treatment or energy.','Do not transfer energy values, pad settings or control sequences from one defibrillator model to another. Exact IFU and current algorithm govern.','Never deliver a shock without explicit team-clearance confirmation and visual check that all persons are clear.','Follow local precautions for oxygen flow, flammable materials, wet environments, implanted devices and electrode placement.','Do not use damaged, expired, incompatible or poorly adherent electrodes or a defibrillator with unresolved self-test/service faults.','Do not delay urgent resuscitation actions while troubleshooting a failed device; summon help and use the locally approved backup pathway.','This draft remains locked pending resuscitation instructor/medical review, exact-model IFU review, electrical-safety validation, simulation and competency approval.'],
  evidenceSourceIds:['aha-adult-als-guideline-2025','erc-adult-als-guideline-2025'],
  videoCandidateIds:['practical-anesthesia-zoll-r-series-defibrillation-a027']
});

attachWorkingDraft('A-028', {
  purpose:'To support the authorized team member in preparing for and monitoring an adult synchronized cardioversion under direct clinical direction, emphasizing synchronization verification, sedation governance, monitoring and escalation. It does not authorize independent rhythm diagnosis, shock selection or sedation.',
  indications:['A responsible clinician has determined that synchronized cardioversion is indicated and documented the treatment plan.','The nurse is assigned to prepare monitoring/equipment, support the procedure and observe the patient within current competency.','A supervised simulation uses the exact monitor/defibrillator model and local cardioversion protocol.'],
  equipment:['Documented clinical order/plan, current adult ALS/cardioversion policy and exact device IFU.','Monitor/defibrillator with synchronized cardioversion capability and compatible ECG leads/electrodes.','Model-approved adult therapy electrodes, spare pads and skin-preparation materials.','Continuous ECG, oxygen saturation and haemodynamic monitoring appropriate to acuity; airway/oxygen/suction and resuscitation equipment.','Prescribed sedation/analgesia and reversal/rescue resources only when ordered and managed by authorized clinicians; IV access and documentation tools.'],
  steps:['Verify patient identity, indication, responsible clinician, consent/emergency authority, treatment plan and team roles. Confirm whether the patient is unstable and that the emergency pathway is activated as required.','Check the exact device model, cardioversion capability, battery/power, ECG leads, electrodes and manufacturer instructions. Confirm that the device is approved for the intended procedure.','Establish and verify monitoring and access as directed. Record baseline observations and ensure airway, oxygenation, suction and resuscitation support are immediately available.','Apply therapy electrodes in the model-approved position and connect ECG monitoring. Confirm a reliable ECG signal and identify the synchronization markers on the displayed QRS complexes.','Have the authorized operator verify synchronization mode and marker alignment before each intended synchronized shock, using the exact device IFU. If markers are absent, inconsistent or appear on inappropriate complexes, stop and resolve before proceeding.','Support sedation/analgesia only under a prescribed plan with an appropriately authorized clinician responsible for administration and airway rescue. Monitor continuously at the level required by the sedation policy.','Confirm team clearance, oxygen/fire precautions and the operator’s final verbal check. Shock energy and delivery are selected and performed only by the authorized clinician under the current algorithm.','After delivery, assess rhythm, pulse, consciousness, perfusion, oxygenation and haemodynamic response. Continue monitoring and report deterioration or complications immediately.','Document indication, team, device, synchronization verification, prescribed interventions, observations, response and post-procedure plan. Clean and reset equipment per policy.'],
  safetyPrecautions:['Synchronized cardioversion is not interchangeable with unsynchronized defibrillation or transcutaneous pacing. Verify the intended mode every time using the exact device display and IFU.','Do not proceed if synchronization markers are absent or unreliable; escalate and obtain authorized correction.','Do not independently choose energy, diagnose rhythm, prescribe sedation or administer sedative medicines outside authorization.','Sedation requires appropriate monitoring, airway-rescue capability and personnel competent under local sedation governance.','For a pulseless patient or rhythm requiring unsynchronized shock, follow the relevant emergency algorithm; do not persist with synchronized mode.','Monitor for deterioration, thromboembolic risk considerations and post-shock complications under the responsible clinician’s plan.','This draft remains locked pending cardiology/critical-care review, device IFU reconciliation, sedation policy review, simulation and video rights approval.'],
  evidenceSourceIds:['aha-adult-als-guideline-2025','erc-adult-als-guideline-2025'],
  videoCandidateIds:['stryker-lifepak15-synchronized-cardioversion-a028']
});

attachWorkingDraft('A-029', {
  purpose:'To support authorized preparation and monitoring of an adult receiving transcutaneous pacing, including device-specific setup, observation of electrical and clinical response, comfort and escalation. It does not authorize independent pacing decisions or parameter changes.',
  indications:['A responsible clinician has diagnosed a rhythm/conduction problem and prescribed or directed transcutaneous pacing under the current adult emergency pathway.','A nurse has a defined role in preparation, monitoring and assistance within current device-specific competency.','A supervised simulation uses the exact monitor/defibrillator model and local pacing protocol.'],
  equipment:['Documented treatment plan, selected current adult ALS pathway and exact monitor/defibrillator IFU.','Monitor/defibrillator with pacing capability, compatible ECG leads and manufacturer-approved pacing electrodes.','Continuous ECG and haemodynamic monitoring, pulse-oximetry and perfusion assessment resources.','Airway/oxygen/suction and resuscitation equipment; IV access and prescribed analgesia/sedation resources if ordered.','PPE, documentation and communication tools.'],
  steps:['Verify patient identity, indication, responsible clinician, prescribed plan, role authorization and escalation pathway.','Check the exact device, pacing function, battery/power, leads, electrode compatibility and IFU. Prepare the device according to the manufacturer and local checklist.','Apply pacing electrodes in the model-approved position and connect ECG monitoring. Ensure reliable signal quality and assess baseline pulse, blood pressure, consciousness, perfusion and discomfort.','Activate pacing mode only under the direction of the authorized clinician. Parameter selection and adjustment remain with the responsible clinician unless a separate local competency explicitly authorizes the action.','Observe displayed pacing markers and ECG response. Report failure to capture, intermittent capture, unexpected rate or device alarms immediately.','Assess mechanical response rather than assuming electrical capture means adequate perfusion: confirm pulse/perfusion and reassess consciousness, blood pressure and clinical status using the locally approved method.','Provide prescribed analgesia/sedation only under authorized medication and sedation policy, with appropriate monitoring and airway rescue available.','Maintain continuous observation of patient, electrodes, cable connections, device function and skin. Reassess after changes and communicate any deterioration promptly.','Document indication, device, prescribed parameters as displayed, electrical/clinical response, observations, comfort measures, escalation and handover.'],
  safetyPrecautions:['Only trained and authorized clinicians may initiate pacing or alter pacing parameters. Follow the exact device IFU and selected adult algorithm.','Electrical capture does not prove effective mechanical capture or adequate perfusion. Confirm clinical response and escalate discordance immediately.','Do not apply universal pacing rates, current levels, analgesia or sedation instructions; prescription, device and local protocol govern.','Ensure electrodes are compatible, correctly placed and well adhered. Monitor for skin injury, discomfort, burns and device/cable displacement.','Provide appropriate analgesia/sedation only under a prescribed plan with competent monitoring and airway-rescue capability.','Failure to capture, worsening perfusion, loss of consciousness or haemodynamic instability requires immediate escalation and alternative definitive management by the responsible team.','This draft remains locked pending cardiology/critical-care specialist review, device IFU review, simulation and competency validation.'],
  evidenceSourceIds:['aha-adult-als-guideline-2025','erc-adult-als-guideline-2025'],
  videoCandidateIds:['stryker-lifepak15-pacing-a029']
});


attachWorkingDraft('A-030', {
  purpose:'To support safe application and nursing surveillance of continuous adult ECG/cardiac rhythm monitoring, including signal quality, alarm response and escalation. Continuous monitoring is not a substitute for a diagnostic 12-lead ECG or competent clinical interpretation.',
  indications:['Continuous ECG monitoring is prescribed or indicated under the facility monitoring policy for the adult patient’s clinical condition.','The assigned clinician is responsible for electrode application, signal checks, alarm response and documentation within local competency.','A supervised skills session uses the exact monitor, lead set and alarm policy used in the clinical area.'],
  equipment:['Current monitoring order/indication, local ECG monitoring and alarm policy, and exact monitor IFU.','Compatible bedside/telemetry monitor, lead wires, approved electrode set and spare electrodes.','Skin preparation supplies and approved electrode removal/skin-care materials.','Patient observation equipment and escalation/communication tools.','PPE and infection-prevention supplies.'],
  steps:['Verify patient identity, indication, monitoring duration, prescribed lead configuration and any documented alarm/escalation plan.','Identify the exact monitor and lead set. Check device readiness, battery/power, cable integrity, alarm function and approved electrode compatibility.','Explain the procedure, provide privacy and inspect skin for irritation, wounds, perspiration or hair that may compromise adhesion. Prepare skin using the electrode manufacturer instructions and local policy.','Apply electrodes in the configuration required by the ordered monitoring system and exact lead-placement guide. Do not assume a five-lead and three-lead setup are interchangeable.','Connect lead wires, confirm correct lead labels and assess displayed waveform quality. Check for lead reversal, artefact, baseline wander and lead-off messages before relying on the trace.','Set alarm limits and arrhythmia notifications only according to the prescription and facility policy. Do not widen, disable or silence alarms to suppress nuisance alerts without authorized review.','When an alarm occurs, assess the patient first: consciousness, symptoms, pulse/perfusion and vital signs. Then check waveform quality, electrode contact, lead wires and artefact.','Escalate a new rhythm change, symptomatic bradycardia/tachycardia, chest pain, syncope, haemodynamic instability or persistent unexplained alarm according to the local clinical response pathway. Obtain a diagnostic ECG when ordered/indicated.','Reassess electrode adhesion and skin at intervals defined by device instructions and local policy. Replace electrodes and document skin changes, signal issues and corrective action.','Document indication, lead configuration, skin condition, signal quality, alarm settings as prescribed, events, clinical assessment and escalation. Hand over monitoring requirements clearly.'],
  safetyPrecautions:['Do not use continuous monitor interpretation as a replacement for a diagnostic 12-lead ECG or qualified rhythm assessment.','Alarm limits are patient- and policy-specific. Never disable alarms or change limits solely to reduce alarm burden.','Assess the patient before troubleshooting an abnormal trace; artefact must not be assumed when the patient is symptomatic or unstable.','Avoid placing electrodes over wounds, irritated skin, implanted devices or medication patches contrary to manufacturer guidance.','Follow local escalation for life-threatening rhythm changes and symptoms; do not delay response while attempting to perfect the trace.','Use only monitor-compatible leads and electrodes; check lead labels and configuration to avoid false interpretation from misconnection.','This draft remains locked pending cardiac specialist/monitoring governance review, exact monitor IFU review, simulation and competency approval.'],
  evidenceSourceIds:['aha-ecg-monitoring-hospital-2017','acc-aha-ecg-competence-statement'],
  videoCandidateIds:['stryker-lifepak15-ecg-monitoring-a030']
});

attachWorkingDraft('A-031', {
  purpose:'To support structured nursing surveillance of an adult with an invasive arterial pressure monitoring system, including patient/site assessment, waveform awareness, authorized system checks and prompt escalation. It does not authorize independent arterial cannulation or unapproved line manipulation.',
  indications:['An adult has an arterial catheter connected to an invasive pressure monitoring system under a documented clinical plan.','The assigned clinician has completed local training for the specific transducer/monitor system and permitted line-care tasks.','A supervised simulation is conducted using the exact arterial pressure monitoring set and facility procedure.'],
  equipment:['Current arterial line order/care plan, target and alarm instructions, sampling/flush authorization and exact system IFU.','Compatible pressure transducer, monitor cable/channel, pressure tubing, flush system and approved pressure bag if used by the facility.','PPE, aseptic supplies and sharps-safe blood sampling equipment where sampling is authorized.','Limb/site support and dressing supplies according to local policy.','Monitoring for distal perfusion, bleeding and patient haemodynamic status; emergency escalation resources.'],
  steps:['Receive handover of insertion site, limb, catheter type, insertion date, prescribed monitoring/target plan, permitted sampling/manipulation and any complications.','Assess the patient and insertion site: dressing integrity, bleeding, swelling, pain, redness, warmth, leakage and distal colour, temperature, sensation and perfusion. Compare with baseline and escalate change.','Trace the system from catheter to transducer and monitor. Check secure connections, visible air, kinks, leaks, stopcocks, tubing damage and the approved flush-system configuration without opening the system unnecessarily.','Confirm the transducer and monitor channel are the correct compatible system. Review the waveform for plausible morphology, damping, artefact and consistency with the patient’s clinical condition.','Check transducer leveling and zeroing status according to the exact device and local policy. Perform zeroing or adjustment only if trained and explicitly authorized; document the action and reference point.','Compare invasive readings with the patient, clinical examination and other measurements where appropriate. Escalate implausible values, sudden waveform change or discrepancy rather than treating a number in isolation.','Maintain a closed, secure system and dressing. Perform sampling, flush checks, stopcock manipulation and dressing changes only under approved aseptic technique and local authorization.','Respond to alarms by assessing the patient first, then inspect the catheter, tubing, transducer, pressure source, connections and monitor channel. Escalate suspected dislodgement, occlusion, bleeding or ischaemia immediately.','Document site and distal perfusion, waveform quality, system checks, readings as required by policy, authorized interventions, complications and escalation. Handover any restrictions and outstanding concerns.'],
  safetyPrecautions:['Arterial lines carry risks of haemorrhage, distal ischaemia, infection, thrombosis and air entry. Keep connections secure and respond immediately to disconnection or bleeding.','Never administer medication or routine IV fluids through an arterial line. Clearly label the line and maintain separation from venous access.','Do not independently insert, remove, flush, sample or manipulate the arterial catheter unless trained and specifically authorized under local policy.','Use only the exact transducer/flush system instructions. Do not assume a universal reference landmark, pressure source or alarm threshold.','Assess distal perfusion regularly and escalate a cool, pale, painful, numb or poorly perfused limb urgently.','Do not rely on a numeric pressure if the waveform/system is damped, disconnected, incorrectly leveled or inconsistent with the patient.','This draft remains locked pending critical-care specialist review, exact transducer/monitor IFU and local line-care reconciliation, simulation and competency sign-off.'],
  evidenceSourceIds:['arterial-pressure-monitoring-practice-survey-2025','anzsrs-arterial-blood-gas-position-statement-2024'],
  videoCandidateIds:['stryker-lifepak15-invasive-pressure-a031']
});

attachWorkingDraft('A-032', {
  purpose:'To support safe surveillance and authorized measurement using an adult central venous pressure (CVP) monitoring system, emphasizing correct system identification, measurement conditions, waveform limitations and clinical context. CVP is not a standalone measure of fluid responsiveness.',
  indications:['A central venous catheter is present and CVP monitoring has been specifically ordered for a defined clinical purpose.','The assigned clinician is authorized and trained in the exact transducer/monitor setup and local central-line handling policy.','A supervised simulation is conducted to demonstrate measurement conditions, system checks and documentation.'],
  equipment:['Documented indication and plan, central venous catheter details, permitted lumen and local central-line policy.','Compatible pressure transducer, monitor channel, pressure tubing and approved flush system with current IFU.','Patient positioning and reference-level guidance specified by local policy and the clinical team.','Aseptic supplies, PPE, securement/dressing materials and closed-system accessories.','Monitoring and escalation resources for catheter complications and haemodynamic deterioration.'],
  steps:['Verify the order, clinical purpose, catheter identity and permitted lumen. Review the patient-specific position and measurement conditions specified by the responsible team.','Assess the insertion site, dressing, catheter securement and patient for pain, swelling, bleeding, redness, fever or signs of catheter complication.','Identify the exact transducer, tubing, monitor channel and connections. Confirm compatibility, integrity, absence of visible air and a secure closed system.','Position the patient and reference the transducer according to the local protocol and exact system instructions. Record the position and any factors that may affect comparability.','Perform zeroing, leveling and measurement only if locally authorized and trained for the exact system. Do not improvise a reference landmark or manipulate a central line to obtain a reading.','Observe the waveform and displayed trend for plausibility and artefact. Note respiratory phase, patient position, ventilatory support and other documented conditions relevant to interpretation.','Record the value with measurement conditions and correlate with the wider clinical picture, including perfusion, fluid balance, respiratory status and other investigations.','Escalate unexpected changes, absent/abnormal waveform, disconnection, suspected air entry, catheter migration, infection or thrombosis. Do not initiate fluid treatment based on CVP alone.','Restore and secure the system according to local policy, maintain asepsis and document the measurement conditions, result, actions and escalation.'],
  safetyPrecautions:['CVP must not be used as a standalone fluid-responsiveness test or as an automatic trigger for fluid administration. Interpret only in clinical context.','Do not apply universal CVP targets, patient positions, reference points or treatment thresholds. Follow the local protocol and exact transducer IFU.','Central-line connections create risk of air embolism, bleeding and infection. Maintain a closed system and follow the facility line-access policy.','Do not access, flush, sample from or manipulate a central venous catheter unless trained and authorized for that task.','A single reading without position, waveform and measurement-condition documentation may be misleading; escalate discordant data.','This draft remains locked pending critical-care specialist review, transducer/monitor IFU and local central-line policy reconciliation, simulation and competency sign-off.'],
  evidenceSourceIds:['cvp-measurement-interpretation-review-2025','association-anaesthetists-cvp-review-2025'],
  videoCandidateIds:['critical-rn-skills-cvp-monitoring-a032']
});

attachWorkingDraft('A-033', {
  purpose:'To support safe adult indwelling urinary catheter insertion by an appropriately trained and authorized clinician when a valid indication exists and alternatives are unsuitable. Female and male pathways require separate supervised competency and device-specific technique.',
  indications:['A documented clinical indication exists, such as acute retention/obstruction management, accurate output monitoring in a critical-care context, selected perioperative use or another indication accepted by local policy.','The responsible clinician has considered alternatives, duration and a removal plan; insertion is authorized within the practitioner’s scope.','A supervised simulation is conducted separately for the relevant adult anatomy and catheter/device model.'],
  equipment:['Documented indication/order, consent information, allergy status and local urinary catheter policy.','Appropriate adult catheter type, material, size and balloon design selected by an authorized clinician for the individual patient and exact IFU.','Sterile catheterization pack, sterile gloves, drapes, approved antiseptic/cleaning solution and sterile lubricant.','Closed sterile drainage system, securement device, collection bag and suitable support.','PPE, lighting, waste disposal and privacy/dignity supplies.','Equipment for escalation if urethral injury, difficult catheterization or unexpected resistance is encountered.'],
  steps:['Confirm identity, indication, authorization, alternatives, allergies/sensitivities, relevant urological history and patient-specific risks. Explain the procedure, obtain consent and protect privacy.','Perform hand hygiene, prepare a clean working area and assemble the correct catheter and sterile drainage system. Check package integrity, expiry, catheter type and manufacturer instructions.','Position the patient appropriately while maintaining dignity. Provide adequate lighting and assistance. Use the anatomy-specific pathway and an appropriately trained chaperone where indicated by policy or patient preference.','Perform hand hygiene and apply PPE. Prepare the sterile field and use aseptic technique throughout; avoid contaminating the catheter or key sterile components.','Clean the urethral meatus using the approved solution and technique for the applicable anatomy and local policy. Use sterile lubricant as specified by the exact catheter IFU.','Insert only using the supervised, anatomy-specific technique taught for the selected device. Advance gently without force. If pain, resistance, bleeding or suspected false passage occurs, stop and seek senior/urology assistance.','Do not inflate a retention balloon until catheter position is confirmed according to the device instructions and local adult policy. Never inflate against resistance or when placement is uncertain.','Connect the closed drainage system using aseptic technique, secure the catheter without traction and position the bag below bladder level without floor contact.','Assess urine drainage, patient comfort and any signs of trauma. Document catheter type/size/material, indication, insertion outcome, urine characteristics, balloon details if applicable, securement, complications and review/removal plan.','Hand over ongoing catheter care, maintenance, output monitoring and earliest appropriate removal review.'],
  safetyPrecautions:['Use an indwelling catheter only for a valid indication and review necessity daily; avoid convenience catheterization.','Female and male insertion techniques are not interchangeable. Competency must be assessed for the specific anatomy and device.','Do not force a catheter, make repeated traumatic attempts or inflate the balloon before placement is confirmed. Escalate difficult insertion or suspected urethral injury.','Suspected urethral trauma, blood at the meatus, pelvic trauma or known complex urological reconstruction requires senior/urology review before insertion.','Maintain aseptic technique and a closed drainage system. Do not disconnect unnecessarily.','Choose catheter type, size, balloon volume and lubricant only according to patient-specific plan and exact IFU; do not apply generic values.','This draft remains locked pending urology/continence specialist review, local policy/device IFU reconciliation, separate anatomy-specific simulation and competency sign-off, and video rights review.'],
  evidenceSourceIds:['eaun-indwelling-catheterisation-adults-2024','nice-qs61-urinary-catheter-quality-standard'],
  videoCandidateIds:['geekymedics-female-catheterisation-a033','registerednurserern-male-foley-a033','leveluprn-female-catheter-insertion-removal-a033-a034']
});

attachWorkingDraft('A-034', {
  purpose:'To support safe removal of an adult indwelling urinary catheter when discontinuation is authorized, with device-specific balloon management, post-removal monitoring and escalation for complications.',
  indications:['The catheter is no longer required or a documented trial-without-catheter/removal plan has been authorized.','The responsible team has reviewed any urological, perioperative or retention-related restrictions and the post-removal monitoring pathway.','A supervised skills session uses the exact catheter model and balloon system.'],
  equipment:['Removal order/plan, catheter record, relevant urology instructions and local post-removal pathway.','PPE, hand hygiene supplies, clean gloves and appropriate waste receptacle.','Manufacturer-approved balloon-port equipment, if specified, and exact catheter IFU.','Urinal/commode/toilet access, privacy supplies and bladder-scan equipment if available and authorized by local protocol.','Documentation and escalation resources for pain, bleeding, retention or failed removal.'],
  steps:['Verify patient identity, removal authorization, catheter type/model and any specific urology instructions. Confirm the planned post-removal observation and voiding/retention pathway.','Explain the procedure, provide privacy and assess patient comfort, pain, relevant symptoms and concerns. Perform hand hygiene and apply PPE.','Position the patient safely and expose only what is necessary. Identify the catheter balloon port and verify the exact balloon system and manufacturer instructions.','Deflate the retention balloon using only the approved method and equipment for that catheter. Confirm the balloon has fully deflated according to the IFU; never cut the catheter or improvise balloon-port manipulation.','If resistance, pain, incomplete deflation or catheter damage occurs, stop. Do not pull against resistance; seek senior/urology assistance and follow the device-specific escalation pathway.','Once balloon deflation is confirmed and removal is authorized, withdraw gently using the supervised technique. Stop if unexpected resistance, significant pain or bleeding occurs.','Inspect the removed catheter for integrity and expected components. Report a damaged, incomplete or retained component immediately. Provide hygiene and comfort care.','Commence the prescribed post-removal monitoring: document first void, symptoms, urine output where required and bladder assessment only as authorized by local protocol.','Escalate inability to void within the locally specified period, suprapubic pain/distension, haematuria, fever or other concerning symptoms. Do not apply a universal waiting time or bladder-volume threshold.','Document date/time, reason, catheter type, balloon management, integrity, patient tolerance, post-removal plan, voiding outcome and escalation/handover.'],
  safetyPrecautions:['Removal must be authorized and consider any urological plan, recent surgery, difficult insertion or specific catheter type.','Never pull a catheter with an inflated or incompletely deflated balloon. Do not cut, puncture or improvise the balloon port.','Do not force removal against resistance or ignore pain/bleeding; stop and obtain senior/urology review.','Use exact manufacturer instructions for balloon deflation and catheter design. Do not assume all balloon systems are identical.','Post-removal voiding assessment, timing and bladder-scan thresholds are facility- and patient-specific; follow the local adult pathway.','This draft remains locked pending urology/continence review, exact device IFU/local policy reconciliation, supervised competency validation and video editorial/rights review.'],
  evidenceSourceIds:['eaun-indwelling-catheterisation-adults-2024','nice-qs61-urinary-catheter-quality-standard'],
  videoCandidateIds:['leveluprn-female-catheter-insertion-removal-a033-a034','leveluprn-male-catheter-removal-a034']
});

attachWorkingDraft('A-035', {
  purpose:'To support monitoring and setup checks for adult bladder irrigation only under a specific urology order and authorized local protocol. Continuous irrigation, intermittent irrigation and manual washout are distinct interventions and must not be conflated.',
  indications:['A urology/authorized clinician has prescribed a defined irrigation method, catheter configuration, solution and monitoring plan.','An adult has an appropriate urinary catheter/system and the assigned clinician is trained and authorized for the prescribed irrigation task.','A supervised simulation uses the exact three-way catheter, irrigation set and facility protocol.'],
  equipment:['Current urology order stating irrigation type, solution, system, monitoring and escalation instructions.','Correct three-way catheter and compatible closed irrigation/drainage system as specified by the treating team.','Prescribed irrigation solution and manufacturer-compatible giving set/container; no substitution without authorization.','PPE, aseptic supplies, securement and urine/irrigant measurement documentation.','Monitoring resources for pain, bladder distension, drainage, bleeding/clots and fluid balance.','Emergency escalation access and urology contact pathway.'],
  steps:['Verify patient identity, indication, exact irrigation order, catheter type and lumen configuration. Clarify whether the plan is continuous irrigation, intermittent irrigation or a separately authorized manual washout.','Confirm solution, equipment, prescribed flow/adjustment authority, input/output documentation and escalation criteria against the order and local protocol. Do not infer missing parameters.','Assess patient comfort, suprapubic pain/distension, catheter securement, drainage tubing, urine appearance and baseline output. Escalate suspected obstruction or significant bleeding.','Perform hand hygiene and PPE. Assemble the exact compatible system using aseptic technique and manufacturer instructions; maintain the closed drainage pathway where designed.','Connect irrigation to the designated irrigation lumen and drainage to the correct drainage lumen only after checking the catheter and set labels/IFU. Have a second trained checker if required by local policy.','Commence or adjust irrigation only as prescribed and within the clinician’s explicit authorization. Never independently choose a solution, rate or volume.','Monitor inflow, outflow, drainage patency, urine/clot appearance, patient discomfort and signs of bladder distension at the prescribed frequency. Account for irrigant when calculating net urine output using the local method.','If outflow slows/stops, pain or distension develops, leakage occurs or bleeding/clots increase, assess promptly and follow the order-specific obstruction/escalation pathway. Do not force fluid into an obstructed system.','Perform manual washout only if separately ordered, within specific competency and using the exact local procedure. Do not treat it as an automatic response to every blocked catheter.','Document prescribed solution, irrigation method, input, drainage/output, net balance as required, appearance, patency, patient response, interventions and escalation. Handover ongoing orders and concerns.'],
  safetyPrecautions:['Never improvise solution, irrigation rate, volume, pressure or catheter configuration. The urology order, exact IFU and local policy govern.','Continuous irrigation, intermittent irrigation and manual washout are not interchangeable. Manual washout requires separate authorization and competency.','Do not force irrigation against resistance or continue when outflow is obstructed; this risks bladder overdistension and injury. Escalate urgently.','Monitor for bladder distension, suprapubic pain, leakage, significant haematuria, clots, infection and fluid-balance error.','Maintain aseptic technique and a closed system as far as the device design permits.','If net output is recorded, account for all irrigant using the facility-approved calculation; do not document total drainage as urine alone.','This draft remains locked pending urology specialist review, exact catheter/irrigation IFU and local order-set reconciliation, simulation and competency approval.'],
  evidenceSourceIds:['eaun-indwelling-catheterisation-adults-2024','nice-qs61-urinary-catheter-quality-standard'],
  videoCandidateIds:['ctmf-continuous-bladder-irrigation-a035']
});

export function getAdvancedDraftProcedure(id) {
  return advancedDraftProcedures.find(procedure => procedure.id === id) || null;
}
