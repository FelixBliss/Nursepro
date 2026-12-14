// Editorial draft only. Not imported into governedProcedures and never displayed to learners.
// Adult-focused small-volume nebulized medication administration. Local policy, product
// instructions, prescription and qualified clinical review take precedence.
export const procedureDrafts = [
  {
    id: 'B-046',
    title: 'Administration of a prescribed nebulized treatment',
    level: 'Basic',
    category: 'Respiratory and basic diagnostics',
    summary: 'Adult-focused practical draft for administering a prescribed small-volume nebulized medicine using a compatible device; held from publication pending clinical review.',
    population: 'Adults receiving a prescribed small-volume nebulized medication in a healthcare setting',
    reviewStatus: 'draft',
    publicationStatus: 'locked_pending_clinical_review',
    contentVersion: '0.1.0-draft',
    purpose: 'To deliver a specifically prescribed liquid medication as an inhaled aerosol through a compatible nebulizer system.',
    indications: 'Use only when a prescriber has selected nebulized delivery for the patient and the medication, dose, route, device and driving source are specified or supported by the applicable prescription and local protocol. The choice of nebulizer rather than an inhaler or other delivery device is patient- and treatment-specific.',
    equipment: [
      'Prescribed nebulized medication in its original labelled container, plus only the prescribed compatible diluent if required.',
      'Compatible nebulizer chamber/cup and the manufacturer-approved mouthpiece or face mask.',
      'Compatible connecting tubing and the specified compressor, compressed-air source or medical-gas flowmeter/regulator.',
      'Power supply or approved gas supply appropriate to the selected device.',
      'Medication administration record and access to the current prescription and product/device instructions.',
      'Hand-hygiene supplies, gloves and any additional personal protective equipment required by the patient’s precautions and local infection-prevention policy.',
      'Monitoring equipment appropriate to the patient’s condition and the prescribed medication.'
    ],
    steps: [
      'Confirm the current prescription and medication administration record. Apply the medication-administration rights and verify the patient with the required identifiers; check allergies, medicine, formulation, dose, route, timing, expiry, integrity and any patient-specific administration instructions.',
      'Review the medicine-specific cautions, expected effects, possible adverse reactions and any required monitoring. Resolve an unclear order, uncertain compatibility, missing diluent instruction or unsuitable device with the prescriber/pharmacist before preparation.',
      'Explain the treatment, obtain cooperation and position the patient upright or as comfortably upright as their condition permits. Record relevant baseline respiratory observations and other medicine-specific parameters required by the local protocol.',
      'Perform hand hygiene and apply gloves and any additional PPE indicated by standard precautions, transmission-based precautions and local aerosol/infection-control guidance.',
      'Prepare the dose for one patient at a time in a clean preparation area. Check the label again, open the unit-dose container or measure the prescribed amount using an appropriate method, and place it into the nebulizer chamber without contaminating the medication or device. Add diluent only when it is explicitly prescribed or required by the product instructions. Do not mix medicines unless compatibility and the combination are specifically authorized.',
      'Assemble the chamber, baffle, tubing and mouthpiece or mask exactly as described by the device manufacturer. Keep the chamber upright and check that components are correctly connected, clean, intact and suitable for the prescribed medicine.',
      'Connect the device to the prescribed/approved driving source. Use the flow or operating setting specified for that exact nebulizer and its instructions; do not substitute a generic flow setting. If the patient requires supplemental oxygen, confirm how oxygen will be maintained during treatment and use the locally approved air-driven or oxygen-driven arrangement.',
      'Place the mouthpiece between the lips with a good seal when the patient can use it reliably; otherwise fit the appropriate mask securely over the nose and mouth. Select the interface according to patient ability, medicine/device instructions and local guidance. Avoid mask leakage toward the eyes, particularly when the prescribed medicine has ocular anticholinergic effects.',
      'Start the compressor or approved gas flow and confirm visible aerosol production before handing over the interface. If aerosol is absent, weak, leaking or irregular, stop and troubleshoot the connections, chamber assembly, fill and device instructions rather than increasing the flow arbitrarily.',
      'Coach the patient to breathe calmly and steadily through the mouthpiece or mask, following the device and medicine instructions. Stay with the patient or observe continuously as required; monitor respiratory effort, oxygenation and medicine-specific parameters, and watch for worsening breathlessness, wheeze, tremor, palpitations, chest discomfort, dizziness or other adverse effects.',
      'Continue until the prescribed dose has been delivered and the device indicates treatment completion, following the manufacturer’s endpoint. Do not extend treatment or add extra medication simply because residual droplets remain in the chamber.',
      'Stop the device and disconnect it safely. Restore the patient’s prescribed oxygen delivery immediately if it was changed for the treatment; do not leave a patient who requires oxygen without their prescribed support. Reposition for comfort and reassess the patient’s respiratory response and relevant medicine-specific observations.',
      'If a corticosteroid-containing nebulized medicine was prescribed, assist the patient to rinse the mouth and spit out the rinse when able; clean the face if a mask was used and residue is present. Follow the medicine-specific aftercare instructions.',
      'Discard single-use items and clean, disinfect, dry and store reusable components exactly as the manufacturer and facility infection-prevention policy require. Do not immerse or reprocess components that are designated single-use.',
      'Perform hand hygiene and document the medicine, dose, route/device, time, relevant observations before and after treatment, patient response, adverse effects, equipment issues, escalation and any omitted or incomplete dose in the medication record and clinical notes.'
    ],
    safetyPrecautions: [
      'This draft is limited to adult small-volume nebulizer administration. It does not cover ventilator circuits, tracheostomy delivery, high-flow systems, continuous nebulization, emergency resuscitation, paediatric/neonatal treatment or medication-specific preparation protocols.',
      'Never infer a dose, dilution, mixing combination, treatment duration, driving gas or flow setting from a generic checklist. Follow the prescription, exact medicine product information, device instructions and current local protocol.',
      'Oxygen-driven nebulization is not interchangeable with compressed-air-driven nebulization. Patients at risk of hypercapnic respiratory failure may require an air-driven system with separately prescribed supplemental oxygen and close oxygenation monitoring. Do not interrupt indicated oxygen therapy; seek senior/respiratory support if the correct setup is unavailable.',
      'Monitor for deterioration and adverse drug effects. Stop the treatment when clinically indicated, provide immediate assessment/support and escalate promptly according to the emergency response pathway.',
      'Use a mouthpiece when clinically suitable and consistent with device/medicine instructions. If a mask is necessary, ensure a good fit and prevent medication aerosol from escaping toward the eyes.',
      'Maintain clean technique during medication preparation and use patient-dedicated or appropriately reprocessed equipment. Follow transmission-based precautions and local environmental controls where infection risk is relevant.',
      'Check whether the medicine requires post-treatment mouth rinsing or other specific aftercare. Never assume that all nebulized medicines have the same precautions.',
      'This is an educational draft, not authorization to practise independently. Local scope, competency assessment, prescription, facility policy and qualified clinical approval are required.'
    ],
    sources: [
      {
        id: 'openstax-clinical-nursing-skills-inhaled-medications-2023',
        title: '14.4 Administering Inhaled Medications — Clinical Nursing Skills',
        organization: 'OpenStax / Rice University',
        url: 'https://openstax.org/books/clinical-nursing-skills/pages/14-4-administering-inhaled-medications',
        accessedAt: '2026-12-14',
        notes: 'Nursing education reference for nebulizer purpose, equipment, upright positioning, device-guided setup, monitoring, reassessment and medication-specific adverse effects. Check full text and correct any device/medicine-specific statements during clinical review.'
      },
      {
        id: 'utoledo-nebulizer-policy-3364-125-23',
        title: 'Use of Aerosols/Nebulizers for Delivery of Respiratory Medications to the Upper Airway, Policy 3364-125-23',
        organization: 'University of Toledo Medical Center',
        url: 'https://www.utoledo.edu/policies/utmc/nursing/unit/PACU_OPS/pdfs/3364-125-23-use-of-aerosols-nebulizers-for-delivery-of-respiratory-medications-to-the-upper-airway.pdf',
        accessedAt: '2026-12-14',
        publicationDate: '2023-06-01',
        notes: 'Facility-specific nursing policy supporting written-order verification, two identifiers, patient education, aseptic handling, monitoring, documentation, adverse-response escalation and competency. Its PACU/POH scope must not be treated as a universal protocol.'
      },
      {
        id: 'bts-oxygen-guideline-adults-2017',
        title: 'British Thoracic Society Guideline for oxygen use in adults in healthcare and emergency settings',
        organization: 'British Thoracic Society / BMJ Open Respiratory Research',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5531304/',
        accessedAt: '2026-12-14',
        publicationDate: '2017',
        notes: 'Supports distinguishing oxygen-driven from air-driven nebulization, maintaining indicated oxygenation and using air-driven nebulization with separately titrated oxygen in patients at risk of hypercapnic respiratory failure. Review against current local oxygen policy and newer guidance.'
      },
      {
        id: 'south-africa-respiratory-devices-appendix-vi-2026',
        title: 'Appendix VI — Devices for Respiratory Conditions, review version 1.2',
        organization: 'South African National Department of Health',
        url: 'https://www.health.gov.za/wp-content/uploads/2026/10/Appendix-VI-Devices-for-Respiratory-Conditions-2025-9-Review-Version-1.2-29-September-2026.pdf',
        accessedAt: '2026-12-14',
        publicationDate: '2026-09-29',
        notes: 'Recent public-sector device guidance for jet nebulizers, upright chamber handling, mouthpiece preference where feasible and calm breathing. Its device-specific flow and fill recommendations are intentionally not copied as universal settings; verify the final national publication and local device instructions.'
      },
      {
        id: 'msf-nebulizer-administration-video-2025',
        title: 'Nebulizer administration method — Learning video for nursing care providers',
        organization: 'MSF Academy for Healthcare / Médecins Sans Frontières',
        url: 'https://www.youtube.com/watch?v=7OPBP_DCY-c',
        accessedAt: '2026-12-14',
        notes: 'Existing B-046 video candidate. Public listing describes equipment assembly and nebulized medication administration. The footage, adult applicability, device, medication, driving source, monitoring, cleaning and reuse rights still require full editorial/clinical review. External link only until cleared.'
      }
    ],
    videoCandidateId: 'msf-nebulizer-administration-b046',
    review: {
      status: 'draft',
      reviewerRole: null,
      approvedAt: null,
      version: '0.1.0-draft',
      nextReviewAt: null,
      outstanding: [
        'Qualified adult respiratory/medication-administration clinician review.',
        'Confirm local oxygen and nebulizer-device configurations across target jurisdictions.',
        'Check medicine-specific aftercare, compatibility and adverse-effect wording.',
        'Watch and assess the complete MSF candidate video; verify adult applicability and reuse/embedding rights.',
        'Confirm the draft maps to the approved five-section learner format.'
      ]
    }
  }
];

 
// B-047: adult incentive-spirometry coaching. Draft only; not learner-publishable.
procedureDrafts.push({
  id: 'B-047',
  title: 'Teaching and assisting an adult to use an incentive spirometer',
  level: 'Basic',
  category: 'Respiratory and basic diagnostics',
  summary: 'Adult-focused practical guide to coaching prescribed or clinically selected incentive-spirometry use as one component of an individualized pulmonary-care plan; locked pending clinical review.',
  population: 'Adults who have been selected for incentive-spirometry coaching in an acute-care or postoperative setting',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To coach a patient to perform slow, sustained maximal inspirations using a visual-feedback device, supporting lung expansion and participation in an individualized respiratory-care plan.',
  indications: 'Use when incentive spirometry has been selected by the responsible clinician or multidisciplinary team for an individual adult as part of a broader pulmonary-care or rehabilitation plan. It may be considered in selected postoperative patients or people with reduced mobility or impaired inspiratory effort. It must not be presented as a routine stand-alone intervention for every postoperative patient or as a substitute for mobilization, appropriate analgesia, directed coughing, positioning, physiotherapy or other indicated care.',
  equipment: [
    'A clean, intact incentive spirometer of the type selected for the patient (volume-oriented or flow-oriented), with its manufacturer instructions.',
    'The manufacturer-approved mouthpiece and tubing, if supplied as separate components.',
    'A chair or adjustable bed that allows the patient to sit upright or in the most appropriate supported position.',
    'A pillow or folded towel for gentle incision splinting when appropriate and included in the care plan.',
    'Monitoring equipment appropriate to the patient’s clinical condition and the prescribed respiratory-care plan.',
    'Hand-hygiene supplies and any PPE required by standard or transmission-based precautions.'
  ],
  steps: [
    'Confirm that incentive spirometry is part of the patient’s current individualized care plan and clarify the device type, prescribed/individualized target, frequency, supervision level and any related breathing, coughing or mobility activities. Do not create a universal target or schedule.',
    'Identify the patient using the required identifiers, explain the purpose and demonstrate the device. Confirm that the patient can understand and physically use the mouthpiece; arrange an appropriate communication aid, interpreter or supervised alternative teaching approach when needed.',
    'Check the patient’s current comfort and ability to participate. Address pain relief, nausea, fatigue, positioning or other barriers through the care plan before coaching. Seek clinical review before proceeding when there is active or suspected pneumothorax, unexplained haemoptysis, severe uncontrolled pain, significant cognitive/neuromuscular limitation or another condition identified in the device guidance or local protocol.',
    'Perform hand hygiene and inspect the spirometer, mouthpiece and tubing for cleanliness, damage, correct assembly and single-patient allocation or approved reprocessing status. Follow the manufacturer’s instructions for the exact device.',
    'Position the patient upright or as upright as clinically tolerated, with the head and trunk supported and shoulders relaxed. If appropriate, help the patient support a surgical incision with a pillow during coughing; do not apply pressure that compromises the wound or causes pain.',
    'Hold the spirometer upright and explain the visual indicator and individualized target. For a volume-oriented device, show how the piston/marker responds to inhaled volume; for a flow-oriented device, explain the flow indicator and the need to follow the device-specific coaching method. Do not treat markings or targets as interchangeable between device types.',
    'Ask the patient to exhale normally away from the mouthpiece, seal their lips firmly around the mouthpiece, then breathe in slowly and steadily through the device. Coach them to maintain the indicator within the device’s intended range and work toward their individualized target without a sudden forceful gasp. Follow the device instructions and prescribed technique.',
    'At the end of the comfortable maximal inspiration, ask the patient to hold the breath briefly if able and as directed by the device or care plan, then remove the mouthpiece and exhale gently. Allow normal relaxed breathing between efforts; pause if the patient becomes dizzy, breathless, distressed or fatigued.',
    'Repeat only for the number of efforts and at the frequency specified in the individualized plan, allowing rest between efforts. Encourage effective coughing or huffing after the exercise only when included in the care plan and clinically appropriate; reinforce deep breathing, repositioning and early mobilization as separately prescribed.',
    'Observe the patient’s technique, tolerance, respiratory effort and relevant observations during coaching. Stop and seek clinical review for new or worsening breathlessness, chest pain, desaturation, haemoptysis, marked dizziness, distress or other deterioration. Do not encourage the patient to chase a higher number at the expense of safe technique.',
    'Reinforce the patient’s own demonstrated technique and ask for a return demonstration. Correct errors using the device instructions, agree how the patient will request help, and hand over the individualized target and plan to the care team.',
    'Clean, disinfect, dry and store reusable components exactly as the manufacturer and local infection-prevention policy require. Do not share mouthpieces or reprocess components labelled single-use.',
    'Document the indication/care-plan reference, device type, individualized target and prescribed schedule, teaching and return-demonstration outcome, patient participation, tolerance, relevant response/observations, barriers, escalation and any deviation from the plan.'
  ],
  safetyPrecautions: [
    'This draft covers adult coaching with a conventional incentive spirometer. It does not cover paediatric use, inspiratory muscle-training threshold devices, positive-expiratory-pressure devices, airway-clearance devices, ventilator exercises or a substitute respiratory-therapy assessment.',
    'Do not initiate routine prophylactic incentive spirometry for every postoperative patient. Evidence and recommendations are mixed; use only when selected for the individual patient and integrate it with the wider pulmonary-care plan.',
    'Do not use incentive spirometry as the sole strategy to prevent or treat pulmonary complications. Follow the patient’s prescribed plan for analgesia, positioning, directed coughing, mobilization and physiotherapy.',
    'Targets, repetitions, frequency, breath-hold instructions and progression must be individualized and reconciled with the exact device instructions and local policy. Do not copy numerical targets or schedules from another institution or generic online video.',
    'Use caution and obtain appropriate clinical review where pneumothorax, unexplained haemoptysis, bullous emphysema, severe pain, altered cognition, neuromuscular weakness or inability to cooperate may affect safety or effectiveness.',
    'Stop the exercise if the patient develops chest pain, worsening dyspnoea, dizziness, desaturation, distress or other deterioration; provide appropriate immediate support and escalate through the local pathway.',
    'A low or unchanged device reading is not a diagnosis and must not delay escalation of clinical deterioration. Do not interpret the device as a diagnostic spirometry test.',
    'This is an educational draft, not authorization to practise independently. Current local scope, competency, clinical plan, manufacturer instructions and qualified review take precedence.'
  ],
  sources: [
    {
      id: 'statpearls-incentive-spirometry-2026',
      title: 'Incentive Spirometer and Inspiratory Muscle Training',
      organization: 'StatPearls Publishing / NCBI Bookshelf',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK572114/',
      accessedAt: '2026-12-14',
      publicationDate: '2026-09-08',
      notes: 'Current clinical overview of device types, technique, patient-specific goals, selected indications, cautions and multimodal postoperative care. It describes a common technique and schedules; Nursepro intentionally does not universalize its numerical target, repetitions or frequency.'
    },
    {
      id: 'aarc-nonpharmacologic-airway-clearance-guideline-2013',
      title: 'AARC Clinical Practice Guideline: Effectiveness of Nonpharmacologic Airway Clearance Therapies in Hospitalized Patients',
      organization: 'American Association for Respiratory Care',
      url: 'https://pubmed.ncbi.nlm.nih.gov/24222709/',
      accessedAt: '2026-12-14',
      publicationDate: '2013',
      notes: 'Guideline states incentive spirometry is not recommended for routine prophylactic use in postoperative patients and recommends early mobility/ambulation. Older guidance; reconcile with current local and specialty guidance and the patient-specific plan. Included to prevent overstating routine benefit.'
    },
    {
      id: 'openstax-respiratory-system-incentive-spirometry-2023',
      title: '18.1 Respiratory System — Incentive Spirometer Patient Education',
      organization: 'OpenStax / Rice University',
      url: 'https://openstax.org/books/clinical-nursing-skills/pages/18-1-respiratory-system',
      accessedAt: '2026-12-14',
      publicationDate: '2023',
      notes: 'Nursing education reference for nurse demonstration, patient return demonstration, individualized goals and adaptation of teaching. Educational content; confirm all details against current device instructions and local practice.'
    },
    {
      id: 'registerednurserern-incentive-spirometry-video-2016',
      title: 'Incentive Spirometry (Spirometer) Demonstration Instruction | Incentive Spirometer Procedure',
      organization: 'RegisteredNurseRN',
      url: 'https://www.youtube.com/watch?v=pZxq6oroGhk',
      accessedAt: '2026-12-14',
      publicationDate: '2016-10-18',
      notes: 'Existing practical video candidate. Full footage, device type, coaching method, target-setting, patient response, captions and rights require editorial/clinical review; external link only.'
    },
    {
      id: 'archer-review-incentive-spirometry-video-2025',
      title: 'Nursing Clinical Skill: Incentive Spirometer',
      organization: 'Archer Review',
      url: 'https://www.youtube.com/watch?v=VhgSgXAdGzk',
      accessedAt: '2026-12-14',
      publicationDate: '2025-02-07',
      notes: 'Existing nursing-skills video candidate focused on postoperative or bed-rest use. Full footage, exact device, patient-specific targets, monitoring, captions and rights require review; external link only.'
    }
  ],
  videoCandidateId: 'registerednurserern-incentive-spirometry-b047',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified adult respiratory or perioperative nursing/respiratory-therapy clinical review.',
      'Reconcile the mixed evidence and the 2013 AARC recommendation against routine prophylactic use with current specialty/local guidance.',
      'Confirm device-type-specific coaching and patient-specific target-setting instructions.',
      'Watch both candidate videos in full; verify clinical applicability, captions and any reuse/embedding rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

 
// B-058: surveillance and documentation of an existing adult short peripheral IV catheter.
procedureDrafts.push({
  id: 'B-058',
  title: 'Assessment and documentation of an adult peripheral IV site',
  level: 'Basic',
  category: 'Medication and basic vascular care',
  summary: 'Adult-focused bedside surveillance of an existing short peripheral IV catheter, including patient symptoms, site and dressing observations, infusion context, escalation and documentation; locked pending clinical review.',
  population: 'Adults aged 18 years and over with an existing short peripheral intravenous catheter in an acute-care or outpatient setting',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To recognize and communicate early signs of peripheral IV catheter complications so that appropriate, timely action can reduce avoidable tissue injury, infection, treatment interruption and patient discomfort.',
  indications: 'Perform surveillance whenever caring for an adult with an existing short peripheral IV catheter, during relevant patient interactions, before use or infusion as required by the local policy, and at the locally specified observation frequency. The assessment applies to a short peripheral IV catheter only; PICCs, midlines, central venous catheters and arterial lines require their own device-specific pathways.',
  equipment: [
    'Access to the patient’s current treatment plan, medication/infusion order and relevant medication or solution information.',
    'Adequate lighting and access to the visible insertion site and surrounding limb without unnecessarily disturbing a secure dressing.',
    'Hand-hygiene supplies and task-appropriate PPE based on standard and transmission-based precautions.',
    'The facility-approved observation chart or electronic record and any locally approved PIVC assessment tool.',
    'Monitoring equipment only when required by the patient’s condition or the local escalation pathway.'
  ],
  steps: [
    'Confirm the patient’s identity using the required identifiers. Explain that you will check the IV site and ask the patient to report pain, burning, stinging, tightness, tenderness, swelling or any change noticed during infusion.',
    'Identify the device as a short peripheral IV catheter and review why it remains in place, the current infusion or medication, the time of the last assessment and any previous site concerns. If the device is a PICC, midline, central line or arterial catheter, stop and use the correct device-specific assessment pathway.',
    'Perform hand hygiene and apply PPE required by the patient’s precautions and local policy. Ensure the patient is comfortable and the limb is supported so the site can be viewed without traction on the catheter or tubing.',
    'Inspect the dressing and visible insertion site. Check whether the dressing is clean, dry, intact, appropriately secure and allows site visibility. Look for redness, swelling, leakage, bleeding, discharge, blistering, skin blanching, dampness, dressing lift or catheter movement. Do not routinely remove an intact transparent or opaque dressing just to inspect underneath; follow the local policy if the site is obscured or there are concerning symptoms.',
    'Ask specifically about pain or tenderness at and around the site, including pain that occurs during an infusion. Where permitted by the facility protocol, gently palpate through the intact dressing for tenderness, warmth, coolness or swelling. Do not press, massage or manipulate the catheter or a suspicious area.',
    'Observe the surrounding vein and limb for tenderness, erythema or a palpable venous cord that may indicate phlebitis; warmth, spreading redness, purulent discharge or systemic symptoms that may indicate infection; and swelling, coolness, blanching, tightness, leakage or altered infusion flow that may indicate infiltration. Consider the possibility of vesicant extravasation whenever the infused agent can cause tissue injury.',
    'Check catheter securement, visible tubing connections, clamps, kinks, tension, pump alarms and the prescribed infusion context. Compare the patient’s symptoms and site appearance with the previous documented assessment. Do not flush the catheter or use a test flush as part of this site-assessment procedure.',
    'If the site is comfortable and there are no concerning findings, maintain the dressing and device according to the current local policy and continue surveillance at the required interval. Remind the patient to report new pain, swelling, wetness, leakage, burning or other changes immediately.',
    'If a complication is suspected, stop or pause the infusion when indicated by the local emergency/infusion pathway and promptly seek clinical review. Identify the exact infusate or medication before deciding what to do with the catheter. For suspected vesicant extravasation, do not automatically remove the catheter: some agent-specific protocols require it to remain temporarily for aspiration and/or antidote administration. Follow the current drug-specific extravasation pathway and obtain urgent help.',
    'For suspected phlebitis, infection, infiltration, occlusion, dislodgement or dressing failure, escalate and follow the locally approved management and removal/replacement pathway. Do not independently flush, remove, re-site, apply a compress or administer an antidote under this assessment procedure unless separately authorized by the relevant protocol and scope.',
    'Reassess the patient and site after any intervention or escalation at the frequency required by the clinical pathway. Document objective site findings, patient-reported symptoms, device and infusion context, time, actions taken, who was notified, advice received, patient response and follow-up plan.'
  ],
  safetyPrecautions: [
    'This procedure is limited to surveillance of an existing adult short peripheral IV catheter. It does not teach insertion, routine access, flushing, dressing replacement, catheter removal, PICC/midline/central-line care or arterial-line assessment.',
    'Never flush a painful, swollen, leaking, resistant or otherwise suspicious catheter to test patency. A flush can worsen tissue injury and is outside the scope of this assessment procedure.',
    'Do not use a single VIP score, phlebitis scale, threshold, observation interval or catheter-replacement schedule as a universal rule. Use only the current locally approved tool and action pathway.',
    'Infiltration of a non-vesicant solution and extravasation of a vesicant medication are not interchangeable. The exact agent determines the immediate response; some extravasation pathways require temporary catheter retention for aspiration or antidote administration.',
    'Do not automatically remove a catheter when extravasation is suspected. Stop/pause the infusion as directed and activate the agent-specific pathway immediately; urgent specialist/pharmacy/medical input may be required.',
    'A transparent dressing may permit visual inspection; do not routinely remove an intact dressing to inspect an asymptomatic site. If there are concerning symptoms beneath an opaque dressing, follow the local policy for safe inspection.',
    'New pain, swelling, coolness, blistering, leakage, spreading erythema, purulent discharge, fever or systemic deterioration requires prompt escalation under the local pathway.',
    'Do not apply warm or cold compresses, elevate the limb as treatment, flush, remove, replace or administer an antidote based solely on this checklist. Those actions depend on the exact complication, infusate, local policy and authorized role.',
    'This is an educational draft, not authorization to practise independently. Current facility policy, device instructions, medication-specific extravasation guidance, professional scope and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'who-pivc-guideline-2024',
      title: 'Guidelines for the prevention of bloodstream infections and other infections associated with the use of intravascular catheters: Part I — Peripheral catheters',
      organization: 'World Health Organization',
      url: 'https://www.who.int/publications/i/item/9789240093829',
      accessedAt: '2026-12-14',
      publicationDate: '2024-05-12',
      notes: 'Global evidence-informed guideline covering insertion, maintenance, access and removal of peripheral catheters across adult, child and neonatal populations and multiple care settings. Use the adult PIVC recommendations and preserve device/population distinctions.'
    },
    {
      id: 'acsqhc-pivc-clinical-care-standard-2024',
      title: 'Management of Peripheral Intravenous Catheters Clinical Care Standard',
      organization: 'Australian Commission on Safety and Quality in Health Care',
      url: 'https://www.safetyandquality.gov.au/standards/clinical-care-standards/management-peripheral-intravenous-catheters',
      accessedAt: '2026-12-14',
      publicationDate: '2024',
      notes: 'Australian national standard covering PIVC monitoring, assessment, maintenance, documentation and removal. It is jurisdiction-specific and does not replace local policy or professional authorization elsewhere.'
    },
    {
      id: 'cdc-intravascular-catheter-infection-prevention-2024',
      title: 'Background Information: Strategies for Prevention of Catheter-Related Infections in Adult and Pediatric Patients',
      organization: 'US Centers for Disease Control and Prevention',
      url: 'https://www.cdc.gov/infection-control/hcp/intravascular-catheter-related-infection/prevention-strategies.html',
      accessedAt: '2026-12-14',
      publicationDate: '2024-01-18',
      notes: 'CDC guidance includes daily site evaluation by palpation through the dressing and visual inspection when transparent dressings are used, and describes phlebitis/infection/malfunction signs. Its recommendations and unresolved replacement questions must not be converted into a universal international schedule.'
    },
    {
      id: 'openrn-iv-therapy-management-2023',
      title: 'Chapter 23 — IV Therapy Management, Nursing Skills 2e',
      organization: 'Open Resources for Nursing / Chippewa Valley Technical College',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK596734/',
      accessedAt: '2026-12-14',
      publicationDate: '2023',
      notes: 'Open educational nursing text covering expected and unexpected PIV site findings, patient-reported discomfort, documentation, infiltration, extravasation, phlebitis and infection. It also includes flushing and intervention examples; those are excluded from B-058 unless separately authorized. CC BY 4.0 except where noted.'
    },
    {
      id: 'nurse-niezl-vip-assessment-video-2023',
      title: 'Visual Infusion Phlebitis (VIP) Assessment Part 1: NMC OSCE',
      organization: 'Nurse Niezl, independent nursing education channel',
      url: 'https://www.youtube.com/watch?v=Ucm0fzlnre4',
      accessedAt: '2026-12-14',
      publicationDate: 'approximately 2023',
      notes: 'Existing practical video candidate focused on visual phlebitis assessment. Adult applicability, exact VIP scale/version, score/action mapping, complete technique, captions and rights require full review. External link only; no universal scoring system is approved.'
    }
  ],
  videoCandidateId: 'nurse-niezl-vip-assessment-b058',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified adult vascular-access/infusion specialist and nursing educator review.',
      'Reconcile the draft with WHO 2024, the current local PIVC pathway and device-specific policy.',
      'Confirm assessment findings and escalation distinctions for infiltration, vesicant extravasation, phlebitis, infection, occlusion and dislodgement.',
      'Confirm that no flushing, removal or treatment step is taught outside the correct separate pathway.',
      'Watch the full Nurse Niezl video; verify adult applicability, VIP scale/version, captions and any reuse/embedding rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});
