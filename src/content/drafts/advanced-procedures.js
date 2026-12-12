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
  id, title, outcomes, claims, conflict, sections, videos = [], reviewer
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
  videoCandidateIds: videos,
  requiredReviewer: reviewer,
  releaseRequirements: [...releaseRequirements]
});

export const advancedDraftProcedures = [
  makeDraft({
    id: 'A-014', title: 'Adult oropharyngeal airway insertion',
    outcomes: ['Identify the adult OPA indication, contraindications and limits as an airway adjunct.', 'Demonstrate device identification, approved sizing and placement on an adult manikin under supervision.', 'Reassess airway patency and recognize trauma, gagging, vomiting, displacement or ineffective ventilation.', 'Escalate according to the adopted adult airway algorithm and role authorization.'],
    claims: ['OPA selection and use are dependent on adult airway assessment, role authorization and the adopted airway algorithm.', 'Device sizing, placement and complication response require exact-device training and supervised competency.'],
    conflict: {topic:'Adult airway adjunct indication, contraindications and device-specific sizing',sourceIds:['aha-adult-als-guideline-2025','erc-adult-als-guideline-2025-airway'],resolution:'Confirm current adult airway guidance, local credentialing and the exact OPA IFU. Do not publish a universal size or treat an OPA as a definitive airway.'},
    sections:['Indication and role limits','Contraindication screening','OPA types and manufacturer information','Supervised manikin competency','Reassessment, complications and escalation'],
    videos:['geeky-medics-opa-adult-a014'], reviewer:'Authorized airway clinician and emergency nursing educator'
  }),
  makeDraft({
    id: 'A-015', title: 'Adult nasopharyngeal airway insertion',
    outcomes:['Distinguish NPA from OPA and identify the adult use pathway.', 'Recognize facial, nasal and skull-base injury risks using the adopted policy.', 'Demonstrate supervised device-specific preparation and insertion on an adult task trainer.', 'Recognize bleeding, trauma, obstruction, displacement and ineffective airway support.'],
    claims:['NPA use and contraindication screening must follow current adult airway guidance and the exact device IFU.','Adult NPA practice must not be inferred from paediatric-only guidance or generalized across devices.'],
    conflict:{topic:'Trauma-related contraindications, sizing and device-specific technique',sourceIds:['rch-nasopharyngeal-airway','das-difficult-intubation-adults-2025'],resolution:'RCH is paediatric and may only inform age-separated comparison. Obtain adult airway authority and local policy before approval.'},
    sections:['Indication and contraindication screening','Adult anatomy and device identification','Supervised simulation','Reassessment and complication response'],
    videos:['geeky-medics-npa-adult-a015'],reviewer:'Authorized adult airway clinician'
  }),
  makeDraft({
    id:'A-016',title:'Adult bag-valve-mask ventilation',
    outcomes:['Identify compatible adult bag, mask, reservoir, oxygen source and adjuncts.', 'Demonstrate the locally taught one-person and/or two-person manikin technique.', 'Assess mask seal, airway patency, visible ventilation and patient response in simulation.', 'Recognize ineffective ventilation, leak, obstruction, gastric inflation risk and equipment failure.'],
    claims:['Adult BVM ventilation requires team- and device-specific training with continuous reassessment.','Ventilation parameters and oxygen configuration must follow current resuscitation guidance and local equipment policy.'],
    conflict:{topic:'Adult BVM technique, team configuration and device setup',sourceIds:['aha-adult-als-guideline-2025','erc-adult-als-guideline-2025-airway'],resolution:'Reconcile current resuscitation council guidance, local algorithm and stocked equipment; do not publish a universal ventilation rate or oxygen flow.'},
    sections:['Equipment compatibility and checks','Airway positioning and mask seal','One-/two-person simulation','Reassessment and escalation'],
    videos:['west-london-nhs-bvm-2026-a016','uct-oer-bvm-a016','dvids-bvm-apneic-adult-a016'],reviewer:'Resuscitation instructor and airway clinician'
  }),
  makeDraft({
    id:'A-017',title:'Adult supraglottic airway insertion',
    outcomes:['Identify the exact SGA model and authorized adult-use pathway.', 'Explain device-specific sizing, preparation and confirmation requirements.', 'Demonstrate supervised insertion and reassessment on an adult manikin.', 'Recognize malposition, leak, obstruction, regurgitation risk and inadequate ventilation.'],
    claims:['SGA insertion technique, size selection and confirmation are model-specific and require the manufacturer IFU.','SGA use is restricted to appropriately authorized and assessed practitioners.'],
    conflict:{topic:'SGA model differences, credentialing and confirmation',sourceIds:['das-difficult-intubation-adults-2025','aha-adult-als-guideline-2025'],resolution:'Name the exact SGA family and current IFU; never combine instructions from different devices or imply that training on one model authorizes all models.'},
    sections:['Role authorization and airway plan','Exact device and pre-use checks','Supervised manikin competency','Confirmation, securement and failure response'],
    videos:['intersurgical-igel-training-a017'],reviewer:'Credentialed airway specialist'
  }),
  makeDraft({
    id:'A-018',title:'Assistance with adult endotracheal intubation',
    outcomes:['Describe the airway team roles, briefing and closed-loop communication.', 'Prepare the locally approved equipment under the assigned role.', 'Demonstrate safe assistance, monitoring, documentation and escalation in team simulation.', 'Recognize suspected unrecognized oesophageal placement, deterioration and failed airway pathway triggers.'],
    claims:['Intubation assistance is a team role and does not confer independent laryngoscopy or intubation authority.','Equipment, rescue plans and team roles must follow the local difficult-airway pathway.'],
    conflict:{topic:'Role boundaries, airway trolley configuration and difficult-airway escalation',sourceIds:['das-difficult-intubation-adults-2025','erc-adult-als-guideline-2025-airway'],resolution:'No approved standalone video currently meets the practical requirement. Commission an adult team simulation reviewed by airway and nursing specialists.'},
    sections:['Team roles and briefing','Equipment readiness','Role-specific simulation','Communication, documentation and debrief'],
    reviewer:'Airway lead and critical-care nursing educator'
  }),
  makeDraft({
    id:'A-019',title:'Adult endotracheal tube care and monitoring',
    outcomes:['Identify ETT type, fixation, documented reference depth and patient-specific airway plan.', 'Assess tube security, oral tissues, circuit connections and patient response.', 'Demonstrate locally approved oral care and fixation checks on an adult task trainer.', 'Recognize displacement, obstruction, cuff leak, pressure injury and accidental extubation.'],
    claims:['ETT nursing care requires device- and facility-specific assessment, fixation and oral-care protocols.','Tube repositioning, cuff targets and ventilator adjustments are not universal nursing actions.'],
    conflict:{topic:'ETT fixation systems, cuff management and ventilator-linked care',sourceIds:['aarc-patient-ventilator-assessment-2024','aarc-artificial-airway-suction-guideline-2022'],resolution:'No sufficiently reviewed standalone video is approved. Commission a device-labelled adult simulation and keep cuff manipulation and tube movement under explicit local authorization.'},
    sections:['Tube/device identification','Patient-airway-circuit assessment','Oral care and fixation competency','Complication recognition and escalation'],
    reviewer:'Critical-care specialist nurse and airway clinician'
  }),
  makeDraft({
    id:'A-020',title:'Adult endotracheal suctioning',
    outcomes:['Identify indications for suction and distinguish ETT from tracheostomy suction.', 'Identify the open or closed catheter system and compatible equipment.', 'Demonstrate supervised suction preparation, monitoring and reassessment in simulation.', 'Recognize hypoxaemia, dysrhythmia, trauma, bleeding and ineffective secretion clearance.'],
    claims:['Artificial-airway suctioning should be indication-led and performed using current evidence and the exact system instructions.','Catheter selection, suction limits and pre-/post-procedure actions require local and device-specific approval.'],
    conflict:{topic:'Open/closed suction system and numerical device parameters',sourceIds:['aarc-artificial-airway-suction-guideline-2022'],resolution:'Use the current AARC guideline and exact local device IFU; do not publish numeric pressure, catheter size or timing without approved population/device-specific evidence.'},
    sections:['Indication and patient assessment','Open versus closed system','Supervised technique','Monitoring, reassessment and stop/escalation criteria'],
    videos:['nursing-laboratory-center-closed-ett-suction-a020'],reviewer:'Critical-care specialist nurse or respiratory therapist'
  }),
  makeDraft({
    id:'A-021',title:'Adult tracheostomy care and assessment',
    outcomes:['Identify tube type, inner cannula, cuff, fixation and individualized emergency plan.', 'Assess airway patency, secretions, stoma, skin and respiratory status.', 'Demonstrate routine care for the exact tube design on a task trainer.', 'Recognize obstruction, displacement, bleeding, infection and respiratory deterioration.'],
    claims:['Adult tracheostomy care must be matched to the exact tube design and specialist plan.','Routine care and emergency tube management are separate competencies.'],
    conflict:{topic:'Tube design, tract maturity, cuff and inner-cannula care',sourceIds:['aarc-adult-tracheostomy-guideline-2021','ntsp-adult-tracheostomy-resources'],resolution:'Use adult specialist resources and exact device IFU; do not transplant paediatric guidance or generalize actions across tube designs.'},
    sections:['Tube and emergency-plan identification','Routine assessment','Device-specific stoma and inner-cannula care','Complications and escalation'],
    videos:['ntsp-adult-inner-cannula-video-a021','leveluprn-tracheostomy-care-a021'],reviewer:'Tracheostomy specialist nurse'
  }),
  makeDraft({
    id:'A-022',title:'Adult tracheostomy suctioning',
    outcomes:['Assess indication for suction and identify the exact tracheostomy system.', 'Demonstrate supervised suction setup and technique on an adult tracheostomy manikin.', 'Monitor response and reassess airway patency and respiratory status.', 'Recognize inability to pass catheter, obstruction, bleeding, desaturation and displacement.'],
    claims:['Tracheostomy suction is distinct from ETT suction and must follow adult specialist and device-specific guidance.','Inability to pass a catheter or acute deterioration requires the local emergency pathway.'],
    conflict:{topic:'Tracheostomy design, suction system and emergency response',sourceIds:['aarc-artificial-airway-suction-guideline-2022','aarc-adult-tracheostomy-guideline-2021'],resolution:'Match demonstration to the exact tube and system; ETT footage cannot substitute for tracheostomy suction competency.'},
    sections:['Indication and tube identification','System preparation','Supervised simulation','Reassessment and emergency escalation'],
    videos:['ntsp-adult-tracheostomy-suction-video-a022','leveluprn-tracheostomy-suction-a022'],reviewer:'Tracheostomy specialist nurse'
  }),
  makeDraft({
    id:'A-023',title:'Adult tracheostomy tube change in an authorized role',
    outcomes:['Distinguish first tube change from subsequent changes and identify tract-maturity risk.', 'Verify explicit authorization, specialist plan, experienced assistance and rescue equipment.', 'Demonstrate only the locally approved model-specific change in specialist-led simulation.', 'Recognize false passage, loss of airway, bleeding and failed reinsertion.'],
    claims:['Tracheostomy tube change is a high-risk, specialist-governed competency; first change and mature-tract changes are not interchangeable.','Tube-change technique and rescue pathway depend on tube model, tract maturity and specialist plan.'],
    conflict:{topic:'First change, tract maturity, exact tube model and rescue plan',sourceIds:['ntsp-adult-tracheostomy-tube-change','nsw-adult-tracheostomy-clinical-guide-2021-review-2026'],resolution:'Require specialist-led adult simulation and explicit authorization. No generic video confers competency or authority.'},
    sections:['Authorization and tract-maturity assessment','Exact device and rescue preparation','Specialist-led simulation','Failed-change response and escalation'],
    videos:['ntsp-adult-tracheostomy-tube-change-a023','ntsp-tracheostomy-tube-change-a023'],reviewer:'Tracheostomy/airway specialist'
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

export function getAdvancedDraftProcedure(id) {
  return advancedDraftProcedures.find(procedure => procedure.id === id) || null;
}
