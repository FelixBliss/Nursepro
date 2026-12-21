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

 
// B-042: adult inpatient falls assessment using a locally approved pathway.
procedureDrafts.push({
  id: 'B-042',
  title: 'Adult inpatient falls assessment using a locally approved pathway',
  level: 'Basic',
  category: 'Mobility and safety',
  summary: 'Practical adult inpatient falls assessment draft that distinguishes prospective multifactorial assessment from the immediate post-fall response, avoids universal risk scores and routes urgent concerns through local pathways.',
  population: 'Adults aged 18 years and over receiving inpatient care; evidence is strongest for older adults and adults with identified fall-risk factors',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To identify an adult inpatient’s relevant fall-risk factors and immediate safety needs, support individualized prevention planning, and recognize when a separate urgent post-fall or clinical deterioration pathway is required.',
  indications: 'Use when the facility’s current adult inpatient pathway requires a comprehensive falls assessment, including on admission or when clinical status, mobility, cognition or care needs change. After an actual fall, first activate the local immediate post-fall response; the broader falls assessment may then inform reassessment and prevention planning. A risk score alone is not a substitute for clinical assessment.',
  equipment: [
    'The current facility-approved adult inpatient falls assessment pathway and any locally approved assessment form or electronic record.',
    'Access to relevant clinical history, current medication list, mobility plan and previous falls documentation.',
    'Communication aids or interpreter support when required to obtain the patient’s account and preferences.',
    'Hand-hygiene supplies and task-appropriate PPE according to the patient’s precautions.',
    'Monitoring equipment only when indicated by the patient’s condition and the locally approved assessment pathway.'
  ],
  steps: [
    'Confirm the patient’s identity, explain the purpose of the assessment and obtain consent to proceed. Use the current pathway approved for the ward, patient group and jurisdiction; do not substitute an online checklist or a different facility’s risk score.',
    'Clarify why the assessment is being performed: admission or routine pathway review, a change in condition or mobility, or an actual fall/near-fall. If an actual fall has occurred, immediately follow the local post-fall safety and escalation pathway before continuing the broader assessment.',
    'For a patient who has fallen, establish immediate safety and call for appropriate help. Do not move or mobilize the patient if injury, instability, reduced consciousness, severe pain or the local pathway makes movement unsafe. Do not delay urgent escalation to complete the falls form.',
    'Obtain the patient’s account and, where available and appropriate, witness information. Record the circumstances of any previous or recent falls, what the patient was doing, symptoms before or after the event, possible loss of consciousness, injury concerns and any change from their usual function. Distinguish reported information from what you directly observed.',
    'Review relevant clinical factors within your role, including mobility and transfer ability, gait or balance concerns, muscle weakness, pain, dizziness, cognition or acute confusion, vision and hearing, continence/toileting needs, footwear, nutrition/hydration concerns and relevant medical history. Use the appropriate clinician or multidisciplinary service for domains outside your competence.',
    'Review the current medication list for potential fall-risk-increasing medicines and recent changes. Communicate concerns for a structured medication review by the authorized prescriber or pharmacist; do not independently stop, reduce or change prescribed medicines.',
    'Measure blood pressure, including lying/standing measurements, or perform functional/mobility checks only when clinically indicated, safe and authorized by the local pathway. Do not attempt a standing test, gait test or transfer when the patient is unstable, injured or unable to participate safely.',
    'Use the facility-approved assessment framework to organize the findings and identify modifiable and non-modifiable factors. Do not use a numerical prediction score as proof that a person will or will not fall, and do not apply one jurisdiction’s tool or threshold as a universal rule.',
    'Discuss the findings and the patient’s goals, concerns and preferences with the patient. Involve family or care partners only with the patient’s consent or under the applicable legal and local decision-making framework. Identify social, communication, environmental or cultural factors that affect safe care.',
    'Document the assessment promptly and objectively in the approved record, including the reason for assessment, relevant findings, patient/witness statements, risks or needs identified, any actual fall and immediate actions, people notified, referrals and the agreed reassessment plan.',
    'Communicate the findings and any immediate safety actions to the responsible clinician and care team using the local handover method. Reassess when the patient’s condition, mobility, cognition, medicines, environment or care setting changes, and after a further fall as required by the local pathway.'
  ],
  safetyPrecautions: [
    'This draft is not a universal post-fall algorithm, head-injury protocol, syncope work-up, neurological observation chart or imaging decision pathway. Follow the current local protocol and obtain urgent clinical review when injury or deterioration is suspected.',
    'Do not move or mobilize a patient after a fall when injury, instability or the local pathway makes movement unsafe. Do not delay emergency escalation while completing an assessment tool.',
    'Do not use a scored fall-risk prediction tool as a stand-alone prediction of who will fall or as a substitute for comprehensive clinical assessment. Use only a tool or pathway that is currently approved for the named jurisdiction and facility.',
    'Evidence and guideline populations differ. Several major recommendations focus on older adults; do not assume that every age-specific recommendation applies identically to all adults aged 18 years and over.',
    'Do not infer mobility, weight-bearing status, orthostatic testing eligibility, transfer ability or the need for restrictions. Confirm the current authorized plan and seek appropriate clinical or therapy review.',
    'Do not independently change medicines, prescribe mobility restrictions, apply restrictive interventions or order specialist investigations. Refer concerns to the authorized clinician or service.',
    'A normal or incomplete score does not rule out injury, acute illness, delirium, syncope or deterioration. Respond to the patient’s clinical condition and local escalation criteria.',
    'This is an educational draft, not authorization to practise independently. Local scope, current facility pathway, professional standards and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'nice-ng249-falls-guideline-2025',
      title: 'Falls: assessment and prevention in older people and in people 50 and over at higher risk (NG249)',
      organization: 'National Institute for Health and Care Excellence',
      url: 'https://www.nice.org.uk/guidance/ng249/chapter/recommendations',
      accessedAt: '2026-12-14',
      publicationDate: '2025-04-29',
      notes: 'UK guideline recommends comprehensive assessment and management in hospital inpatients and advises against falls prediction tools. Its stated population is adults aged 65 and over and people aged 50–64 with risk factors; do not present it as an all-adult global rule.'
    },
    {
      id: 'ontario-falls-quality-standard-2026',
      title: 'Falls in Adults: Care in All Settings — Quality Standard',
      organization: 'Ontario Health',
      url: 'https://www.ontariohealth.ca/clinical/quality-standards/falls-in-adults',
      accessedAt: '2026-12-14',
      publicationDate: '2026-09-10',
      notes: 'Ontario provincial quality standard covering adults 18+, with emphasis on older adults; includes comprehensive multifactorial assessment and individualized planning. It is not a national Canadian policy.'
    },
    {
      id: 'australian-falls-guidelines-hospitals-2025',
      title: 'Preventing Falls and Harm from Falls in Older People: Best Practice Guidelines for Australian Hospitals',
      organization: 'Australian Commission on Safety and Quality in Health Care',
      url: 'https://www.safetyandquality.gov.au/resources/falls-guidelines-hospitals',
      accessedAt: '2026-12-14',
      publicationDate: '2025',
      notes: 'Australian hospital guidance supports person-centred, tailored prevention for older people. Use as a jurisdictional comparator, not as a universal adult pathway.'
    },
    {
      id: 'world-falls-guidelines-2022',
      title: 'World guidelines for falls prevention and management for older adults: a global initiative',
      organization: 'Global multidisciplinary expert group / Age and Ageing',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9523684/',
      accessedAt: '2026-12-14',
      publicationDate: '2022',
      notes: 'Global consensus includes multifactorial assessment for hospitalized older adults and reassessment after a fall. Older-adult focus; recommendations require local adaptation.'
    },
    {
      id: 'ahrq-fall-tips-acute-care-toolkit',
      title: 'Fall TIPS: A Patient-Centered Fall Prevention Toolkit',
      organization: 'Agency for Healthcare Research and Quality',
      url: 'https://www.ahrq.gov/patient-safety/settings/hospital/fall-tips/index.html',
      accessedAt: '2026-12-14',
      notes: 'US hospital implementation model links assessment, personalized prevention planning and consistent bedside execution. Adapt the workflow and tools to the named local facility.'
    },
    {
      id: 'geriward-falls-bedside-assessment-2019',
      title: 'GeriWard Falls: An Interprofessional Team-Based Curriculum on Falls in the Hospitalized Older Adult',
      organization: 'Journal of the American Geriatrics Society / PubMed Central',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6464557/',
      accessedAt: '2026-12-14',
      publicationDate: '2019',
      notes: 'Educational curriculum supports bedside history, observing transfers/gait when safe and interprofessional communication. Older-adult educational resource, not a universal assessment tool.'
    },
    {
      id: 'cec-post-fall-management-adult-b042',
      title: 'Post Fall Management',
      organization: 'Clinical Excellence Commission, NSW Health',
      url: 'https://www.youtube.com/watch?v=oD6Z1t-ZUzg',
      accessedAt: '2026-12-14',
      notes: 'Existing external video candidate for the post-fall response subsection only. It is not a complete comprehensive falls assessment demonstration; full content, local equivalence, captions and reuse rights require review. External link only.'
    }
  ],
  videoStatus: 'supplementary_post_fall_candidate_only_full_practical_video_not_approved',
  videoCandidateId: 'cec-post-fall-management-adult-b042',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified adult inpatient falls specialist, nursing educator and relevant medical/therapy review.',
      'Confirm local admission, change-in-condition and post-fall assessment pathways for each enabled jurisdiction/facility.',
      'Confirm which domains may be assessed by the intended learner role and when specialist referral is required.',
      'Watch the complete Clinical Excellence Commission video and decide whether the post-fall subsection is clinically equivalent; do not treat it as full-procedure coverage.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-043',
  title: 'Developing and implementing an individualized adult falls-prevention care plan',
  level: 'Basic',
  category: 'Mobility and safety',
  summary: 'Practical adult inpatient skill for translating approved assessment findings into patient-centred interventions, bedside communication, implementation and reassessment; locked pending clinical review.',
  population: 'Adults aged 18 years and over receiving inpatient care; evidence is strongest for older adults and adults with identified fall-risk factors',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To agree, communicate and implement practical interventions that address an individual adult inpatient’s identified fall-risk factors while preserving dignity, autonomy and safe mobility.',
  indications: 'Use after a locally approved falls assessment identifies factors that can be addressed during the admission, or when the patient’s condition, mobility, cognition, medicines or environment changes. The plan must be individualized with the patient and appropriate members of the care team; it is not a generic bundle or a substitute for the authorized mobility and treatment plan.',
  equipment: [
    'The current approved falls assessment findings and individualized care-plan template or electronic record.',
    'The patient’s current mobility/transfer plan and any prescribed walking aid or approved equipment.',
    'Patient-specific communication aids, interpreter support or accessible education materials as required.',
    'Environmental safety resources available in the facility, such as call bell, suitable footwear, lighting and approved mobility aids.',
    'Hand-hygiene supplies and task-appropriate PPE according to the patient’s precautions.'
  ],
  steps: [
    'Review the approved falls assessment, current clinical record and mobility/transfer plan. Confirm which risks are relevant now, which can be modified during the admission and which require referral or further assessment by another professional.',
    'Discuss the findings with the patient in language and a format they can understand. Ask about their goals, concerns, preferred routines, previous strategies, barriers to asking for help and what support they consider acceptable.',
    'With the patient’s consent and where appropriate, involve family or care partners in understanding the plan and reinforcing agreed actions. Respect the patient’s choices and the applicable capacity, consent and privacy requirements.',
    'Prioritize the patient-specific factors that need action. Link every proposed intervention to an identified need; do not select actions solely because a score, coloured sign or generic ward bundle recommends them.',
    'Agree the mobility and transfer support that is already authorized for the patient. Confirm weight-bearing status, assistance level and approved aids with the responsible clinician or therapy plan. Do not independently impose bed rest, restrict mobility or change transfer instructions.',
    'Select practical actions that match the identified risks and the patient’s preferences. Depending on the individual plan, these may include keeping the call bell and personal items within reach, demonstrating how to request assistance, agreeing a toileting support plan, ensuring prescribed mobility aids are available, improving lighting or removing environmental obstacles, checking appropriate footwear, and arranging review by physiotherapy, occupational therapy, pharmacy or another service when indicated.',
    'Provide tailored education about moving safely in the ward, using unfamiliar bed controls or call bells, asking for help when needed and reporting new dizziness, weakness, confusion, pain or mobility changes. Use teach-back or demonstration to check understanding without blaming or frightening the patient.',
    'Record each agreed action clearly, including the specific need it addresses, who is responsible for implementing it, when it should occur, what equipment or referral is required and what change should trigger reassessment. Do not document an intervention as completed when it is only planned.',
    'Communicate the individualized plan during bedside handover and with relevant team members. Confirm that required equipment, referrals and staff support are actually available; escalate barriers that prevent the agreed plan from being delivered.',
    'Check during routine care that interventions remain suitable and are being implemented. Reassess with the patient when their condition, mobility, cognition, medication, continence, environment or care setting changes, and after any further fall or near-fall. Update the plan and hand over changes.'
  ],
  safetyPrecautions: [
    'Do not use one universal falls-prevention bundle. Every intervention must be linked to the patient’s assessed needs, goals, current clinical condition and local pathway.',
    'Do not prescribe blanket bed rest, unnecessary mobility restriction, bed rails, alarms, constant observation, coloured signs or wristbands as automatic solutions. Restrictive interventions require separate legal, clinical and facility governance.',
    'Do not independently change medicines, prescribe mobility restrictions, change weight-bearing status or select a new walking aid. Refer concerns to the authorized prescriber, pharmacist, physiotherapist, occupational therapist or responsible clinician.',
    'Preserve the patient’s dignity, independence, cultural preferences, informed choice and safe activity. Involve family or care partners only with consent or under the applicable decision-making framework.',
    'Do not assume that the same intervention is appropriate for all adults, older adults, people with disabilities, people with delirium or people receiving palliative care. Specialist needs require the relevant pathway.',
    'A planned intervention is not complete until it is available, communicated and implemented. Escalate staffing, equipment or environmental barriers that make the plan unworkable.',
    'Reassess after changes in condition or another fall. A care plan must not remain unchanged when the patient’s needs or environment have changed.',
    'This is an educational draft, not authorization to practise independently. Current local policy, professional scope, authorized mobility plan and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'nice-ng249-falls-guideline-2025',
      title: 'Falls: assessment and prevention in older people and in people 50 and over at higher risk (NG249)',
      organization: 'National Institute for Health and Care Excellence',
      url: 'https://www.nice.org.uk/guidance/ng249/chapter/recommendations',
      accessedAt: '2026-12-14',
      publicationDate: '2025-04-29',
      notes: 'UK guideline supports comprehensive hospital inpatient assessment and individually tailored inpatient interventions and education. Its population is age- and risk-defined; do not treat as a universal all-adult global rule.'
    },
    {
      id: 'ontario-falls-quality-standard-2026',
      title: 'Falls in Adults: Care in All Settings — Quality Standard',
      organization: 'Ontario Health',
      url: 'https://www.ontariohealth.ca/clinical/quality-standards/falls-in-adults',
      accessedAt: '2026-12-14',
      publicationDate: '2026-09-10',
      notes: 'Ontario provincial standard for adults, with emphasis on older adults; supports collaborative individualized care plans, tailored interventions and medication review. Not a national Canadian policy.'
    },
    {
      id: 'australian-falls-guidelines-hospitals-2025',
      title: 'Preventing Falls and Harm from Falls in Older People: Best Practice Guidelines for Australian Hospitals',
      organization: 'Australian Commission on Safety and Quality in Health Care',
      url: 'https://www.safetyandquality.gov.au/resources/falls-guidelines-hospitals',
      accessedAt: '2026-12-14',
      publicationDate: '2025',
      notes: 'Australian hospital guideline supports person-centred and tailored interventions for older adults. Use as a jurisdictional comparator, not as a universal care bundle.'
    },
    {
      id: 'world-falls-guidelines-2022',
      title: 'World guidelines for falls prevention and management for older adults: a global initiative',
      organization: 'Global multidisciplinary expert group / Age and Ageing',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9523684/',
      accessedAt: '2026-12-14',
      publicationDate: '2022',
      notes: 'Global consensus on multifactorial assessment and individualized falls prevention in older adults. Older-adult focus; adapt to local population and policy.'
    },
    {
      id: 'ahrq-fall-tips-acute-care-toolkit',
      title: 'Fall TIPS: A Patient-Centered Fall Prevention Toolkit',
      organization: 'Agency for Healthcare Research and Quality',
      url: 'https://www.ahrq.gov/patient-safety/settings/hospital/fall-tips/index.html',
      accessedAt: '2026-12-14',
      notes: 'US hospital model linking assessment, personalized prevention planning and consistent bedside execution. Supports patient-specific communication, not a universal risk score or intervention bundle.'
    },
    {
      id: 'nurse-led-acute-care-falls-review-2025',
      title: 'Nurse-led fall prevention programs in acute care settings: An integrative review',
      organization: 'Peer-reviewed open-access review / PubMed Central',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12615328/',
      accessedAt: '2026-12-14',
      publicationDate: '2025',
      notes: 'Acute-care review emphasizes individualized nursing assessment, tailored plans, patient education and multidisciplinary work. Review limitations and study heterogeneity before adopting any intervention.'
    }
  ],
  videoStatus: 'no_equivalent_bedside_practical_video_original_ward_simulation_required',
  supplementaryResourceId: 'ahrq-fall-tips-care-planning-b043',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified adult inpatient falls specialist, nursing educator and relevant medical/therapy review.',
      'Confirm local intervention options, scope, delegation, mobility plans and restrictive-intervention safeguards.',
      'Confirm the plan can be implemented with the actual ward resources and staffing model.',
      'Do not map the AHRQ webinar as a practical bedside demonstration; produce and review a Nursepro ward simulation using the approved production brief.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

 
// B-054: prescribed otic drops only; irrigation and wick insertion are separate skills.
procedureDrafts.push({
  id: 'B-054',
  title: 'Administration of prescribed otic medication drops to an adult',
  level: 'Basic',
  category: 'Medication and basic vascular care',
  summary: 'Adult-focused practical procedure for administering prescribed ear drops to the correct ear, with medication checks, product-specific precautions and safe handling; locked pending clinical review.',
  population: 'Adults aged 18 years and over prescribed otic medication drops',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To administer a prescribed otic medication to the specified ear using a clean technique and the exact product instructions, supporting safe localized treatment and reducing medication error or contamination.',
  indications: 'Use only when a current prescription or authorized medication protocol specifies an otic preparation, the correct ear, dose and timing. Confirm that the product is suitable for the patient’s ear condition and any known tympanic-membrane, tympanostomy-tube or postoperative status. Clarify uncertain ear status or product suitability before administration.',
  equipment: [
    'The prescribed otic medication in its original labelled container and current medication administration record.',
    'The product information and any facility-approved otic medication procedure.',
    'Clean gloves and any additional PPE required by standard or transmission-based precautions.',
    'Clean gauze or tissue for wiping excess medication from the external ear only.',
    'Hand-hygiene supplies and the approved documentation/eMAR system.'
  ],
  steps: [
    'Verify the current prescription and medication record. Apply medication-administration rights and identify the patient with the required identifiers. Confirm the medication, otic route, correct ear (right, left or both as prescribed), dose/number of drops, timing, expiry, formulation and any product-specific instructions.',
    'Ask about medication or component allergies and confirm relevant ear history, including known or suspected tympanic-membrane perforation, tympanostomy tubes, previous ear surgery, recent ear trauma, discharge, marked pain or a change in hearing. If the ear status is uncertain or the product may be unsuitable, withhold and clarify with the prescriber/pharmacist before administration.',
    'Explain the medication and procedure, confirm consent and preserve privacy. Ask the patient to report pain, dizziness, burning, rash, hearing change or other unexpected symptoms during or after administration.',
    'Check the medication label, container integrity, solution appearance and product information. Prepare the prescribed dose without contaminating the dropper. Allow the medication to reach room temperature only as directed by the product information; do not microwave it or use uncontrolled hot water.',
    'Perform hand hygiene and apply clean gloves and any additional PPE required by local precautions. Position the patient sitting with the head tilted so the treated ear faces upward, or side-lying with the treated ear uppermost, as tolerated and consistent with the product instructions.',
    'Observe the external ear for visible discharge, skin irritation or other changes that may affect safe administration. Do not perform diagnostic otoscopy, ear irrigation, foreign-body removal or other ear procedures as part of this skill unless separately trained and authorized.',
    'For an adult, gently draw the auricle upward and backward only when appropriate for the patient’s anatomy and consistent with the product instructions and local policy. Do not force the ear or manipulate it when trauma, surgery, severe pain or another condition makes this unsafe; seek clinical clarification.',
    'Hold the dropper above the ear canal without touching the dropper tip to the ear, skin, hair, fingers or any surface. Instil only the prescribed number of drops into the specified ear, taking care not to contaminate the container or exceed the prescribed dose.',
    'Ask the patient to maintain the position for the period stated in the product instructions or local medication protocol. Do not impose a universal retention time. Apply gentle pressure to the tragus only if the specific product instructions and local procedure direct it and the patient has no relevant contraindication or pain.',
    'Wipe excess medication from the outer ear with clean gauze or tissue. Do not insert cotton buds, swabs or packing into the ear canal and do not irrigate the ear. Refit a hearing aid only when appropriate under the product instructions and care plan.',
    'Dispose of used materials, remove gloves safely and perform hand hygiene. Observe the patient for immediate intolerance or an unexpected reaction, and escalate new severe pain, vertigo, rash, swelling, hearing change or other concerning symptoms according to the local pathway.',
    'Document the medication, dose, route, correct ear, date/time, relevant checks, patient tolerance/response, any omitted or withheld dose, clarification obtained and any adverse reaction or escalation in the medication record and clinical notes.'
  ],
  safetyPrecautions: [
    'This procedure covers prescribed otic drops only. It does not cover ear irrigation, ear-wick insertion, foreign-body removal, diagnostic otoscopy, suction, independent prescribing or treatment of an undiagnosed ear condition.',
    'The tympanic membrane may be perforated or non-intact, tympanostomy tubes may be present, or prior surgery/trauma may alter product suitability. Some preparations are not appropriate in these circumstances. Confirm the exact medicine’s current product information and obtain prescriber/pharmacist or specialist advice when uncertain.',
    'Never assume that all ear drops have the same contraindications, warming method, dose, number of drops, positioning or retention time. Follow the exact prescription, product instructions and local policy.',
    'Use the otic route only. Check the label carefully to avoid wrong-route administration, including confusion between otic and ophthalmic preparations.',
    'Do not touch the dropper tip to the ear or another surface. Do not share multi-dose containers between patients unless the product and infection-prevention policy explicitly allow the practice.',
    'Do not force auricle movement when the patient has pain, trauma, altered anatomy or a relevant surgical history. Clarify technique and suitability before proceeding.',
    'Do not insert cotton buds, swabs or cotton packing into the ear canal and do not perform irrigation under this procedure.',
    'Stop and seek clinical review if administration causes severe pain, vertigo, sudden hearing change, allergic reaction or other unexpected deterioration.',
    'This is an educational draft, not authorization to practise independently. Current prescription, product information, professional scope, local medication policy and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'openrn-ear-medication-administration-2023',
      title: 'Chapter 16 — Administration of Medications Via Other Routes, Nursing Skills 2e',
      organization: 'WisTech Open / Open Resources for Nursing',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK596720/',
      accessedAt: '2026-12-14',
      publicationDate: '2023',
      notes: 'Open educational nursing text covering prescribed otic drops, adult/paediatric auricle handling, contamination prevention, positioning, tolerance and documentation. Ear irrigation and wick placement are separate skills and excluded from B-054. CC BY 4.0 except where noted.'
    },
    {
      id: 'openstax-administering-ear-medications-2023',
      title: '14.2 Administering Ear Medications — Clinical Nursing Skills',
      organization: 'OpenStax / Rice University',
      url: 'https://openstax.org/books/clinical-nursing-skills/pages/14-2-administering-ear-medications',
      accessedAt: '2026-12-14',
      publicationDate: '2023',
      notes: 'Nursing education reference for otic medication administration, adult versus paediatric technique and product-related precautions. CC BY-NC-SA 4.0; do not assume commercial reuse permission.'
    },
    {
      id: 'openrn-ear-drops-administration-video-cc-by-2021',
      title: 'Nursing Skills Demonstrations: Ear Drops Administration',
      organization: 'WisTech Open / Chippewa Valley Technical College — Open RN Project',
      url: 'https://www.youtube.com/watch?v=3fxgxiJQIa0',
      accessedAt: '2026-12-14',
      publicationDate: '2021-11-11',
      notes: 'Publisher description explicitly states CC BY 4.0 and supplies attribution. Full video review, adult applicability, technique, accessibility and any third-party exclusions remain outstanding; licence permission does not establish clinical approval.'
    }
  ],
  videoCandidateId: 'openrn-ear-drops-administration-b054',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified nursing educator and pharmacist/ENT clinician review as appropriate.',
      'Confirm adult-specific auricle handling and exact product-specific precautions.',
      'Verify current product information for perforated tympanic membrane, tympanostomy tubes, previous surgery and other ear conditions.',
      'Watch the complete Open RN video; verify adult applicability, captions/accessibility and any third-party elements.',
      'Preserve the stated CC BY 4.0 attribution if reuse is approved; confirm licence scope before remixing or embedding.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

 
// B-049: standard diagnostic 12-lead ECG acquisition only; no waveform interpretation.
procedureDrafts.push({
  id: 'B-049',
  title: 'Acquisition of a standard adult 12-lead ECG',
  level: 'Basic',
  category: 'Respiratory and basic diagnostics',
  summary: 'Adult-focused practical acquisition of a standard diagnostic 12-lead ECG, including anatomical electrode placement, signal capture, quality check, correct record association and communication; locked pending clinical review.',
  population: 'Adults aged 18 years and over requiring an authorized standard diagnostic 12-lead ECG',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To obtain and correctly associate a technically adequate standard 12-lead electrocardiogram for review by an appropriately qualified clinician.',
  indications: 'Perform when a standard diagnostic 12-lead ECG has been requested or is authorized by the applicable emergency/clinical pathway. The acquisition process does not include interpretation, diagnosis, treatment decisions, continuous telemetry, exercise ECG or modified right-sided/posterior lead recordings.',
  equipment: [
    'A functioning 12-lead ECG machine with the correct patient-record workflow and manufacturer instructions.',
    'The machine-compatible 10-electrode set and labelled lead wires.',
    'Approved skin-preparation supplies and replacement electrodes if needed.',
    'A bed or examination couch that permits safe, comfortable positioning and access to the chest and limbs.',
    'Hand-hygiene supplies, task-appropriate PPE and the approved electronic/printed ECG record.'
  ],
  steps: [
    'Confirm the ECG request or authorized pathway, the reason for recording and the required urgency. Identify the patient using the required identifiers and verify the ECG machine’s patient-record details before acquisition.',
    'Explain the procedure, answer questions, obtain consent according to local policy and protect privacy. Expose only the areas needed for accurate electrode placement and offer appropriate support/chaperoning in line with facility policy.',
    'Position the patient supine and relaxed when tolerated and clinically appropriate. If another position is necessary, follow the local procedure and record the patient’s position because it can affect the tracing.',
    'Perform hand hygiene and apply task-appropriate PPE. Check that the ECG machine, cable, connectors, electrodes, power/battery and recording paper or digital capture system are ready and compatible. Identify lead wires by their printed labels and the machine reference; do not rely on colour alone.',
    'Prepare the skin using the facility-approved method. Ensure electrode sites are clean and dry; manage perspiration or excessive hair only with approved methods that protect skin integrity. Do not shave or abrade fragile or damaged skin unless the local procedure specifically authorizes an appropriate method.',
    'Place the limb electrodes at the standard approved limb sites using the facility’s current diagnostic 12-lead placement reference. Do not substitute torso positions used for continuous monitoring. If a limb cannot be used or an approved alternative position is required, follow the local modified-placement protocol and ensure the variation is recorded.',
    'Locate the chest landmarks and place the precordial electrodes using the current facility/device reference: V1 at the fourth intercostal space at the right sternal border; V2 at the fourth intercostal space at the left sternal border; V4 at the fifth intercostal space at the left midclavicular line; V3 midway between V2 and V4; V5 at the left anterior axillary line level with V4; and V6 at the left midaxillary line level with V4. Use anatomical landmarks rather than visual estimates.',
    'Connect each lead wire to its matching electrode by the printed lead label. Check that all electrodes adhere securely, cables are not pulling on the skin and the connections match the machine display. Follow the device instructions for any patient-specific or equipment-specific variation.',
    'Ask the patient to remain still and relaxed, avoid talking and breathe normally while the tracing is recorded. Acquire the standard 12-lead tracing using the machine’s approved recording workflow. Do not delay urgent clinical assessment or treatment solely to complete a routine recording.',
    'Review the tracing only for technical completeness and recording quality within your role. Check for disconnected leads, excessive movement artefact, baseline instability or an incomplete recording. Correct technical causes and repeat the acquisition when appropriate under local policy. Do not interpret waveforms or use automated machine statements as a diagnosis.',
    'Verify the patient identifiers, date/time, indication and any required symptoms, position or modified electrode placement on the saved tracing. Save or transmit it to the correct patient record using the approved system and confirm that the transmission/storage succeeded.',
    'Remove the electrodes, check the skin for irritation or discomfort, assist the patient to dress and return to a comfortable position, dispose of used materials safely and perform hand hygiene. Document the acquisition, technical limitations, any repeat or modified placement and the destination of the tracing.',
    'Communicate urgent symptoms, clinical deterioration or technical inability to obtain an adequate tracing promptly through the local escalation pathway. The person acquiring the ECG must not delay escalation while attempting repeated recordings or independently interpret the tracing.'
  ],
  safetyPrecautions: [
    'This procedure covers standard adult diagnostic 12-lead ECG acquisition only. It does not include interpretation, diagnosis, telemetry, exercise/stress testing, Holter monitoring or modified right-sided/posterior lead recordings.',
    'Correct anatomical electrode placement is essential. Use the current facility placement chart and device instructions; do not substitute torso-monitoring electrode positions for standard diagnostic limb placement.',
    'AHA and IEC lead-wire colour conventions differ. Verify the printed lead labels and actual machine reference rather than memorizing or assuming a universal colour code.',
    'Do not estimate chest landmarks by eye. Use anatomical landmarks and seek assistance if the intercostal spaces or midclavicular/axillary lines cannot be identified reliably.',
    'Protect dignity and skin integrity. Adapt positioning and skin preparation to the patient’s condition, wounds, dressings, breast tissue, mobility limitations and fragile skin using the approved local method.',
    'Any modified electrode placement must be authorized under local policy and clearly identified on the tracing/record. Do not silently compare a modified tracing with a standard-placement recording.',
    'Do not interpret the ECG, diagnose a rhythm or condition, or treat an automated machine interpretation as a substitute for qualified clinical review.',
    'Do not delay emergency assessment or treatment to complete a routine ECG. Escalate urgent symptoms or deterioration through the local pathway.',
    'This is an educational draft, not authorization to practise independently. Current professional scope, local acquisition standard, ECG machine instructions and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'nursing-standard-12lead-ecg-2025',
      title: 'How to accurately record a 12-lead ECG',
      organization: 'Nursing Standard',
      url: 'https://pubmed.ncbi.nlm.nih.gov/40583460/',
      accessedAt: '2026-12-14',
      publicationDate: '2025',
      notes: 'Nursing practical article on 12-lead acquisition, anatomical electrode placement and common recording errors. Confirm the full text and current local ECG machine policy.'
    },
    {
      id: 'uhb-nhs-ecg-recording-training-2025',
      title: 'Electrocardiogram Recording — Clinical Skills and Simulation',
      organization: 'University Hospitals Birmingham NHS Foundation Trust',
      url: 'https://education.uhb.nhs.uk/education/clinical-education/clinical-skills-and-simulation/clinical-skills/electrocardiogram-recording/',
      accessedAt: '2026-12-14',
      publicationDate: '2025-07-08',
      notes: 'Trust training outcomes include pre-checks, privacy/dignity, limb and chest electrode placement using anatomical landmarks and recording information. UK institutional training model, not a universal protocol.'
    },
    {
      id: 'openrn-ecg-recording-skill-2023',
      title: 'Nursing Skills 2e — Chapter 7: Obtain a 12-Lead Electrocardiogram',
      organization: 'Open RN / Chippewa Valley Technical College',
      url: 'https://www.ncbi.nlm.nih.gov/books/NBK594493/',
      accessedAt: '2026-12-14',
      publicationDate: '2023',
      notes: 'Open educational nursing skill with instructor demonstration, acquisition, quality-check and documentation context. Confirm the complete video and current local placement standard. CC BY 4.0 except where noted.'
    },
    {
      id: 'scst-recording-12-lead-ecg-consensus-2014',
      title: 'Clinical Guidelines by Consensus: Recording a 12-Lead Electrocardiogram',
      organization: 'Society for Cardiological Science and Technology',
      url: 'https://www.bmj.com/sites/default/files/response_attachments/2016/09/CAC_SCST_Recording_a_12-lead_ECG_final_version_2014_CS2v2.0.pdf',
      accessedAt: '2026-12-14',
      publicationDate: '2014',
      notes: 'Technical consensus guidance for identity, consent, privacy, preparation, anatomical electrode placement, recording quality and documentation. Older technical comparator; verify against current local policy and device IFU.'
    },
    {
      id: 'aha-ecg-standardization-electrode-placement-2007',
      title: 'Recommendations for the Standardization and Interpretation of the Electrocardiogram: Part I — The Electrocardiogram and Its Technology',
      organization: 'American Heart Association / American College of Cardiology Foundation / Heart Rhythm Society',
      url: 'https://www.jacc.org/doi/10.1016/j.jacc.2007.01.024',
      accessedAt: '2026-12-14',
      publicationDate: '2007',
      notes: 'Technical background on lead systems and the effect of electrode-placement variability. Older statement; not a substitute for current local standards or the exact machine IFU.'
    },
    {
      id: 'wistech-12lead-ecg-b049',
      title: 'Obtaining a 12-Lead ECG — Instructor Demonstration',
      organization: 'WisTech Open / Chippewa Valley Technical College',
      url: 'https://www.youtube.com/watch?v=Ud6nr-hxA80',
      accessedAt: '2026-12-14',
      notes: 'Existing instructor demonstration cited by Open RN as CC BY 4.0. Full footage, adult applicability, electrode placement, accessibility and any third-party exclusions require review; retain required attribution if reuse is approved.'
    },
    {
      id: 'leveluprn-12lead-electrode-b049',
      title: 'Applying Electrodes for a 12-Lead EKG',
      organization: 'Level Up RN',
      url: 'https://leveluprn.com/blogs/clinical-nursing-skills/19-applying-electrodes-for-a-12-lead-ekg',
      accessedAt: '2026-12-14',
      publicationDate: '2025-09',
      notes: 'Practical electrode-placement candidate. Full video review and comparison with the target facility placement reference required; no reuse rights inferred.'
    },
    {
      id: 'foamfrat-12lead-ecg-b049',
      title: 'How to Acquire a Clean 12-Lead ECG',
      organization: 'FOAMfrat',
      url: 'https://www.youtube.com/watch?v=nUFijcs6oU0',
      accessedAt: '2026-12-14',
      notes: 'Practical placement and artefact-reduction candidate. Validate the complete technique against the facility standard; no reuse rights inferred.'
    }
  ],
  videoCandidateId: 'wistech-12lead-ecg-b049',
  additionalVideoCandidateIds: ['leveluprn-12lead-electrode-b049', 'foamfrat-12lead-ecg-b049'],
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified ECG educator/cardiac clinician review of the exact adult electrode landmarks and local machine workflow.',
      'Confirm the current AHA or IEC lead-wire convention used by each enabled facility and ensure the app teaches label verification rather than a universal colour scheme.',
      'Confirm standard diagnostic limb placement and any local exceptions; do not substitute torso-monitoring placement.',
      'Watch all candidate videos in full and compare every placement detail with the target facility standard.',
      'Verify captions/accessibility, CC BY attribution for the Open RN video and rights for any third-party elements.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

 
// B-050: spontaneous expectorated sputum only; induced and artificial-airway samples are separate pathways.
procedureDrafts.push({
  id: 'B-050',
  title: 'Collection of an adult expectorated sputum specimen',
  level: 'Basic',
  category: 'Respiratory and basic diagnostics',
  summary: 'Adult-focused bedside collection of a spontaneously expectorated sputum specimen using the receiving laboratory’s assay-specific requirements and infection-prevention pathway; locked pending clinical review.',
  population: 'Adults aged 18 years and over who can spontaneously expectorate a sputum specimen',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To obtain a correctly identified, uncontaminated expectorated lower-respiratory specimen for the laboratory test requested by the responsible clinician.',
  indications: 'Use when a clinician or approved pathway requests an expectorated sputum specimen and the patient can produce one spontaneously. Confirm the exact assay and receiving laboratory requirements before collection. This procedure does not cover induced sputum, tracheal aspirate, bronchoalveolar lavage or other specimens obtained through an artificial airway or invasive procedure.',
  equipment: [
    'The exact laboratory-approved sterile, leak-proof sputum container with a secure screw cap.',
    'The current laboratory request and specimen-collection instructions for the requested assay.',
    'Patient-identification labels and the approved specimen transport bag with separate paperwork compartment where required.',
    'Hand-hygiene supplies and PPE specified by the patient’s infection-prevention/isolation pathway, including a fit-tested respirator when required.',
    'Access to the facility-designated collection location with ventilation and environmental controls appropriate to the suspected infection.'
  ],
  steps: [
    'Confirm the specimen request, exact assay and receiving laboratory. Check the laboratory’s current instructions for specimen type, container, any required volume or number of samples, collection timing, patient preparation, storage and transport. Do not use a generic sputum checklist in place of the assay-specific requirements.',
    'Identify the patient using the required identifiers. Explain why the specimen is needed and how to produce sputum from the chest rather than saliva. Confirm the patient can understand and physically perform spontaneous expectoration; if not, contact the responsible clinician for an appropriate alternative pathway.',
    'Check whether tuberculosis or another transmissible respiratory infection is suspected and apply the current local infection-prevention pathway before collection. Use the designated collection location and required ventilation/airborne precautions. Do not collect a potentially infectious sputum sample in a shared patient area when the local pathway requires a designated room or outdoor collection area.',
    'Perform hand hygiene and put on the PPE required by the local risk assessment and isolation policy. For suspected or confirmed airborne infection, use the required fit-tested respiratory protection and other specified controls. Do not substitute a surgical mask for a required respirator.',
    'Prepare the correct sterile, leak-proof container. Check that it is intact, within expiry if applicable and labelled or ready for bedside labelling according to local policy. Explain that the inside of the container and the inside of its lid must not be touched.',
    'Position the patient upright in the designated collection location, as tolerated. If the receiving laboratory instructions direct a plain-water mouth rinse, assist the patient to do this and spit out the rinse before collection. Do not use antiseptic mouthwash or add water to the specimen unless the exact laboratory method instructs otherwise.',
    'Ask the patient to take several slow deep breaths and then cough deeply from the chest to bring up sputum. Ask them to expectorate directly into the container without touching the inside rim or lid. The specimen should be sputum from the lower respiratory tract, not saliva or nasal/oral secretions.',
    'Collect only the specimen type and amount requested by the receiving laboratory. Do not invent a universal volume, number of samples, timing or repeat schedule. If the patient produces only saliva, cannot expectorate or becomes distressed, stop and seek advice rather than repeatedly forcing the attempt.',
    'Close the container securely without contaminating the outside or the lid interior. If the outside is visibly contaminated, follow the local spill/cleaning procedure while maintaining PPE. Label the specimen at the bedside immediately after collection according to policy, verifying patient identifiers, specimen type, collection date/time and collector details.',
    'Place the container in the approved leak-proof specimen bag and keep the request form separate from the specimen compartment. Maintain any required containment and transport conditions, then send it promptly to the receiving laboratory within the assay-specific time and temperature requirements.',
    'Remove PPE safely, perform hand hygiene and clean the collection area according to the infection-prevention pathway. Document the specimen type, assay, collection date/time, patient tolerance, any difficulty or deviation, infection-control measures and dispatch/transport details.',
    'If the patient cannot produce a suitable specimen, the sample is contaminated or collection cannot be completed safely, notify the responsible clinician and laboratory. Do not independently induce sputum, perform suctioning or obtain a tracheal specimen under this procedure.'
  ],
  safetyPrecautions: [
    'This procedure is limited to spontaneous expectoration of sputum by an adult. It does not cover induced sputum, bronchoscopy, tracheal aspirate, endotracheal/tracheostomy suction specimens or other invasive/artificial-airway collection.',
    'Follow the receiving laboratory’s assay-specific instructions for container, specimen amount, number of samples, timing, preparation, storage and transport. These requirements differ by test and jurisdiction; do not hard-code universal values.',
    'Sputum is not saliva. A saliva-only or visibly unsuitable sample may be rejected or provide misleading results. Do not add water or other fluid to the specimen.',
    'Suspected tuberculosis or another airborne infection requires the current local respiratory infection-control pathway, designated collection location, ventilation and appropriate respiratory protection. Do not expose other patients, visitors or staff by collecting in an unsuitable shared area.',
    'Do not substitute a surgical mask for a fit-tested respirator when the local airborne-precaution pathway requires a respirator. Follow fit-testing, seal-check and PPE policies.',
    'Do not force repeated coughing or continue if the patient becomes breathless, dizzy, distressed or clinically worse. Seek clinical review and an appropriate alternative specimen pathway.',
    'Do not induce sputum using nebulized saline, medication or other methods under this procedure. Induced sputum requires a separate order, trained staff, dedicated environment and approved protocol.',
    'Maintain specimen identity and containment throughout collection, labelling, packaging and transport. Do not leave an unlabelled specimen or place paperwork inside the specimen compartment.',
    'This is an educational draft, not authorization to practise independently. Current laboratory SOP, national infection-control/TB guidance, facility policy, professional scope and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'who-afro-ipc-guideline-sputum-2023',
      title: 'Infection Prevention and Control Guideline, Third Edition — sputum specimen collection',
      organization: 'World Health Organization Regional Office for Africa',
      url: 'https://www.afro.who.int/sites/default/files/2024-03/IPC%20Guideline%203rd%20edition_final_31%20Oct%202023.pdf',
      accessedAt: '2026-12-14',
      publicationDate: '2023',
      notes: 'Regional IPC guideline with sputum collection, labelling and transport principles. Distinguish spontaneous expectoration from induced sputum and confirm adoption in the applicable national TB/laboratory programme.'
    },
    {
      id: 'msf-tb-respiratory-specimen-guidance-2023',
      title: 'Collection, storage, and shipment of respiratory specimens',
      organization: 'Médecins Sans Frontières',
      url: 'https://medicalguidelines.msf.org/en/viewport/TUB/english/appendix-3-sputum-specimen-collection-storage-and-shipment-20323709.html',
      accessedAt: '2026-12-14',
      publicationDate: '2023-09',
      notes: 'TB-focused respiratory specimen guidance covering respiratory protection, containers, labelling, storage and shipment. Apply the local national TB programme and receiving laboratory SOP.'
    },
    {
      id: 'johns-hopkins-microbiology-specimen-manual-2024',
      title: 'Specimen Collection Guidelines',
      organization: 'Johns Hopkins Medical Microbiology',
      url: 'https://pathology.jhu.edu/build/assets/department/files/Specimen-Collection-Guidelines-new.pdf',
      accessedAt: '2026-12-14',
      publicationDate: '2024-11',
      notes: 'Institutional laboratory manual with sputum adequacy and transport examples, including TB-specific handling. It is not a universal or national protocol.'
    },
    {
      id: 'ghana-moh-national-ipc-policy-2015-specimens',
      title: 'National Policy and Guidelines for Infection Prevention and Control in Health Care Settings',
      organization: 'Ghana Ministry of Health',
      url: 'https://ghs.gov.gh/wp-content/uploads/2022/10/IPC-Policy-and-Guidelines-FINAL-15517-1.pdf',
      accessedAt: '2026-12-14',
      publicationDate: '2015',
      notes: 'Ghana-specific IPC policy includes microbiology specimen collection and sputum collection environment, container and transport principles. Dated source; verify current Ghana TB and laboratory SOPs before local activation.'
    },
    {
      id: 'cdc-npin-sputum-collection-b050',
      title: 'Collecting Your Sputum Sample',
      organization: 'County of San Diego Health and Human Services Agency / CDC National Prevention Information Network',
      url: 'https://npin.cdc.gov/publication/collecting-your-sputum-sample-video',
      accessedAt: '2026-12-14',
      notes: 'Patient-facing TB sputum collection video. Supplementary education only, not a professional nursing skills demonstration; verify current assay, local laboratory requirements, respiratory precautions and accessibility.'
    },
    {
      id: 'cdc-npin-good-sputum-b050',
      title: 'Good Sputum, Correct Diagnosis — Sputum Collection',
      organization: 'In Tune For Life / CDC National Prevention Information Network',
      url: 'https://npin.cdc.gov/publication/good-sputum-correct-diagnosis-sputum-collection-0',
      accessedAt: '2026-12-14',
      notes: 'Patient-facing animated TB sputum collection resource. Supplementary education only; it is not a hands-on professional competency demonstration.'
    }
  ],
  videoStatus: 'patient_education_only_no_professional_practical_video_selected',
  supplementaryVideoCandidateIds: ['cdc-npin-sputum-collection-b050', 'cdc-npin-good-sputum-b050'],
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified adult respiratory/IPC nurse and laboratory microbiology review.',
      'Confirm assay-specific container, specimen amount, sample number, timing, storage and transport requirements for each enabled jurisdiction.',
      'Confirm local airborne infection precautions, designated collection location, ventilation and respiratory protection requirements.',
      'Watch both patient-facing videos in full and verify language/accessibility; do not treat them as nurse competency demonstrations.',
      'Produce a Nursepro practical bedside simulation showing safe spontaneous sputum collection, infection prevention, labelling and transport after jurisdictional review.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

 
// B-048: adult peak expiratory flow measurement only; no diagnosis or action-plan changes.
procedureDrafts.push({
  id: 'B-048',
  title: 'Measurement and recording of adult peak expiratory flow',
  level: 'Basic',
  category: 'Respiratory and basic diagnostics',
  summary: 'Adult-focused practical measurement of peak expiratory flow using the patient’s approved meter and respiratory action plan, with technique, quality and documentation safeguards; locked pending clinical review.',
  population: 'Adults aged 18 years and over for whom peak expiratory flow measurement is indicated in an approved respiratory/asthma care pathway',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To obtain and document an effort-dependent peak expiratory flow measurement using the correct meter and patient-specific clinical context, supporting review through the authorized respiratory pathway.',
  indications: 'Perform when requested by the responsible clinician or included in the patient’s current asthma/respiratory action plan or local assessment pathway. In acute asthma or respiratory distress, use only when clinically appropriate and do not delay urgent assessment or treatment to obtain a reading. Peak flow is not required for every adult exacerbation.',
  equipment: [
    'The patient’s approved peak expiratory flow meter, preferably the same meter used for personal-best/action-plan comparison where specified.',
    'The correct manufacturer instructions and the patient’s current written asthma/respiratory action plan or local clinical pathway.',
    'A clean, compatible mouthpiece and any approved single-patient or reprocessed accessories.',
    'Hand-hygiene supplies and task-appropriate PPE under the local infection-prevention policy.',
    'The approved observation chart or electronic record for recording the value, units, context and patient response.'
  ],
  steps: [
    'Confirm the indication and the current patient-specific plan. Check the meter type and scale, units, any prescribed reference value or personal best, the required timing in relation to symptoms or treatment, and how the result is to be recorded and communicated.',
    'Identify the patient using the required identifiers. Explain the measurement and demonstrate the technique. Confirm that the patient is alert, can understand instructions and can make a forceful expiratory effort safely. If the patient is severely breathless, exhausted, confused or deteriorating, stop and follow the urgent respiratory pathway rather than forcing the test.',
    'Perform hand hygiene and apply task-appropriate PPE. Inspect the meter and mouthpiece for cleanliness, damage, correct assembly and suitability for the patient. Use a patient-dedicated or appropriately cleaned device according to the manufacturer and infection-prevention policy.',
    'Set the meter indicator to the manufacturer’s starting position/zero and check that it moves freely. Confirm the scale and units before the patient performs the manoeuvre; do not compare values from incompatible meter scales as if they were identical.',
    'Position the patient upright, standing if safe and tolerated or sitting upright when necessary. Keep the meter horizontal in the orientation specified by the manufacturer. Remove anything that prevents a good mouth seal if it is safe and appropriate.',
    'Ask the patient to take a full breath in, place the mouthpiece in the mouth and seal the lips tightly around it without covering the opening with the tongue or fingers. Coach the patient to blow out once as hard and fast as possible through the mouthpiece, rather than slowly exhaling or coughing into the meter.',
    'Read and record the displayed value and units. Reset the indicator before each further attempt. Allow recovery between attempts and repeat only the number of times specified by the patient’s plan, device instructions or local pathway; many protocols use repeated efforts, but no universal attempt count is imposed by this draft.',
    'Check that the efforts were technically acceptable and not obviously affected by coughing, a poor mouth seal, tongue obstruction, meter movement or misunderstanding. If the reading appears unreliable, explain and repeat only when clinically safe and permitted by the local pathway.',
    'Record all readings or the best value according to the exact local protocol, together with the meter type/scale, units, time, patient position, relevant symptoms and whether the measurement was before or after treatment when that information is required.',
    'Compare the result only with the patient-specific personal best, predicted reference or action-plan zones specified by the authorized care plan. Do not create a threshold, diagnose asthma severity or independently change medication or treatment from the reading.',
    'Communicate results and any concerning symptoms or unexpected change to the responsible clinician using the local asthma/respiratory pathway. If the patient is deteriorating, prioritize urgent assessment and treatment rather than repeating measurements.',
    'Clean, disinfect or replace the mouthpiece and meter components exactly as the manufacturer and facility infection-prevention policy require. Perform hand hygiene and document the measurement, technique limitations, patient tolerance, communication and follow-up.'
  ],
  safetyPrecautions: [
    'This procedure covers adult peak expiratory flow measurement only. It does not include spirometry, bronchodilator reversibility testing, diagnosis, interpretation of a full pulmonary-function test or independent changes to an asthma action plan.',
    'Peak expiratory flow is effort-dependent. A poor technique, fatigue, cough, leak, device obstruction or incompatible meter scale can produce an unreliable result; record limitations and seek clinical review rather than treating the number as definitive.',
    'Do not require peak flow measurement for every adult asthma exacerbation. In acute distress, do not delay urgent assessment, oxygen/medication or escalation to obtain a reading.',
    'Use the same meter and scale for comparison with a patient-specific personal best when the care plan requires it. Do not compare incompatible devices or assume that one universal predicted value or action threshold applies to every adult.',
    'Attempt number, rest interval, timing relative to medication, interpretation zones and escalation criteria must follow the exact patient plan and local pathway. Do not hard-code generic thresholds or schedules.',
    'Do not force repeated maximal efforts in a patient who is exhausted, severely breathless, dizzy, distressed or unable to cooperate safely.',
    'Do not independently diagnose, prescribe, withhold medication or change the patient’s action plan based on the result. Refer findings to the authorized clinician.',
    'Use a patient-dedicated or properly reprocessed meter and mouthpiece. Follow manufacturer instructions for cleaning, storage and replacement.',
    'This is an educational draft, not authorization to practise independently. Current professional scope, device IFU, patient-specific plan, local respiratory pathway and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'acep-adult-pef-policy-2025',
      title: 'Use of Peak Expiratory Flow Rate Monitoring for the Management of Asthma in Adults in the Emergency Department',
      organization: 'American College of Emergency Physicians',
      url: 'https://www.acep.org/siteassets/new-pdfs/preps/use-of-peak-expiratory-flow-rate-monitoring-for-the-mgmt.-of-asthma-in-adults-in-the-emergency-department.pdf',
      accessedAt: '2026-12-14',
      publicationDate: '2025-01 reaffirmation',
      notes: 'US emergency medicine policy states adult acute-asthma PEF use should be individualized and is not required for every exacerbation. US ED policy; local pathway and patient condition govern.'
    },
    {
      id: 'ncbi-peak-flow-measurement-2024',
      title: 'Peak Flow Rate Measurement',
      organization: 'NCBI Bookshelf',
      url: 'https://www.ncbi.nlm.nih.gov/sites/books/NBK459325/',
      accessedAt: '2026-12-14',
      publicationDate: '2024-10-06',
      notes: 'Clinical overview of peak-flow measurement technique and interpretation context. Do not adopt generic predicted values, action thresholds or schedules without the patient’s approved plan and local guidance.'
    },
    {
      id: 'euforea-peak-flow-b048',
      title: 'How to Measure Your Peak Flow Correctly — Step-by-Step Guide',
      organization: 'European Forum for Research and Education in Allergy and Airway Diseases (EUFOREA)',
      url: 'https://www.euforea.org/news/how-to-measure-your-peak-flow-correctly-step-by-step-guide/',
      accessedAt: '2026-12-14',
      notes: 'Existing practical demonstration candidate with device preparation, measurement and recording. Full content, exact meter, adult applicability, captions and rights require review; local action plan controls interpretation.'
    }
  ],
  videoCandidateId: 'euforea-peak-flow-b048',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified adult respiratory nurse/clinician review of patient selection, technique and acute-care limitations.',
      'Confirm the exact peak-flow meter model, scale, units and cleaning instructions used in each enabled facility.',
      'Confirm patient-specific reference/personal-best values, timing and action-plan pathway; do not create universal thresholds.',
      'Watch the complete EUFOREA demonstration and verify device match, adult applicability, captions/accessibility and rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

 
// B-051: routine adult oral tablets, capsules and liquids only; special medication pathways excluded.
procedureDrafts.push({
  id: 'B-051',
  title: 'Administration of routine prescribed oral medication to an adult',
  level: 'Basic',
  category: 'Medication and basic vascular care',
  summary: 'Adult-focused bedside administration of routine prescribed oral tablets, capsules and liquids, including medication verification, swallowing safety, formulation checks, documentation and monitoring; locked pending clinical review.',
  population: 'Adults aged 18 years and over who have an authorized prescription for a routine oral medication and can safely receive it by mouth',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To administer an authorized oral medication to the correct adult patient using the prescribed formulation, dose and timing while preventing avoidable medication errors and recognizing when oral administration is unsafe.',
  indications: 'Use when a current valid prescription or authorized medication protocol specifies an oral tablet, capsule or liquid and the patient is able to receive it safely by mouth. Confirm that the medication and formulation are appropriate for the patient’s current swallowing status, food/fluid restrictions and clinical condition. Use a separate approved pathway for enteral-tube, buccal, sublingual, controlled, high-alert or other specialist medication administration.',
  equipment: [
    'The current medication administration record/eMAR and valid prescription or authorized medication protocol.',
    'The correct medication in its original labelled packaging or approved dispensing system.',
    'A clean medication cup or approved oral dosing syringe for liquid medication; never use a parenteral syringe for oral dosing.',
    'A suitable drink or approved vehicle only when compatible with the medicine and patient’s fluid/diet restrictions.',
    'Hand-hygiene supplies, task-appropriate PPE and any locally required medication-preparation equipment.'
  ],
  steps: [
    'Review the valid prescription and current medication administration record before preparing the dose. Confirm patient, medication, formulation, oral route, prescribed dose, timing, indication where required, allergies, relevant cautions and any required monitoring or independent checks under local policy.',
    'Identify the patient using the required identifiers and explain the medication and administration process. Confirm consent and ask about previous reactions, concerns, ability to swallow and any difficulty taking tablets or liquids.',
    'Check the patient’s current condition and whether oral administration is safe. Confirm NPO status, swallowing/dysphagia precautions, level of alertness, nausea/vomiting, aspiration risk, fluid restrictions and any relevant care-plan instructions. If the patient cannot swallow safely, is drowsy or deteriorating, or the order conflicts with NPO/swallowing instructions, withhold the dose and seek clarification; do not improvise another route.',
    'Perform hand hygiene and apply PPE required by the medication and local precautions. Prepare medication for one patient at a time in the designated clean area, following local medication-security and preparation policy. Do not leave prepared medication unattended or share medication cups between patients.',
    'Check the medication name, strength, dosage form, route, expiry and packaging integrity against the prescription and patient record. Confirm that the tablet/capsule/liquid is the exact prescribed formulation and that there is no unresolved discrepancy, allergy or product-specific warning.',
    'Do not crush tablets, split tablets, open capsules, mix medication into food/drink or substitute a liquid formulation unless the exact product information and an authorized prescriber/pharmacist or approved local protocol confirm that the action is safe and appropriate. Modified-release, enteric-coated and other special formulations may be altered by crushing or opening.',
    'Prepare the prescribed dose using the approved method. For an oral liquid, check whether the product requires shaking and measure the dose with a calibrated oral syringe or medicine measure at eye level. Use an oral/enteral-only syringe clearly distinguished from parenteral syringes. Do not estimate a liquid dose using a household spoon.',
    'Position the patient upright or in the safest posture specified by the swallowing plan. Provide an appropriate drink only if permitted by the patient’s fluid restrictions and swallowing plan. Offer tablets/capsules one at a time or use the approved patient-specific method; do not force medication into the mouth.',
    'Observe that the patient takes the medication and swallows it as intended, while preserving dignity and privacy. Do not conceal medication in food or drink without the required capacity, consent, legal and facility process. If the patient refuses, spits out, drops or cannot take the dose, do not repeat or replace it automatically.',
    'If the dose is refused, omitted, dropped, vomited or only partly taken, follow the local omitted/refused-dose pathway. Clarify whether any replacement dose is appropriate with the prescriber or pharmacist; never assume that repeating a dose is safe.',
    'Observe for immediate intolerance or an adverse reaction and complete any medication-specific monitoring required by the prescription or local policy. Stop and escalate suspected allergic reaction, choking, aspiration, acute deterioration or other serious adverse event through the emergency pathway.',
    'Document administration promptly in the medication record, including medication, dose, oral route, time, any required site/formulation details, refusal/omission or partial dose, patient response, monitoring and any clarification or escalation. Secure medication supplies, dispose of waste safely and perform hand hygiene.'
  ],
  safetyPrecautions: [
    'This procedure covers routine adult oral tablets, capsules and liquids only. It does not cover enteral-tube, buccal, sublingual, rectal, inhaled, topical, otic, ophthalmic, injectable, controlled-drug or specialist/high-alert medication pathways.',
    'A valid prescription, professional authorization and local scope are required. Do not prescribe, independently alter a dose, change a route, calculate an unapproved dose or administer from an unresolved order discrepancy.',
    'Do not administer orally when the patient is unable to swallow safely, has an incompatible NPO order, has reduced consciousness or has a relevant aspiration precaution. Clarify with the responsible clinician and use only an authorized alternative route.',
    'Do not crush, split, open or mix a medication unless the exact product information and authorized pharmacy/prescriber guidance confirm that the formulation permits it. Never assume that a liquid is interchangeable with a tablet on a volume-for-volume basis.',
    'High-alert, controlled, hazardous, cytotoxic, modified-release, enteric-coated and other special medicines require their separate medication-specific checks and local procedures. Do not treat this routine oral procedure as sufficient authorization.',
    'Do not use household spoons for liquid measurement or parenteral syringes for oral medication. Use calibrated oral dosing equipment and the correct units.',
    'Do not leave prepared medication unattended, pre-pour for multiple patients or document a dose as administered when swallowing has not been confirmed.',
    'Do not automatically repeat a dose after vomiting, spitting out, dropping or uncertain ingestion. Seek prescriber/pharmacist guidance and follow the local omitted-dose pathway.',
    'Respect informed refusal, capacity, consent, privacy and the facility’s legal process for covert administration. Never conceal medication in food or drink as an informal workaround.',
    'This is an educational draft, not authorization to practise independently. Current prescription, exact product information, professional scope, pharmacy guidance and local medication policy take precedence.'
  ],
  sources: [
    {
      id: 'nmc-medication-proficiency-2024',
      title: 'Standards of proficiency for registered nurses',
      organization: 'Nursing and Midwifery Council, United Kingdom',
      url: 'https://www.nmc.org.uk/globalassets/sitedocuments/standards/2024/standards-of-proficiency-for-nurses.pdf',
      accessedAt: '2026-12-14',
      publicationDate: '2024',
      notes: 'UK professional proficiency standard includes medication checks, accountability, route-specific administration, adverse reaction response and medication handling. It is not cross-border authorization.'
    },
    {
      id: 'who-medication-without-harm-policy-2024',
      title: 'Medication without harm: Policy brief',
      organization: 'World Health Organization',
      url: 'https://www.who.int/publications/i/item/9789240062764',
      accessedAt: '2026-12-14',
      publicationDate: '2024-03-07',
      notes: 'Global patient-safety policy brief supporting system-wide prevention of medication-related harm. It is not a product-specific oral administration procedure.'
    },
    {
      id: 'registerednurserern-medication-administration-b051',
      title: 'Medication Administration — Oral Medication Skills Demonstration',
      organization: 'RegisteredNurseRN',
      url: 'https://www.youtube.com/watch?v=jy4IUSt2XEE',
      accessedAt: '2026-12-14',
      publicationDate: '2026',
      notes: 'Existing compilation includes oral liquid and general medication-safety segments. Full segment review required to confirm adult oral scope and exclude unapproved generic medication-rights claims; external link only.'
    }
  ],
  videoCandidateId: 'registerednurserern-medication-administration-b051',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified adult nursing educator and pharmacist review.',
      'Confirm the exact oral medication scope and excluded high-alert/controlled/specialist pathways.',
      'Reconcile swallowing, NPO, aspiration, formulation alteration, omitted-dose and covert-administration safeguards with local policy.',
      'Watch the exact RegisteredNurseRN oral segment in full; verify adult relevance, medication examples, captions/accessibility and rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

 
// B-052: topical cutaneous creams, ointments and lotions only; transdermal patches are separate.
procedureDrafts.push({
  id: 'B-052',
  title: 'Application of prescribed topical medication to adult skin',
  level: 'Basic',
  category: 'Medication and basic vascular care',
  summary: 'Adult-focused application of prescribed topical cutaneous medication to intact or specifically ordered skin areas, with site/formulation checks, contamination prevention and documentation; locked pending clinical review.',
  population: 'Adults aged 18 years and over prescribed a topical cutaneous cream, ointment or lotion',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To apply a prescribed topical cutaneous medication to the correct patient and site using the product-specific method while preventing contamination, unintended exposure and medication error.',
  indications: 'Use when a current prescription or authorized protocol specifies a topical cutaneous cream, ointment or lotion for a defined skin site. Confirm the formulation, site, dose/application amount, frequency, skin condition and any product-specific precautions. Transdermal patches, wound dressings, ophthalmic/otic products and mucosal applications require separate procedures.',
  equipment: [
    'The prescribed topical medication in its original labelled container or approved single-use pack.',
    'The current medication administration record and product information.',
    'Clean gloves and any additional PPE required by standard or transmission-based precautions or the medication hazard classification.',
    'A clean approved applicator or gauze where required by the product or local policy.',
    'Hand-hygiene supplies, waste container and approved documentation system.'
  ],
  steps: [
    'Review the valid prescription and medication record. Confirm patient identity, medication, formulation, topical route, correct anatomical site, prescribed amount or application instruction, frequency, timing, allergies and any required monitoring or independent check.',
    'Explain the medication and application, confirm consent and protect privacy. Ask about previous reactions, sensitivity, discomfort and any product-specific concerns.',
    'Check the exact product information for the intended site, skin condition, amount, application method, precautions, contact time and whether gloves or an applicator are required. Clarify discrepancies or unclear directions with the prescriber or pharmacist before use.',
    'Assess the intended skin area for visible irritation, rash, broken skin, infection concerns, existing medication residue, dressings or other features that may affect safe application. Do not independently diagnose or apply a product to a different site or wound than prescribed.',
    'Perform hand hygiene and apply clean gloves and any additional PPE required by the product hazard assessment and local policy. Prepare medication for one patient at a time and avoid contaminating the container or applicator.',
    'Clean and dry the skin only as directed by the product information or local care plan. Do not scrub, abrade or remove an existing dressing or another topical product unless this is specifically authorized.',
    'Apply the prescribed product to the correct site using the product-directed amount and method. Use a clean applicator or gloved hand as directed; spread gently and evenly without vigorous rubbing. Do not invent a universal fingertip-unit, layer thickness or amount.',
    'Avoid contact with eyes, mouth, mucous membranes, broken skin or other restricted areas unless the exact product and prescription specifically authorize that use. Prevent transfer to the nurse, other patients, clothing or unintended body areas.',
    'Do not cover the site with an occlusive dressing, bandage or clothing barrier unless prescribed or directed by the product instructions. Allow the product to remain or dry for the product-specific period and follow any handwashing or contact precautions.',
    'Remove gloves safely, dispose of used applicators and waste according to local policy, perform hand hygiene and secure the medication container. Do not return contaminated applicators to a multi-dose container.',
    'Observe the patient for local irritation, burning, rash or other unexpected reaction. Stop and seek clinical review if a significant reaction occurs or the patient reports worsening symptoms.',
    'Document the medication, formulation, dose/application amount as prescribed, exact site, date/time, skin response, patient tolerance, any omitted or withheld dose, advice obtained and any adverse reaction or escalation.'
  ],
  safetyPrecautions: [
    'This procedure covers topical cutaneous creams, ointments and lotions only. It does not cover transdermal patches, wound dressing selection, ophthalmic/otic medication, mucosal/vaginal/rectal medication or specialist skin procedures.',
    'Do not assume that topical and transdermal products are interchangeable. Patch application, removal, disposal, site rotation and old-patch checks require a separate product-specific procedure.',
    'The product, formulation, skin site and condition determine the correct amount, frequency, gloves/applicator, contact time and whether a covering is appropriate. Do not apply universal amounts or occlusion instructions.',
    'Do not apply a product to broken, infected, inflamed or otherwise restricted skin unless the prescription and product information explicitly support that use.',
    'Use appropriate PPE for the exact product, including hazardous or cytotoxic preparations. Do not expose the patient or staff to unintended medication transfer.',
    'Avoid contact with eyes, mucous membranes and unintended sites. If accidental exposure occurs, follow the product-specific first-aid and local escalation pathway.',
    'Do not mix topical products, layer preparations or remove existing treatments unless the care plan and product information authorize the sequence.',
    'Stop and seek review for significant burning, swelling, rash, worsening skin condition or suspected allergic reaction.',
    'This is an educational draft, not authorization to practise independently. Current prescription, exact product information, professional scope, pharmacy guidance and local medication policy take precedence.'
  ],
  sources: [
    {
      id: 'nmc-medication-proficiency-2024',
      title: 'Standards of proficiency for registered nurses',
      organization: 'Nursing and Midwifery Council, United Kingdom',
      url: 'https://www.nmc.org.uk/globalassets/sitedocuments/standards/2024/standards-of-proficiency-for-nurses.pdf',
      accessedAt: '2026-12-14',
      publicationDate: '2024',
      notes: 'Professional accountability and safe medication administration standard. UK-specific professional standard, not cross-border authorization.'
    },
    {
      id: 'who-medication-without-harm-policy-2024',
      title: 'Medication without harm: Policy brief',
      organization: 'World Health Organization',
      url: 'https://www.who.int/publications/i/item/9789240062764',
      accessedAt: '2026-12-14',
      publicationDate: '2024-03-07',
      notes: 'Global medication-safety policy reference. It does not replace exact topical product instructions or local medication policy.'
    },
    {
      id: 'registerednurserern-topical-medication-b052',
      title: 'Medication Administration — Topical Ointment and Patch Examples',
      organization: 'RegisteredNurseRN',
      url: 'https://www.youtube.com/watch?v=jy4IUSt2XEE',
      accessedAt: '2026-12-14',
      publicationDate: '2026',
      notes: 'Existing compilation includes topical ointment and transdermal patch segments. Only the topical cutaneous segment may be relevant to B-052; patch handling is a separate procedure. Full segment review and rights check required.'
    }
  ],
  videoCandidateId: 'registerednurserern-topical-medication-b052',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified nursing educator and pharmacist/dermatology review.',
      'Confirm the topical-only scope and distinguish it clearly from transdermal patch management.',
      'Verify product-specific site restrictions, amount, application technique, PPE and contact/occlusion instructions.',
      'Watch the exact topical segment in full; verify adult context, captions/accessibility and rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-053',
  title: 'Administration of prescribed ophthalmic medication to an adult',
  level: 'Basic',
  category: 'Medication and basic vascular care',
  summary: 'Adult-focused administration of prescribed eye drops or ophthalmic ointment to the correct eye using clean technique and formulation-specific precautions; locked pending clinical review.',
  population: 'Adults aged 18 years and over prescribed ophthalmic drops or ointment',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To administer prescribed ophthalmic medication to the correct eye while preventing wrong-eye errors, contamination, avoidable ocular injury and medication-related harm.',
  indications: 'Use when a current prescription or authorized protocol specifies an ophthalmic preparation for the right eye, left eye or both eyes. Confirm the exact product, formulation, dose, frequency, eye, contact-lens instructions and any postoperative or injury-related precautions before administration.',
  equipment: [
    'The prescribed ophthalmic medication in its original labelled container or approved single-use unit.',
    'The current medication administration record and product information.',
    'Clean gloves and any additional PPE required by local infection-prevention precautions.',
    'Clean gauze or tissue for external wiping only, if required.',
    'Hand-hygiene supplies and the approved documentation system.'
  ],
  steps: [
    'Review the valid prescription and medication record. Confirm patient identity, exact ophthalmic product, formulation, route, correct eye (right, left or both), prescribed dose, timing, expiry, allergies and any product-specific checks.',
    'Explain the procedure, confirm consent and protect privacy. Ask about eye pain, recent injury or surgery, allergies, contact lenses, visual changes and any difficulty keeping the eye open.',
    'Clarify any uncertainty about the correct eye, product, recent eye surgery, injury, infection precautions or contact-lens restrictions with the prescriber/pharmacist or ophthalmology team before administration.',
    'Perform hand hygiene and apply clean gloves and any additional PPE required by local policy. Prepare the medication for one patient only and check that the container and tip are intact, clean and suitable for the prescribed eye.',
    'Position the patient sitting or lying with the head supported and tilted back as tolerated. Ask the patient to look upward if able. Remove contact lenses only when required by the exact product instructions or care plan; do not reinsert them until the product-specific interval and advice permit.',
    'If discharge or crusting is present, clean the external eyelid/skin only as directed by the care plan using clean material and a separate clean area for each eye. Do not use the medication dropper to clean the eye or perform eye irrigation under this procedure.',
    'For eye drops, ask the patient to look upward and gently draw down the lower eyelid to form a conjunctival pocket. Hold the dropper above the pocket without touching the tip to the eye, eyelid, eyelashes, fingers or another surface, then instil only the prescribed number of drops.',
    'For ophthalmic ointment, apply the prescribed amount along the lower conjunctival pocket using the product instructions, keeping the tube tip from touching the eye or surrounding surfaces. Do not substitute ointment technique for drops or use a product not prescribed for the eye.',
    'Ask the patient to close the eye gently without squeezing or rubbing. Apply gentle punctal pressure only when the product instructions or local protocol direct it and it is appropriate for the patient; do not make this a universal step.',
    'If more than one ophthalmic product is prescribed, follow the product-specific and local instructions for order and spacing between preparations. Do not assume a universal interval; ointment may affect subsequent drop absorption and sequence must be checked.',
    'Wipe excess medication from the external skin with clean gauze if needed. Do not touch or wipe the eye surface with the container or a reused material. Dispose of single-use units and other materials according to product and local policy.',
    'Observe for immediate discomfort, irritation, allergic reaction, sudden visual change or other unexpected response. Stop and seek urgent clinical review for severe pain, sudden loss/change of vision, significant trauma or serious reaction.',
    'Document the product, dose, route, correct eye, date/time, patient tolerance, any omitted/withheld dose, contact-lens or postoperative considerations, advice obtained and any adverse reaction or escalation.'
  ],
  safetyPrecautions: [
    'This procedure covers prescribed ophthalmic drops and ointments only. It does not cover eye irrigation, foreign-body removal, diagnostic eye examination, contact-lens insertion/removal as a separate skill or treatment of an undiagnosed eye condition.',
    'Wrong-eye administration is a significant medication error. Verify the exact eye against the prescription, patient record and patient confirmation before every administration.',
    'Never touch the dropper or ointment tube tip to the eye, eyelid, eyelashes, fingers or another surface. Do not share multi-dose containers between patients unless product and infection-prevention policy explicitly allow it.',
    'Contact-lens removal/reinsertion instructions, product compatibility, interval between products, dose and application technique vary by formulation. Follow the exact product information and local protocol.',
    'Do not instil an unprescribed product or use a non-ophthalmic formulation in the eye. Clarify any route or formulation discrepancy before administration.',
    'Do not force the eyelid open or apply pressure to an injured, painful or recently operated eye. Obtain the relevant specialist or prescriber instructions.',
    'Punctal occlusion, the order of drops/ointments and spacing between products are not universal. Apply only when the product instructions or local protocol direct it.',
    'Stop and escalate severe pain, sudden visual change, significant swelling, suspected injury or allergic reaction urgently.',
    'This is an educational draft, not authorization to practise independently. Current prescription, product information, professional scope, ophthalmology/pharmacy advice and local medication policy take precedence.'
  ],
  sources: [
    {
      id: 'nmc-medication-proficiency-2024',
      title: 'Standards of proficiency for registered nurses',
      organization: 'Nursing and Midwifery Council, United Kingdom',
      url: 'https://www.nmc.org.uk/globalassets/sitedocuments/standards/2024/standards-of-proficiency-for-nurses.pdf',
      accessedAt: '2026-12-14',
      publicationDate: '2024',
      notes: 'Professional accountability and safe medication administration standard. UK-specific professional standard, not cross-border authorization.'
    },
    {
      id: 'who-medication-without-harm-policy-2024',
      title: 'Medication without harm: Policy brief',
      organization: 'World Health Organization',
      url: 'https://www.who.int/publications/i/item/9789240062764',
      accessedAt: '2026-12-14',
      publicationDate: '2024-03-07',
      notes: 'Global medication-safety policy reference. It does not replace exact ophthalmic product instructions or local medication policy.'
    },
    {
      id: 'registerednurserern-eye-drops-b053',
      title: 'Eye Drop Administration — Nursing Skills Demonstration',
      organization: 'RegisteredNurseRN',
      url: 'https://www.youtube.com/watch?v=jy4IUSt2XEE',
      accessedAt: '2026-12-14',
      publicationDate: '2026',
      notes: 'Existing compilation includes an adult eye-drop demonstration segment. Full segment review required for correct-eye checks, contamination prevention, product-specific instructions, captions/accessibility and rights.'
    }
  ],
  videoCandidateId: 'registerednurserern-eye-drops-b053',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified nursing educator and pharmacist/ophthalmology clinician review.',
      'Confirm product-specific technique, contact-lens restrictions, postoperative precautions and route verification.',
      'Confirm local policy for external cleaning, punctal occlusion, order/spacing of multiple products and documentation.',
      'Watch the exact eye-drop segment in full; verify adult applicability, captions/accessibility and rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

 
// B-055: routine adult subcutaneous injection only; high-alert/specialist medicine pathways excluded.
procedureDrafts.push({
  id: 'B-055',
  title: 'Administration of a prescribed adult subcutaneous injection',
  level: 'Basic',
  category: 'Medication and basic vascular care',
  summary: 'Adult-focused administration of an authorized routine subcutaneous medication using the exact product/device instructions and local injection-safety policy; locked pending clinical review.',
  population: 'Adults aged 18 years and over prescribed a routine subcutaneous medication within the learner’s authorized scope',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To administer an authorized medication into subcutaneous tissue using a product-appropriate device and aseptic technique while reducing medication error, tissue injury and infection transmission.',
  indications: 'Use only when a current prescription or authorized protocol specifies the subcutaneous route and the medication is within the learner’s scope and competency. Confirm the exact medicine, concentration, dose, device, site and product-specific instructions. Insulin dose titration, anticoagulant dose decisions, biologics, specialist medicines, infusion devices and other high-alert pathways require separate authorization and procedures.',
  equipment: [
    'The prescribed medication in its original labelled vial, ampoule, prefilled syringe or manufacturer-approved delivery device.',
    'The current medication administration record, prescription and product/device instructions.',
    'A sterile single-use needle and syringe or approved single-use injection device appropriate to the medication and patient.',
    'Approved skin antiseptic and clean gauze where required by the local procedure.',
    'A puncture-resistant sharps container within immediate reach, hand-hygiene supplies and task-appropriate PPE.'
  ],
  steps: [
    'Review the valid prescription and medication record. Confirm patient identity, medicine, concentration, prescribed dose, subcutaneous route, timing, allergy status, expiry, product integrity and any required independent checks or monitoring under local policy.',
    'Verify that the medication and injection device are within this routine subcutaneous procedure and the learner’s authorization. If the medication is insulin, an anticoagulant, biologic, high-alert medicine or another specialist product, use its separate approved procedure and dose-check pathway.',
    'Explain the injection, confirm consent and ask about previous reactions, bleeding concerns, skin problems and preferred suitable sites. Preserve privacy and provide support for anxiety or difficulty self-positioning.',
    'Select an appropriate subcutaneous site using the exact product instructions and local policy. Inspect the area and avoid skin that is inflamed, infected, bruised, scarred, edematous, damaged or otherwise unsuitable. Consider previous injection sites and any locally approved rotation plan.',
    'Perform hand hygiene and apply PPE required by the medication and local policy. Prepare the dose using aseptic technique and the correct calibrated device. Disinfect vial septa when required and allow them to dry. Never reuse a needle or syringe, enter a vial with used equipment or use a single-dose container for more than one patient.',
    'Check the prepared medication against the prescription again. Do not calculate, dilute, mix, draw up from multiple containers or alter the dose unless specifically authorized and supported by the exact product information and local medication policy.',
    'Select the needle/device and insertion angle according to the medication, device instructions, subcutaneous tissue depth, patient body habitus and local protocol. Needle length, gauge and angle are not universal; use the approved product/device combination.',
    'Clean the selected skin site with the approved antiseptic when required and allow it to dry. Position or gently lift the skin only as directed by the device and local procedure. Avoid unnecessary touching of the prepared site.',
    'Insert and administer the medication using the exact device instructions and locally approved subcutaneous technique. Do not aspirate unless the specific medication instructions and current local protocol explicitly require it. Do not massage the site unless the product-specific instructions direct it.',
    'Withdraw the needle/device as instructed, activate the safety mechanism and dispose of the entire used needle/syringe immediately into the sharps container without recapping, bending or manually removing the needle.',
    'Observe the site and patient for bleeding, pain, swelling, local reaction or other immediate adverse response. Apply only the locally approved simple pressure or response; escalate significant bleeding, allergic reaction or deterioration.',
    'Document the medicine, concentration, prescribed dose, route, site, date/time, device where required, relevant site condition, patient tolerance, monitoring, any omitted/withheld dose and any adverse reaction or escalation.'
  ],
  safetyPrecautions: [
    'This procedure covers routine adult subcutaneous medication administration only. It does not authorize insulin titration, anticoagulant dose decisions, biologics, vaccines, emergency medication, infusion devices, specialist/high-alert medicines or independent prescribing.',
    'Dose, concentration, dilution, mixing, needle length, gauge, insertion angle, site rotation, aspiration and injection speed are product- and patient-dependent. Do not hard-code universal parameters.',
    'Do not reuse needles or syringes, share injection equipment, re-enter a vial with used equipment or use single-dose medication containers for multiple patients.',
    'Use only a device and site approved for the exact medication and patient. Avoid skin that is infected, inflamed, bruised, scarred, edematous or damaged and follow any product-specific site restrictions.',
    'Do not aspirate or massage routinely. Follow the exact medication instructions and local policy; some products and devices have specific requirements or contraindications.',
    'Do not recap, bend, break or manually remove used needles. Dispose of sharps immediately at the point of use and follow the local exposure/needlestick pathway after an injury.',
    'Do not administer a dose when the prescription, concentration, calculation, device or patient identity is uncertain. Stop and clarify with the authorized prescriber/pharmacist.',
    'Monitor for immediate hypersensitivity, bleeding, tissue injury or other medication-specific adverse effects and escalate promptly.',
    'This is an educational draft, not authorization to practise independently. Current prescription, product/device IFU, professional scope, pharmacy guidance and local injection policy take precedence.'
  ],
  sources: [
    {
      id: 'nmc-medication-proficiency-2024',
      title: 'Standards of proficiency for registered nurses',
      organization: 'Nursing and Midwifery Council, United Kingdom',
      url: 'https://www.nmc.org.uk/globalassets/sitedocuments/standards/2024/standards-of-proficiency-for-nurses.pdf',
      accessedAt: '2026-12-14',
      publicationDate: '2024',
      notes: 'Professional medication accountability and administration competency standard. UK-specific; not cross-border authorization.'
    },
    {
      id: 'who-medication-without-harm-policy-2024',
      title: 'Medication without harm: Policy brief',
      organization: 'World Health Organization',
      url: 'https://www.who.int/publications/i/item/9789240062764',
      accessedAt: '2026-12-14',
      publicationDate: '2024-03-07',
      notes: 'Global medication-safety policy reference; not a product-specific injection technique.'
    },
    {
      id: 'cdc-safe-injection-practices-2026',
      title: 'Preventing Unsafe Injection Practices',
      organization: 'US Centers for Disease Control and Prevention',
      url: 'https://www.cdc.gov/injection-safety/hcp/clinical-safety/',
      accessedAt: '2026-12-14',
      publicationDate: '2026-12-02',
      notes: 'Current US provider guidance on aseptic injection preparation, single-use needles/syringes, vial safety and cross-patient contamination prevention. Apply local policy and product instructions.'
    },
    {
      id: 'leveluprn-injections-b055-b056',
      title: 'Subcutaneous and Intramuscular Injections — Clinical Nursing Skills',
      organization: 'Level Up RN',
      url: 'https://www.medicalvideos.com/watch/intradermal-subcutaneous-and-intramuscular-injections-clinical-nursing-skills-leveluprn_CC9QOy7nhHhlc2J.html',
      accessedAt: '2026-12-14',
      notes: 'Existing SC/IM skills video mirror. Prefer the original publisher where available; full technique, medication examples, captions and reuse rights require review.'
    }
  ],
  videoCandidateId: 'leveluprn-injections-b055-b056',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified adult nursing educator and pharmacist review.',
      'Confirm which medication classes are included/excluded and the separate insulin/anticoagulant/biologic pathways.',
      'Confirm product-specific needle/device, site, angle, aspiration and injection-speed requirements.',
      'Watch the complete SC segment and compare with current device instructions; confirm original publisher rights and accessibility.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-056',
  title: 'Administration of a prescribed adult intramuscular injection',
  level: 'Basic',
  category: 'Medication and basic vascular care',
  summary: 'Adult-focused administration of an authorized routine intramuscular medication with site/anatomy checks, product-specific needle selection, aseptic technique and sharps safety; locked pending clinical review.',
  population: 'Adults aged 18 years and over prescribed a routine intramuscular medication within the learner’s authorized scope',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To administer an authorized medication into an appropriate adult muscle using the product- and patient-specific technique while preventing wrong-site administration, tissue injury, medication error and infection transmission.',
  indications: 'Use only when a current prescription or authorized protocol specifies the intramuscular route and the medicine is within the learner’s scope and competency. Confirm the exact medication, dose, volume, site, needle/device and product-specific instructions. Vaccines, emergency medicines, depot preparations, immunoglobulins and other specialist products require their separate approved pathways.',
  equipment: [
    'The prescribed medication in its original labelled vial, ampoule, prefilled syringe or manufacturer-approved delivery device.',
    'The current medication administration record, prescription and exact product/device instructions.',
    'A sterile single-use syringe and needle or approved injection device appropriate to the medication, site and patient.',
    'Approved skin antiseptic and clean gauze where required by the local procedure.',
    'A puncture-resistant sharps container within immediate reach, hand-hygiene supplies and task-appropriate PPE.'
  ],
  steps: [
    'Review the valid prescription and medication record. Confirm patient identity, medicine, concentration, prescribed dose and volume, intramuscular route, timing, allergies, expiry, product integrity and any required independent checks or monitoring.',
    'Verify that the medication is within this routine IM procedure and the learner’s authorization. If it is a vaccine, emergency medicine, depot preparation, immunoglobulin or other specialist/high-alert product, use the specific approved procedure and current product instructions.',
    'Explain the injection, confirm consent and ask about previous reactions, bleeding risk, anticoagulant use, muscle or nerve problems, local pain, surgery, implants and prior injection complications. Obtain clinical review when these factors affect safe site selection.',
    'Select an authorized injection site using the exact product information, patient anatomy, muscle mass, prescribed volume and current local policy. Use the facility-approved anatomical landmarks and site-selection method; do not default to one site for every adult or use a site that is injured, inflamed, infected or unsuitable.',
    'Perform hand hygiene and apply PPE required by the medication and local policy. Prepare the medication using aseptic technique and the correct calibrated device. Disinfect vial septa when required and allow them to dry. Never reuse a needle or syringe, enter a vial with used equipment or use a single-dose container for more than one patient.',
    'Select the needle length, gauge, syringe/device and maximum volume according to the exact medication, viscosity, selected muscle, patient body habitus and local protocol. These parameters are not universal. Clarify any mismatch between the prescribed volume and the available approved site/device.',
    'Check the prepared medication against the prescription again. Do not calculate, dilute, mix or alter the dose unless specifically authorized and supported by product information and local medication policy.',
    'Position and support the patient to expose the selected muscle while maintaining privacy and allowing the muscle to relax. Identify the approved anatomical landmarks carefully and avoid nearby nerves, major vessels, bones, wounds, scars and other restricted areas.',
    'Clean the site with the approved antiseptic when required and allow it to dry. Stabilize the skin and administer the medication at the angle and with the technique specified by the current local IM procedure and exact product/device instructions. Use a Z-track or other modified method only when specifically indicated and taught under local policy.',
    'Aspiration is not a universal step. Follow the current product instructions and local protocol for the specific medication and site; do not apply a generic aspiration rule to all IM injections.',
    'Withdraw the needle/device as instructed, activate the safety mechanism and dispose of the entire used needle/syringe immediately into the sharps container without recapping, bending or manually removing the needle. Apply only the locally approved post-injection care; do not massage unless the product and local protocol permit it.',
    'Observe the patient and site for bleeding, pain, swelling, immediate reaction or other adverse response. Escalate significant bleeding, suspected nerve/vascular injury, allergic reaction or deterioration promptly.',
    'Document the medicine, concentration, dose, route, site, date/time, device/needle details where required, patient tolerance, monitoring, any omitted/withheld dose and any adverse reaction or escalation.'
  ],
  safetyPrecautions: [
    'This procedure covers routine adult IM medication administration only. It does not authorize vaccination, emergency medication, depot injection, immunoglobulin, specialist/high-alert products or independent prescribing.',
    'There is no universal IM injection site, volume limit, needle length/gauge, aspiration rule, Z-track indication or massage instruction. Follow the exact product information, patient anatomy and current local policy.',
    'Assess bleeding risk, anticoagulant use, muscle mass, body habitus, local skin condition, prior surgery/implants and anatomical landmarks before selecting a site. Seek clinical review if suitability is uncertain.',
    'Never reuse needles or syringes, share injection equipment, re-enter a vial with used equipment or use single-dose medication containers for multiple patients.',
    'Do not inject into infected, inflamed, injured, scarred or otherwise restricted tissue. Avoid anatomical structures that could be injured and use the locally approved landmarking method.',
    'Do not aspirate or massage as a universal practice. Use only the method required by the exact medication and local protocol.',
    'Do not recap, bend, break or manually remove used needles. Dispose of sharps immediately at the point of use and follow the local exposure/needlestick pathway after an injury.',
    'Do not administer if the order, dose, concentration, site, volume or device is uncertain. Stop and clarify with the authorized prescriber/pharmacist.',
    'Monitor for bleeding, tissue/nerve injury, hypersensitivity and other medication-specific adverse effects; escalate promptly.',
    'This is an educational draft, not authorization to practise independently. Current prescription, product/device IFU, professional scope, pharmacy guidance and local injection policy take precedence.'
  ],
  sources: [
    {
      id: 'nmc-medication-proficiency-2024',
      title: 'Standards of proficiency for registered nurses',
      organization: 'Nursing and Midwifery Council, United Kingdom',
      url: 'https://www.nmc.org.uk/globalassets/sitedocuments/standards/2024/standards-of-proficiency-for-nurses.pdf',
      accessedAt: '2026-12-14',
      publicationDate: '2024',
      notes: 'Professional medication accountability and administration competency standard. UK-specific; not cross-border authorization.'
    },
    {
      id: 'who-medication-without-harm-policy-2024',
      title: 'Medication without harm: Policy brief',
      organization: 'World Health Organization',
      url: 'https://www.who.int/publications/i/item/9789240062764',
      accessedAt: '2026-12-14',
      publicationDate: '2024-03-07',
      notes: 'Global medication-safety policy reference; not a product-specific injection technique.'
    },
    {
      id: 'cdc-safe-injection-practices-2026',
      title: 'Preventing Unsafe Injection Practices',
      organization: 'US Centers for Disease Control and Prevention',
      url: 'https://www.cdc.gov/injection-safety/hcp/clinical-safety/',
      accessedAt: '2026-12-14',
      publicationDate: '2026-12-02',
      notes: 'Current US provider guidance on aseptic injection preparation, single-use needles/syringes, vial safety and cross-patient contamination prevention. Apply local policy and product instructions.'
    },
    {
      id: 'doctor-education-im-injection-b056',
      title: 'Intramuscular Injection Demonstration — Nursing Practical Skill',
      organization: 'Doctor Education Life',
      url: 'https://www.youtube.com/watch?v=E0B0D11QqG0',
      accessedAt: '2026-12-14',
      publicationDate: '2026',
      notes: 'Existing adult IM injection video candidate. Full site/needle/volume/aspiration technique, patient applicability, captions and rights require clinical review.'
    }
  ],
  videoCandidateId: 'doctor-education-im-injection-b056',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified adult nursing educator, pharmacist and relevant injection-safety reviewer approval.',
      'Confirm which medication classes are included/excluded and separate vaccine/depot/emergency pathways.',
      'Confirm local anatomical site chart, site/volume limits, needle/device selection and product-specific technique.',
      'Watch both candidate videos in full; verify anatomical accuracy, product applicability, captions/accessibility and reuse rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

 
// B-057: routine adult peripheral venepuncture for laboratory blood sampling only.
procedureDrafts.push({
  id: 'B-057',
  title: 'Adult venepuncture for routine diagnostic blood sampling',
  level: 'Basic',
  category: 'Medication and basic vascular care',
  summary: 'Adult-focused venous blood collection for routine laboratory tests, with patient/site checks, specimen quality, bedside labelling, transport and complication management; locked pending clinical review.',
  population: 'Adults aged 18 years and over requiring an authorized routine peripheral venous blood specimen',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To collect an appropriately identified venous blood specimen from an adult using a safe, aseptic technique and the receiving laboratory’s requirements.',
  indications: 'Use when a valid laboratory request or authorized pathway requires a routine peripheral venous blood specimen and the patient is suitable for venepuncture. Confirm the exact tests, specimen tubes, collection requirements and receiving laboratory before starting. This procedure excludes blood cultures, arterial sampling, central-line sampling, blood donation, therapeutic phlebotomy and specialized collection pathways.',
  equipment: [
    'The valid laboratory request and current receiving-laboratory specimen collection instructions.',
    'A compatible approved venepuncture system, sterile single-use needle/device, holder or syringe as locally authorized.',
    'The exact required blood collection tubes/containers and patient-identification labels.',
    'Approved skin antiseptic, clean gauze, dressing and tourniquet or approved vein-visualization aid.',
    'Clean gloves and any additional PPE required by standard or transmission-based precautions.',
    'A puncture-resistant sharps container within immediate reach and the approved specimen transport bag.'
  ],
  steps: [
    'Review the laboratory request and confirm the exact tests, specimen type, tube/container requirements, any special patient preparation, collection timing, order of draw, fill requirements and transport conditions with the receiving laboratory. Do not infer tube sequence or specimen volume from a generic chart.',
    'Identify the patient using the required identifiers and compare them with the request. Explain the procedure, obtain consent and ask about previous difficult venepuncture, fainting, bleeding problems, allergies to antiseptic/adhesives, current IV infusions and any limb/site restrictions.',
    'Check the patient’s clinical record and local policy for unsuitable or restricted limbs/sites, including existing infusion devices, vascular access devices, fistula/graft, lymphoedema, wounds, infection, injury, previous surgery or other patient-specific restrictions. Seek guidance when the preferred site is not clearly suitable.',
    'Perform hand hygiene and apply gloves and any additional PPE required by the patient’s precautions. Assemble the correct equipment and tubes before puncture. Check packaging integrity, expiry and compatibility of the needle/device and collection system.',
    'Position the patient safely with the arm supported. Select a suitable peripheral vein using the facility-approved assessment method and the patient’s anatomy. Apply a tourniquet or approved aid only as directed by local policy; avoid excessive constriction and release it according to the approved collection technique.',
    'Select the needle/device and collection method appropriate to the vein, requested tests, specimen volume and local competency framework. Needle gauge, collection device, tourniquet duration and number of attempts are not universal; follow the approved local procedure.',
    'Clean the selected site with the approved antiseptic and allow it to dry fully. Do not repalpate the cleaned site unless using an approved aseptic method or re-cleaning according to local policy. Do not touch the prepared site with non-sterile gloves or equipment.',
    'Perform venepuncture using the facility-approved technique and collect blood into the correct tubes/containers in the laboratory-prescribed order and fill range. Follow the collection system instructions for tube changes and mixing. Do not force blood into a tube, transfer between containers or improvise a tube sequence.',
    'Release the tourniquet at the locally specified point, withdraw the needle/device safely and apply clean gauze pressure until bleeding has stopped. Activate the safety mechanism and dispose of the entire used needle/device immediately into the sharps container without recapping, bending or manually removing the needle.',
    'Apply an appropriate dressing once haemostasis is achieved. Check the patient for bleeding, pain, swelling, dizziness, pallor, faintness or other immediate complication. If the patient becomes faint or unwell, stop, protect them from injury and follow the local response pathway.',
    'Label every specimen at the bedside immediately after collection using the required identifiers, specimen type, collection date/time and collector details. Verify each label against the patient and request before leaving the bedside; do not pre-label empty tubes or leave an unlabelled specimen.',
    'Place specimens in the approved leak-proof transport packaging with request paperwork separated as required. Send promptly under the receiving laboratory’s test-specific time, temperature, containment and transport instructions. Do not assume one universal transport condition.',
    'Perform hand hygiene, clean the work area and document the collection, site, date/time, number of attempts where required, patient tolerance, specimen identifiers, any difficulty/complication, people notified and dispatch/transport details.'
  ],
  safetyPrecautions: [
    'This procedure covers routine adult peripheral venepuncture for diagnostic blood sampling only. It does not cover blood cultures, arterial blood sampling, central-line/PICC sampling, blood donation, therapeutic phlebotomy or specialized collection.',
    'Follow the current receiving-laboratory instructions for tube order, fill volume, mixing, special preparation, transport time, temperature and rejection criteria. These are test- and laboratory-specific; do not publish a universal order of draw or transport schedule.',
    'Confirm patient identity and label each specimen at the bedside immediately after collection. An incorrectly labelled or unlabelled specimen can cause serious diagnostic and treatment error.',
    'Check patient-specific limb restrictions and avoid sites affected by an existing infusion, vascular access device, fistula/graft, lymphoedema, infection, wound, injury or other local contraindication under the facility policy.',
    'Do not repalpate a cleaned site with non-sterile gloves or equipment. Allow antiseptic to dry and maintain the approved aseptic technique.',
    'Do not probe blindly, redirect a needle repeatedly, force blood into a collection tube or exceed the local maximum number of attempts. Stop and seek assistance according to local competency and escalation rules.',
    'Use a single-use sterile device for each attempt. Never recap, bend, break or manually remove used needles. Dispose of sharps immediately at the point of use and follow the needlestick/exposure pathway after an injury.',
    'Monitor for bleeding, haematoma, nerve-like pain, faintness or other complications. Stop and escalate rather than continuing through severe pain, swelling or patient deterioration.',
    'This is an educational draft, not authorization to practise independently. Current professional scope, facility venepuncture policy, CLSI/laboratory instructions, device IFU and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'clsi-pre02-venous-blood-collection-2025',
      title: 'PRE02 — Collection of Diagnostic Venous Blood Specimens, Eighth Edition',
      organization: 'Clinical and Laboratory Standards Institute',
      url: 'https://clsi.org/shop/standards/pre02/',
      accessedAt: '2026-12-14',
      publicationDate: '2025-02-13',
      notes: 'Current CLSI standard replaces GP41-Ed7 and covers diagnostic venous blood collection, line draws and special circumstances. Licensed full text is required for detailed claim extraction; receiving-laboratory workflow remains controlling.'
    },
    {
      id: 'who-phlebotomy-best-practices-2010',
      title: 'WHO Guidelines on Drawing Blood: Best Practices in Phlebotomy',
      organization: 'World Health Organization',
      url: 'https://www.who.int/publications/i/9789241599221',
      accessedAt: '2026-12-14',
      publicationDate: '2010-01-06',
      notes: 'Foundational WHO guidance on safe blood collection, patient/worker safety, specimen quality and transport. Older publication; supplement with current CLSI and local laboratory SOP.'
    },
    {
      id: 'cdc-safe-injection-practices-2026',
      title: 'Preventing Unsafe Injection Practices',
      organization: 'US Centers for Disease Control and Prevention',
      url: 'https://www.cdc.gov/injection-safety/hcp/clinical-safety/',
      accessedAt: '2026-12-14',
      publicationDate: '2026-12-02',
      notes: 'CDC provider guidance on aseptic preparation, single-use needles/syringes and prevention of cross-patient contamination. US guidance; local blood-collection policy controls.'
    },
    {
      id: 'cec-adult-venepuncture-b057',
      title: 'Adult Venepuncture — Competency Learning and Video Demonstration',
      organization: 'Northern Ireland Clinical Education Centre',
      url: 'https://ceceducation.hscni.net/Course/Details/3615',
      accessedAt: '2026-12-14',
      notes: 'Adult professional course includes a video demonstration and subsequent supervised practice. Confirm current access, exact competency content, local laboratory requirements and reuse/accessibility terms.'
    }
  ],
  videoCandidateId: 'cec-adult-venepuncture-b057',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified adult nursing educator, phlebotomy lead and laboratory professional review.',
      'Confirm the current receiving-laboratory tube order, fill requirements, special preparation, specimen labelling and transport for each enabled jurisdiction.',
      'Confirm limb/site restrictions, device options, local competency, attempt limits and escalation rules.',
      'Review the complete CEC video/course, access requirements, adult applicability, supervised practice and rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-059',
  title: 'Removal of an authorized adult short peripheral IV cannula',
  level: 'Basic',
  category: 'Medication and basic vascular care',
  summary: 'Adult-focused routine removal of an authorized short peripheral IV catheter, including infusion/medication checks, catheter integrity, site care, escalation and documentation; locked pending clinical review.',
  population: 'Adults aged 18 years and over with an existing short peripheral intravenous catheter approved for removal',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To remove an adult short peripheral IV catheter safely when it is no longer required or removal is indicated under an authorized local pathway, while checking catheter integrity and recognizing complications.',
  indications: 'Use when a short peripheral IV catheter is no longer required or removal is indicated and the nurse is authorized under the current facility policy. Confirm ongoing treatment, medication/infusion implications and the reason for removal before starting. This procedure excludes PICCs, midlines, central venous catheters, arterial lines, dialysis access and management of suspected catheter fracture or complex complications.',
  equipment: [
    'The patient’s current treatment plan, medication/infusion record and local PIVC removal policy.',
    'Clean gloves and any additional PPE required by the patient’s precautions.',
    'Approved dressing-removal supplies if required by the dressing system.',
    'Clean gauze or sterile dressing material and an approved dressing for the removal site.',
    'Hand-hygiene supplies, waste container and a puncture-resistant sharps container if the device design requires sharps disposal.'
  ],
  steps: [
    'Confirm the device is a short peripheral IV catheter and that removal is authorized by the prescription, care plan or local nurse-led removal criteria. If it is a PICC, midline, central line, arterial line or dialysis access, stop and use the correct device-specific procedure.',
    'Review the reason for removal and confirm whether IV medication, fluid, contrast or another treatment is still required. Check for any medication or infusion implications and ensure an alternative access/treatment plan is arranged when clinically necessary.',
    'Identify the patient using the required identifiers. Explain the removal, obtain consent and ask about pain, swelling, leakage, burning, tenderness, numbness or other symptoms at the site.',
    'Before removing the catheter, inspect and assess the site and surrounding limb. If vesicant extravasation is suspected, do not automatically remove the catheter: stop/pause the infusion as directed and follow the agent-specific pathway, which may require temporary catheter retention for aspiration and/or antidote. Escalate promptly.',
    'Perform hand hygiene and apply clean gloves and any additional PPE required by the patient’s precautions. Position and support the limb so the catheter and tubing are not under tension.',
    'Stop the infusion and clamp/disconnect the administration set using the facility-approved aseptic process. Manage the tubing, pump and remaining medication/solution according to the medication and local disposal policy.',
    'Carefully loosen and remove the dressing while stabilizing the catheter and skin. Avoid pulling the catheter during dressing removal. If the dressing adheres to the catheter or skin, use the approved removal method and seek assistance rather than applying force.',
    'Stabilize the catheter hub and withdraw the catheter smoothly and steadily along the insertion path according to the device instructions. Do not force removal against resistance, cut the catheter, or manipulate the site. Stop and escalate if resistance, unexpected pain or suspected catheter damage occurs.',
    'Immediately inspect the removed catheter and confirm that the catheter tip and full device appear intact. If the catheter is incomplete or fracture is suspected, do not probe the site or massage the limb; secure the patient, seek urgent clinical review and follow the local retained-fragment pathway.',
    'Apply clean gauze or the locally approved dressing and gentle pressure until bleeding has stopped. Use additional pressure or escalation according to the patient’s bleeding risk and local policy. Apply a suitable dressing once haemostasis is achieved.',
    'Inspect the site after removal for bleeding, swelling, redness, discharge, pain or other abnormal findings. If infection, phlebitis, infiltration or another complication is suspected, follow the relevant local assessment/escalation pathway. Do not routinely send the catheter tip for culture unless clinically indicated and ordered under local policy.',
    'Dispose of the catheter, tubing, dressing and any sharps according to the device and facility waste policy. Perform hand hygiene and ensure the patient is comfortable and understands when to report bleeding, pain, swelling or other changes.',
    'Document the indication and authorization for removal, device/site, date/time, catheter integrity, site appearance, patient tolerance, dressing applied, infusion/medication actions, complications, people notified and follow-up plan.'
  ],
  safetyPrecautions: [
    'This procedure covers routine adult short peripheral IV catheter removal only. It does not cover PICC, midline, central venous, arterial or dialysis catheter removal, insertion, flushing or replacement.',
    'Confirm that IV therapy and medication implications have been reviewed before removal. Do not interrupt essential treatment or remove access needed for an imminent prescribed therapy without an authorized plan.',
    'If vesicant extravasation is suspected, do not automatically remove the catheter. Some drug-specific protocols require temporary retention for aspiration and/or antidote administration; follow the exact agent-specific pathway.',
    'Do not force a catheter against resistance, cut it, probe the insertion site or massage a suspected retained-fragment area. Stop and escalate if the catheter is damaged, incomplete or difficult to remove.',
    'Inspect the removed catheter for integrity. If the tip is not intact, treat this as an urgent complication and follow the local retained-fragment pathway.',
    'Use appropriate PPE and aseptic technique when disconnecting the infusion and handling the catheter. Follow local precautions for suspected infection or contaminated devices.',
    'Do not culture catheter tips routinely or prescribe a universal post-removal observation interval, dressing duration or removal schedule. Follow the local policy and clinical indication.',
    'Monitor bleeding risk and site response. Apply pressure until haemostasis is achieved and escalate persistent bleeding, significant swelling, pain, infection signs or patient deterioration.',
    'This is an educational draft, not authorization to practise independently. Current local PIVC policy, medication/infusion plan, device IFU, professional scope and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'who-pivc-guideline-2024',
      title: 'Guidelines for the prevention of bloodstream infections and other infections associated with the use of intravascular catheters: Part I — Peripheral catheters',
      organization: 'World Health Organization',
      url: 'https://www.who.int/publications/i/item/9789240093829',
      accessedAt: '2026-12-14',
      publicationDate: '2024-05-12',
      notes: 'Global evidence-informed guideline for peripheral catheter insertion, maintenance, access and removal. Adult recommendations require separate extraction and local review.'
    },
    {
      id: 'acsqhc-pivc-clinical-care-standard-2024',
      title: 'Management of Peripheral Intravenous Catheters Clinical Care Standard',
      organization: 'Australian Commission on Safety and Quality in Health Care',
      url: 'https://www.safetyandquality.gov.au/standards/clinical-care-standards/management-peripheral-intravenous-catheters',
      accessedAt: '2026-12-14',
      publicationDate: '2024',
      notes: 'Australian national PIVC standard covering indication, insertion, maintenance, assessment and removal. Jurisdiction-specific; local authorization and device IFUs remain necessary.'
    },
    {
      id: 'cdc-intravascular-catheter-prevention-summary-2024',
      title: 'Prevention of Intravascular Catheter-Related Infections: Summary of Recommendations',
      organization: 'US Centers for Disease Control and Prevention',
      url: 'https://www.cdc.gov/infection-control/hcp/intravascular-catheter-related-infections/summary-recommendations.html',
      accessedAt: '2026-12-14',
      notes: 'CDC recommendations cover education, catheter site assessment and infection prevention/removal when no longer needed. US guidance; local vascular-access policy and device IFUs remain necessary.'
    },
    {
      id: 'openrn-piv-removal-b059',
      title: 'Peripheral IV Removal — Clinical Nursing Skills Reference',
      organization: 'Open RN / NCBI Bookshelf',
      url: 'https://www.ncbi.nlm.nih.gov/sites/books/NBK594499/',
      accessedAt: '2026-12-14',
      notes: 'Open RN reference includes a peripheral IV removal checklist and a linked instructor demonstration. Verify the exact video, current local ANTT/removal policy and catheter scope before learner use.'
    }
  ],
  videoCandidateId: 'openrn-piv-removal-b059',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified adult vascular-access/infusion nurse and nursing educator review.',
      'Confirm local authorization criteria, infusion/medication checks and post-removal dressing/observation policy.',
      'Confirm the extravasation retention/aspiration/antidote boundary and retained-fragment escalation pathway.',
      'Watch the complete Open RN linked demonstration; verify exact removal technique, adult applicability, captions/accessibility and rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

 
// B-060: adult healthcare-provider BLS and AED skills. Local guideline/AED variant required before release.
procedureDrafts.push({
  id: 'B-060',
  title: 'Adult basic life support and automated external defibrillator use',
  videoCandidateId: 'aha-2025-bls-provider-practice-videos-b060',
  level: 'Basic',
  category: 'Emergency and resuscitation',
  summary: 'Adult-focused BLS and AED practical draft covering arrest recognition, emergency activation, high-quality CPR, AED safety, team coordination and documentation. Learner release requires one locally adopted 2025 guideline variant, exact AED model and practical competency assessment.',
  population: 'Adults aged 18 years and over with suspected cardiac arrest in a healthcare or approved first-responder setting',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To recognize suspected adult cardiac arrest, activate the local emergency response, initiate high-quality cardiopulmonary resuscitation and use an AED safely while the resuscitation team is mobilized.',
  indications: 'Use when an adult is unresponsive and not breathing normally, including abnormal gasping, or when the locally adopted adult BLS algorithm otherwise identifies suspected cardiac arrest. In healthcare settings, activate the facility emergency/resuscitation response and follow the locally adopted healthcare-professional algorithm. This draft is not a substitute for a current accredited BLS course or supervised manikin/AED competency assessment.',
  equipment: [
    'The facility emergency-call/code activation system and locally approved resuscitation response pathway.',
    'An available AED or AED trainer with the exact manufacturer instructions and pad set.',
    'Adult AED pads compatible with the device and patient; additional pads or accessories only when specified by the AED IFU.',
    'A firm support surface or facility-approved bed/CPR support system when available without delaying compressions.',
    'Appropriate PPE and barrier/ventilation equipment as specified by the selected BLS guideline and local infection-prevention policy.',
    'A resuscitation record or approved emergency documentation system.'
  ],
  steps: [
    'Ensure the immediate area is safe for the rescuer, patient and bystanders. Apply the local emergency PPE/infection-prevention precautions without creating avoidable delay in time-critical resuscitation.',
    'Recognize an unresponsive adult and activate the facility emergency response immediately using the sequence in the single guideline variant adopted by the facility. Shout for help and direct a named person to bring the AED/resuscitation equipment. Do not use a different council’s sequence as a substitute.',
    'Assess breathing and, for a trained healthcare professional where required by the selected algorithm, pulse within the time limit specified by that algorithm. Treat absent or abnormal breathing, including agonal gasping, as suspected cardiac arrest when the selected algorithm directs. If uncertain, activate the response and begin CPR according to the adopted pathway rather than delaying for repeated checks.',
    'Position the patient for effective CPR using the facility’s approved approach. Use a firm surface or bed/CPR support function when available, but do not delay initial compressions by moving the patient from a bed to the floor unless the selected guideline/local protocol specifically requires movement for effective resuscitation.',
    'Begin chest compressions on the lower half of the sternum using the heel of one hand with the other hand placed on top. Keep the arms straight, shoulders over the chest, compress at 100–120 per minute to a depth of approximately 5–6 cm in an average adult, allow full chest recoil and minimize interruptions. Follow the selected guideline for any patient-specific considerations.',
    'Provide ventilation and compression cycles according to the locally selected healthcare-professional BLS algorithm and the rescuer’s current training. For a trained provider using the standard adult 30:2 approach, give each breath over about one second and only enough to produce visible chest rise; avoid excessive ventilation. If unable or not trained to provide breaths, use the compression-only pathway allowed by the adopted guideline while help is summoned.',
    'As soon as the AED arrives, switch it on and follow its voice/visual prompts. Expose and prepare the chest as directed by the AED manufacturer. Apply the pads to the positions shown on the pads/device and ensure firm skin contact. Use an alternative approved pad position only when required by patient/device circumstances and the selected protocol.',
    'Ensure nobody is touching the patient while the AED analyses the rhythm or before a shock. If the AED advises a shock, make a clear verbal/visual safety check, confirm everyone is clear and deliver the shock exactly as directed by the device. If no shock is advised, follow the AED prompt. Do not delay the next CPR cycle for unnecessary checks.',
    'Immediately resume chest compressions after a shock or a no-shock instruction and continue CPR/AED cycles as directed by the AED and adopted algorithm. Keep interruptions as short as possible and coordinate compressor changes and role allocation according to local team policy.',
    'Continue until the patient shows signs of life/return of spontaneous circulation, the resuscitation team or EMS takes over, the scene becomes unsafe, the rescuer is physically unable to continue, or an authorized clinician terminates efforts under the local protocol. Do not independently decide to terminate resuscitation.',
    'If return of spontaneous circulation occurs or the patient begins breathing normally, stop compressions as directed by the selected algorithm, maintain appropriate airway/respiratory support within scope and transfer immediately to the local post-cardiac-arrest care pathway. Post-arrest treatment is outside this BLS procedure.',
    'Communicate clearly with the team using closed-loop communication and assigned roles. Record key times, recognition, emergency activation, CPR/AED actions, device prompts/shock delivery if available, response, handover and any deviations or complications in the approved resuscitation record.',
    'After the event, participate in the facility debrief and equipment reset/replacement process. Offer or access psychological support for staff and others affected by the resuscitation as appropriate.'
  ],
  safetyPrecautions: [
    'This draft covers adult BLS and AED use only. It excludes paediatric/neonatal algorithms, advanced life support, manual defibrillation, airway adjunct insertion, intubation, resuscitation medication, post-cardiac-arrest treatment and foreign-body airway obstruction management.',
    'Do not mix AHA, ERC or another national resuscitation council’s algorithms. Before learner release, the facility must select one current guideline edition and healthcare-professional algorithm for the jurisdiction and configure the exact local emergency-call process.',
    'The common adult compression targets in this draft do not replace the full selected algorithm, accredited training, device feedback or patient-specific local guidance. Use the AED manufacturer instructions for pad position, analysis and shock delivery.',
    'Do not delay emergency activation, CPR or AED use to complete documentation, obtain equipment that is not immediately available or perform repeated pulse/breathing checks.',
    'Do not touch the patient during AED rhythm analysis or shock delivery. Ensure all rescuers and bystanders are clear before a shock and resume CPR immediately when instructed.',
    'Remove or manage clothing, moisture, medication patches, jewellery or excess chest hair only as directed by the AED manufacturer and local protocol; ensure pads adhere correctly and do not place pads directly over an implanted device or medication patch when the device instructions specify an alternative position.',
    'Use appropriate barrier/PPE precautions while avoiding unnecessary delay. The selected guideline and local infection-prevention policy determine ventilation/barrier options and any special exposure controls.',
    'Do not independently interpret rhythms, use manual defibrillation, administer resuscitation medicines, insert advanced airway devices or terminate resuscitation under this BLS procedure.',
    'Video exposure alone does not establish competency. Learners require current instructor-led or otherwise formally assessed manikin CPR and AED-trainer practice, feedback, and local authorization.',
    'This is an educational draft, not authorization to practise independently. Current adopted resuscitation guideline, local emergency response plan, AED IFU, professional scope and formal competency validation take precedence.'
  ],
  sources: [
    {
      id: 'aha-2025-adult-bls-guideline',
      title: 'Part 7: Adult Basic Life Support — 2025 AHA Guidelines for CPR and ECC',
      organization: 'American Heart Association',
      url: 'https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support',
      accessedAt: '2026-12-14',
      publicationDate: '2025-10-22',
      notes: 'Current AHA adult BLS guideline for healthcare professionals and lay responders. It supersedes the 2020 full guideline except where specified; use only when AHA is the locally adopted council and choose the correct healthcare-professional algorithm.'
    },
    {
      id: 'erc-2025-adult-bls-guideline',
      title: 'European Resuscitation Council Guidelines 2025: Adult Basic Life Support',
      organization: 'European Resuscitation Council',
      url: 'https://www.erc.edu/media/wrhj5sye/gl2025-04-bls-e.pdf',
      accessedAt: '2026-12-14',
      publicationDate: '2025-06',
      notes: 'Current ERC adult BLS guideline. Its response sequence and operational details must remain a distinct variant; do not blend with AHA. Select only where ERC is the locally adopted council.'
    },
    {
      id: 'aha-2025-bls-guideline-highlights',
      title: 'Highlights of the 2025 AHA Guidelines for CPR and ECC',
      organization: 'American Heart Association',
      url: 'https://cpr.heart.org/-/media/CPR-Files/2025-documents-for-cpr-heart-edits-posting/Resuscitation-Science/252500_Hghlghts_2025ECCGuidelines.pdf',
      accessedAt: '2026-12-14',
      publicationDate: '2025',
      notes: 'Official summary of major changes and common adult BLS performance parameters. The full guideline and selected local algorithm remain controlling.'
    },
    {
      id: 'aha-2025-bls-provider-practice-videos-b060',
      title: 'BLS Provider Course Videos: Digital & Streaming (2025 Guidelines)',
      organization: 'American Heart Association',
      url: 'https://shopcpr.heart.org/bls-digital-video',
      accessedAt: '2026-12-14',
      notes: 'Official instructor/course video resource for adult healthcare-provider BLS and AED skills. Restricted course/instructor access; commercial reuse and general learner playback rights are not established. Link-only candidate pending review.'
    }
  ],
  videoStatus: 'restricted_official_course_video_candidate_practical_manikin_assessment_required',
  videoCandidateId: 'aha-2025-bls-provider-practice-videos-b060',
  guidelineVariants: [
    {
      id: 'aha-2025-hcp',
      guidelineId: 'aha-2025-adult-bls-guideline',
      audience: 'Healthcare professionals',
      releaseGate: 'Select only when the facility/jurisdiction adopts AHA 2025 and configure the in-hospital or out-of-hospital HCP algorithm plus exact AED IFU.'
    },
    {
      id: 'erc-2025-adult',
      guidelineId: 'erc-2025-adult-bls-guideline',
      audience: 'Healthcare professionals',
      releaseGate: 'Select only when the facility/jurisdiction adopts ERC 2025; retain the ERC response sequence and local emergency activation process without mixing AHA content.'
    }
  ],
  releaseGate: 'blocked_until_one_guideline_variant_and_exact_aed_model_are_selected_and_manikin_competency_is_approved',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Resuscitation council instructor and multidisciplinary resuscitation committee review.',
      'Select one locally adopted guideline variant (AHA 2025, ERC 2025 or another national council) and write/approve its exact healthcare-professional algorithm separately.',
      'Confirm the facility emergency-call/code activation sequence, in-hospital response roles and local AED/defibrillator model.',
      'Watch the official AHA video resource only if access/licensing permits; obtain an equivalent locally approved ERC/national-council video where required.',
      'Build instructor-led or formally assessed manikin CPR/AED practice and competency criteria; video-only completion is insufficient.',
      'Confirm paediatric/neonatal, FBAO, respiratory arrest with pulse, ALS and post-arrest content remain in separate governed procedures.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

 
// B-044: prescribed adult oxygen by standard nasal cannula only.
procedureDrafts.push({
  id: 'B-044',
  title: 'Administration of prescribed oxygen by adult nasal cannula',
  level: 'Basic',
  category: 'Respiratory and basic diagnostics',
  summary: 'Adult-focused setup and monitoring of prescribed oxygen via a standard low-flow nasal cannula, with explicit target, authorization, device and fire-safety boundaries; locked pending clinical review.',
  population: 'Adults aged 18 years and over prescribed supplemental oxygen by a standard nasal cannula',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To deliver prescribed supplemental oxygen through a standard nasal cannula using the authorized oxygen source and device settings while monitoring the patient and preventing oxygen-related harm.',
  indications: 'Use when a valid prescription or authorized standing protocol specifies a standard nasal cannula, target oxygen saturation range, flow or authorized titration instructions and monitoring plan. The procedure does not authorize independent oxygen initiation, target selection, flow titration, high-flow nasal oxygen or other oxygen interfaces.',
  equipment: [
    'A valid oxygen prescription or authorized protocol specifying the target saturation range, device, flow/authorized titration and monitoring plan.',
    'A compatible standard adult nasal cannula and oxygen tubing with the manufacturer instructions.',
    'A functioning wall oxygen outlet or approved cylinder and compatible flowmeter/regulator.',
    'Pulse oximeter and other monitoring equipment required by the patient’s plan and clinical condition.',
    'Oxygen-in-use/fire-safety signage and approved skin/pressure protection supplies when required.',
    'Hand-hygiene supplies and task-appropriate PPE.'
  ],
  steps: [
    'Review the valid oxygen prescription or authorized protocol. Confirm patient identity, indication, target saturation range, device, prescribed flow or authorized titration instructions, monitoring frequency and escalation criteria. If any element is absent or unclear, clarify before routine setup; in an emergency, activate the local emergency pathway.',
    'Explain the oxygen therapy and the nasal cannula, confirm consent and ask about nasal discomfort, skin sensitivity, previous oxygen use and any device-related concern. Check the patient’s current respiratory condition and oxygen saturation against the prescribed target without delaying urgent escalation.',
    'Perform hand hygiene and apply task-appropriate PPE. Check that the oxygen source, flowmeter/regulator, tubing and cannula are compatible, intact, clean and within service requirements. Confirm that the oxygen outlet/cylinder is functioning and the cylinder has sufficient supply if used.',
    'Select the prescribed standard nasal cannula and inspect the prongs, tubing and connectors for damage, obstruction, contamination or kinks. Do not substitute a high-flow nasal cannula, humidified high-flow system or another oxygen interface under this procedure.',
    'Connect the cannula tubing to the approved oxygen source and flowmeter. Set the flow only to the prescribed value or the value permitted by the authorized titration protocol. Confirm that oxygen is flowing using the approved method and that the tubing is not kinked or disconnected. Do not infer a flow from a generic chart.',
    'Position the prongs gently in the nostrils in the orientation shown by the device instructions. Route the tubing over or around the ears and adjust the slider/securement for a stable, comfortable fit without excessive tension or pressure on the ears, cheeks or nares.',
    'Check that the cannula remains correctly positioned, the patient can speak and breathe comfortably, the tubing is not trapped or pulled, and the oxygen source continues to deliver the prescribed flow. Address pressure areas or nasal irritation using the approved local method.',
    'Recheck oxygen saturation and the patient’s work of breathing, comfort, colour, mental status and response at the interval specified by the clinical plan and local policy. Compare the saturation with the prescribed target range; do not create a universal target or observation interval.',
    'If the saturation remains outside the prescribed target, the patient deteriorates, or the cannula/source fails, escalate promptly using the local oxygen/respiratory pathway. Change the flow or device only if authorized by the prescription or standing protocol; otherwise seek urgent clinical review.',
    'Use humidification only when it is prescribed or specifically indicated by the facility policy and compatible device instructions. Do not add water, saline or other fluid to the oxygen system unless the approved humidification device and local procedure direct it.',
    'Reinforce oxygen fire safety: no smoking, vaping, open flames or ignition sources near the patient or oxygen equipment; keep oils, grease and petroleum-based products away from oxygen equipment and follow the facility’s approved skin-care products and cylinder-storage policy.',
    'Document the prescription/target, device, prescribed flow or authorized change, oxygen source, saturation and patient response, monitoring, skin/comfort findings, education, any escalation and the person authorizing any change.'
  ],
  safetyPrecautions: [
    'This procedure covers a standard adult nasal cannula only. It does not cover high-flow nasal oxygen, Venturi masks, simple masks, non-rebreather/reservoir masks, tracheostomy oxygen, NIV or ventilator oxygen.',
    'Oxygen is a prescribed medication/therapy in many jurisdictions. Do not independently initiate, titrate, discontinue or select target saturation unless authorized by the current prescription, standing order and professional scope.',
    'Target saturation ranges differ by clinical condition and risk of hypercapnic respiratory failure. Use the patient-specific prescribed target and local pathway; do not hard-code a universal target.',
    'Do not infer or copy a universal flow rate from an online video, chart or another facility. The exact prescription, authorized titration pathway and cannula/device IFU control.',
    'Do not substitute a standard nasal cannula for a patient who requires a different delivery system or escalation of respiratory support. Recognize high inspiratory demand, severe distress or inadequate oxygenation and escalate.',
    'Check for pressure injury or irritation at the nares, cheeks and ears. Use only approved skin protection; avoid petroleum-based products around oxygen equipment.',
    'Oxygen supports combustion. Enforce no-smoking/no-flame precautions and keep oils, grease and ignition sources away from oxygen equipment. Secure cylinders and use approved regulators.',
    'Humidification, water type, bottle change and cleaning requirements are device- and policy-specific. Do not improvise a humidifier or add fluid to the system.',
    'This is an educational draft, not authorization to practise independently. Current prescription, local oxygen policy, device IFU, fire-safety requirements, professional scope and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'aarc-adult-oxygen-acute-care-2022',
      title: 'AARC Clinical Practice Guideline: Management of Adult Patients With Oxygen in the Acute Care Setting',
      organization: 'American Association for Respiratory Care',
      url: 'https://www.aarc.org/wp-content/uploads/2022/10/cpg-clinical-mangement-adult-o2-acute-settings.pdf',
      accessedAt: '2026-12-14',
      publicationDate: '2022-01',
      notes: 'Evidence-based adult acute-care oxygen guideline covering targets, monitoring, high-flow escalation and humidification. Its suggested target ranges are not copied as universal instructions; patient-specific prescription and local policy control.'
    },
    {
      id: 'bts-oxygen-guideline-adults-2017',
      title: 'British Thoracic Society Guideline for oxygen use in adults in healthcare and emergency settings',
      organization: 'British Thoracic Society / BMJ Open Respiratory Research',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5531304/',
      accessedAt: '2026-12-14',
      publicationDate: '2017',
      notes: 'UK adult oxygen guidance covering controlled oxygen, target ranges, device selection, monitoring and safety. Older guidance; reconcile with current jurisdictional policy and newer evidence.'
    },
    {
      id: 'south-africa-respiratory-devices-appendix-vi-2026',
      title: 'Appendix VI — Devices for Respiratory Conditions, review version 1.2',
      organization: 'South African National Department of Health',
      url: 'https://www.health.gov.za/wp-content/uploads/2026/10/Appendix-VI-Devices-for-Respiratory-Conditions-2025-9-Review-Version-1.2-29-September-2026.pdf',
      accessedAt: '2026-12-14',
      publicationDate: '2026-09-29',
      notes: 'South African national device guidance for respiratory equipment, including nasal cannula and oxygen delivery. Jurisdiction-specific; device IFU and local prescription remain controlling.'
    },
    {
      id: 'doctor-aliya-oxygen-therapy-b044-b045',
      title: 'Oxygen Therapy — Nasal Cannula and Simple Mask Setup',
      organization: 'DOCTOR ALIYA',
      url: 'https://www.youtube.com/watch?v=fQBuETHDGBU',
      accessedAt: '2026-12-14',
      publicationDate: '2026-11',
      notes: 'Independent adult device demonstration candidate covering both cannula and simple-mask segments. Review the cannula segment separately against the exact local prescription/device IFU; no reuse rights assumed.'
    }
  ],
  videoCandidateId: 'doctor-aliya-oxygen-therapy-b044-b045',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified adult respiratory nurse/respiratory therapist and prescribing clinician review.',
      'Confirm target saturation, flow/authorized titration, monitoring and escalation controls for each enabled jurisdiction/facility.',
      'Confirm exact nasal cannula, flowmeter, cylinder and humidification device instructions.',
      'Watch the full nasal-cannula segment and verify every setting against the selected local policy and device IFU; verify captions and rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-045',
  title: 'Administration of prescribed oxygen by adult simple face mask',
  level: 'Basic',
  category: 'Respiratory and basic diagnostics',
  summary: 'Adult-focused setup and monitoring of prescribed oxygen via a standard simple face mask, with explicit manufacturer minimum-flow, target, authorization and fire-safety boundaries; locked pending clinical review.',
  population: 'Adults aged 18 years and over prescribed supplemental oxygen by a standard simple face mask',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To deliver prescribed supplemental oxygen through a standard simple face mask using the correct device and manufacturer-approved operating conditions while monitoring patient response and preventing avoidable harm.',
  indications: 'Use only when a valid prescription or authorized protocol specifies a standard simple face mask, target oxygen saturation range, flow and monitoring plan. Confirm the mask is appropriate for the patient and the prescribed flow meets the exact manufacturer minimum. This procedure excludes Venturi masks, non-rebreather/reservoir masks, aerosol masks, NIV and high-flow systems.',
  equipment: [
    'A valid oxygen prescription or authorized protocol specifying target saturation range, simple-mask device, prescribed flow and monitoring plan.',
    'A compatible standard adult simple face mask with elastic strap, oxygen tubing and manufacturer instructions.',
    'A functioning wall oxygen outlet or approved cylinder with compatible flowmeter/regulator.',
    'Pulse oximeter and other monitoring equipment required by the patient’s plan and clinical condition.',
    'Approved skin/pressure protection supplies and oxygen-in-use/fire-safety signage where required.',
    'Hand-hygiene supplies and task-appropriate PPE.'
  ],
  steps: [
    'Review the valid oxygen prescription or authorized protocol. Confirm patient identity, indication, target saturation range, device type, prescribed flow, monitoring frequency and escalation criteria. If the mask type or flow is unclear, clarify before routine setup; activate the emergency pathway if the patient is critically unwell.',
    'Explain the mask and oxygen therapy, confirm consent and ask about claustrophobia, nausea, facial discomfort, skin sensitivity or difficulty tolerating a mask. Check the patient’s respiratory condition and saturation against the prescribed target without delaying urgent escalation.',
    'Perform hand hygiene and apply task-appropriate PPE. Confirm the prescribed device is a standard simple face mask, not a Venturi, non-rebreather/reservoir, aerosol or other mask. Inspect the mask, tubing, elastic strap and connectors for damage, obstruction or contamination.',
    'Read the exact manufacturer instructions and identify the minimum operating flow for that specific simple mask. Confirm the prescribed flow meets or exceeds the manufacturer minimum. If the order is below the device minimum or conflicts with the IFU, do not run the mask at an unsafe setting; seek an authorized alternative device/order and escalate as appropriate.',
    'Connect the mask tubing to the approved oxygen source and flowmeter. Set the prescribed flow only when it meets the device IFU and authorized local protocol. Confirm oxygen is flowing and that tubing is not kinked, trapped or disconnected. Do not infer a universal simple-mask flow setting.',
    'Position the mask over the patient’s nose and mouth with the vents unobstructed. Secure the strap comfortably and adjust for a stable fit without excessive pressure on the bridge of the nose, cheeks or ears. Do not cover the mask’s exhalation ports or modify the mask.',
    'Check patient comfort, mask fit, oxygen source function and prescribed flow. Observe for air leaks, displacement, pressure areas, anxiety or inability to tolerate the interface. Provide reassurance and seek an authorized alternative if the patient cannot use the mask safely.',
    'Recheck oxygen saturation, work of breathing, respiratory rate, mental status, comfort and response at the interval specified by the care plan and local policy. Compare saturation with the prescribed target; do not create a universal target or observation interval.',
    'If saturation remains outside the prescribed target, the patient deteriorates, or the mask/source fails, escalate promptly through the local oxygen/respiratory pathway. Change the flow or interface only if authorized by the prescription or standing protocol; do not substitute a Venturi or reservoir mask without an appropriate order/protocol.',
    'Check skin and pressure points around the nose, cheeks and ears during ongoing care. Apply approved pressure protection and maintain mask position without blocking vents. If the mask must be removed for eating, drinking or communication, follow the patient-specific oxygen plan and maintain appropriate monitoring/support.',
    'Reinforce oxygen fire safety: no smoking, vaping, open flames or ignition sources near the patient or equipment; keep oils, grease and petroleum-based products away from oxygen equipment and follow approved cylinder storage/handling policy.',
    'Document the prescription/target, exact mask type, manufacturer minimum-flow check, prescribed flow, oxygen source, saturation and patient response, monitoring, fit/skin findings, education, escalation and the person authorizing any change.'
  ],
  safetyPrecautions: [
    'This procedure covers a standard simple adult oxygen face mask only. It does not cover Venturi masks, non-rebreather/reservoir masks, aerosol masks, NIV, high-flow nasal oxygen or ventilator oxygen.',
    'The prescribed flow must meet the exact mask manufacturer’s minimum operating flow. Do not use one generic minimum or reduce flow below the IFU requirement; clarify conflicting orders and use an authorized alternative.',
    'Do not independently initiate, titrate, discontinue or select oxygen targets unless authorized by the current prescription, standing order and professional scope.',
    'Target saturation ranges differ by clinical condition and risk of hypercapnic respiratory failure. Use the patient-specific prescribed target and local pathway; do not hard-code a universal target.',
    'Do not cover or obstruct the mask’s exhalation ports. Do not modify the mask or use it as a substitute for a Venturi, reservoir or other specified device.',
    'If the patient is unable to tolerate the mask, has severe distress, persistent hypoxaemia or deteriorates, escalate and obtain an authorized alternative device/support pathway rather than repeatedly adjusting the mask outside scope.',
    'Check pressure areas at the bridge of the nose, cheeks and ears. Use approved skin protection and avoid excessive strap tension.',
    'Oxygen supports combustion. Enforce no-smoking/no-flame precautions and keep oils, grease and ignition sources away from oxygen equipment. Secure cylinders and use approved regulators.',
    'This is an educational draft, not authorization to practise independently. Current prescription, local oxygen policy, exact mask IFU, fire-safety requirements, professional scope and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'aarc-adult-oxygen-acute-care-2022',
      title: 'AARC Clinical Practice Guideline: Management of Adult Patients With Oxygen in the Acute Care Setting',
      organization: 'American Association for Respiratory Care',
      url: 'https://www.aarc.org/wp-content/uploads/2022/10/cpg-clinical-mangement-adult-o2-acute-settings.pdf',
      accessedAt: '2026-12-14',
      publicationDate: '2022-01',
      notes: 'Evidence-based adult acute-care oxygen guideline covering targets, monitoring, high-flow escalation and humidification. Its suggested target ranges are not copied as universal instructions; patient-specific prescription and local policy control.'
    },
    {
      id: 'bts-oxygen-guideline-adults-2017',
      title: 'British Thoracic Society Guideline for oxygen use in adults in healthcare and emergency settings',
      organization: 'British Thoracic Society / BMJ Open Respiratory Research',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5531304/',
      accessedAt: '2026-12-14',
      publicationDate: '2017',
      notes: 'UK adult oxygen guidance covering device selection, controlled oxygen, monitoring and safety. Older guidance; reconcile with current jurisdictional policy and newer evidence.'
    },
    {
      id: 'south-africa-respiratory-devices-appendix-vi-2026',
      title: 'Appendix VI — Devices for Respiratory Conditions, review version 1.2',
      organization: 'South African National Department of Health',
      url: 'https://www.health.gov.za/wp-content/uploads/2026/10/Appendix-VI-Devices-for-Respiratory-Conditions-2025-9-Review-Version-1.2-29-September-2026.pdf',
      accessedAt: '2026-12-14',
      publicationDate: '2026-09-29',
      notes: 'South African national device guidance for respiratory equipment, including oxygen delivery devices. Jurisdiction-specific; device IFU and local prescription remain controlling.'
    },
    {
      id: 'doctor-aliya-simple-mask-oxygen-b045',
      title: 'Oxygen Therapy — Simple Face Mask Setup',
      organization: 'DOCTOR ALIYA',
      url: 'https://www.youtube.com/watch?v=fQBuETHDGBU',
      accessedAt: '2026-12-14',
      publicationDate: '2026-11',
      notes: 'Independent adult simple-mask demonstration candidate. Review this segment separately, verify manufacturer minimum flow and all settings against local policy and exact device IFU; no reuse rights assumed.'
    }
  ],
  videoCandidateId: 'doctor-aliya-simple-mask-oxygen-b045',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified adult respiratory nurse/respiratory therapist and prescribing clinician review.',
      'Confirm the exact simple-mask manufacturer minimum-flow and prescribed-flow requirements for each device/facility.',
      'Confirm target saturation, monitoring and escalation controls for each enabled jurisdiction/facility.',
      'Watch the full simple-mask segment and verify every setting against the selected local policy and exact device IFU; verify captions and rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

 
// B-002: donning task-appropriate PPE; exact ensemble and sequence are local-policy controlled.
procedureDrafts.push({
  id: 'B-002',
  title: 'Donning task-appropriate personal protective equipment',
  level: 'Basic',
  category: 'Infection prevention and control',
  summary: 'Adult-care practical draft for selecting and putting on PPE according to task exposure and transmission precautions, with local ensemble/sequence and respirator-fit gates; locked pending clinical review.',
  population: 'Healthcare personnel providing care to adults aged 18 years and over',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To select and don the PPE required for a specific care activity and patient precaution while reducing occupational exposure and preventing contamination.',
  indications: 'Use before a care activity when the task-based risk assessment, standard precautions or transmission-based precautions require one or more PPE items. The PPE ensemble, product standards, donning sequence and respiratory protection requirements must come from the current jurisdiction/facility policy and exact product instructions.',
  equipment: [
    'The current facility PPE matrix, task risk assessment and any transmission-based isolation instruction.',
    'The exact locally approved PPE ensemble: gloves, gown/apron, mask or respirator, eye/face protection and any other required items.',
    'Respirator fit-test record and model/size approved under the facility respiratory-protection programme when a tight-fitting respirator is required.',
    'A designated clean donning area with mirror or observer support where the local procedure requires it.',
    'Hand-hygiene supplies and the approved waste container for damaged or unsuitable PPE.'
  ],
  steps: [
    'Identify the planned care activity and patient precautions. Assess anticipated contact with blood/body fluids, mucous membranes, non-intact skin, contaminated equipment, splash/spray and respiratory/infectious exposure. Check the current facility PPE matrix rather than selecting every PPE item by default.',
    'Confirm the required PPE ensemble, product standard, size and donning sequence for the exact setting and task. If the required item is unavailable, damaged or the sequence is unclear, stop and obtain the approved alternative or IPC guidance before entering the exposure area.',
    'Perform hand hygiene and ensure hands are dry before handling PPE. Remove or secure items that may interfere with fit or become contaminated, following local policy.',
    'Inspect each PPE item for correct type, size, integrity, expiry where applicable and compatibility with other items. Check that a respirator is an approved model/size for which the wearer has passed the required fit test.',
    'Don the gown/apron and other body protection in the exact order specified by the local procedure. Secure fastenings without leaving unintended skin/clothing exposure and avoid touching the contaminated outer surfaces after donning.',
    'Don the mask or respirator according to its manufacturer instructions and the facility sequence. For a tight-fitting respirator, perform the required user seal check each time it is donned; a seal check does not replace formal fit testing.',
    'Apply eye/face protection and any other required PPE in the locally approved sequence. Ensure goggles/face shield do not displace the mask/respirator or interfere with vision and communication.',
    'Don gloves last or at the point specified by the facility sequence. Select the glove type and size appropriate to the task; extend cuffs over gown sleeves only when the approved ensemble requires it.',
    'Check the complete ensemble with a mirror or trained observer when required. Confirm coverage, fit, mobility, vision, respirator seal and that no item is damaged or incompatible. Correct problems before patient contact.',
    'Perform hand hygiene at any additional point required by the local procedure and proceed with the planned activity while avoiding unnecessary contact with clean PPE surfaces or environmental contamination.',
    'If PPE tears, becomes wet/contaminated, loses fit or is displaced during care, stop safely and follow the local replacement/doffing pathway before continuing.'
  ],
  safetyPrecautions: [
    'There is no universal PPE ensemble or donning sequence for every task, organism, country or facility. Do not publish a single global sequence; the approved local matrix and transmission-based precautions control.',
    'Gloves do not replace hand hygiene. Perform hand hygiene at the required moments before and after PPE use and patient-care activities.',
    'A surgical mask is not interchangeable with a fit-tested respirator. Use the respiratory protection programme and exact local airborne-precaution requirements.',
    'A user seal check is not a substitute for formal respirator fit testing. Facial hair, eyewear, head coverings and other items may affect fit; follow the local respiratory-protection programme.',
    'Do not reuse or extend use of single-use PPE unless a formally approved contingency policy and manufacturer/regulatory requirements authorize it.',
    'Do not enter an isolation or exposure area with missing, damaged, incorrectly sized or incompatible PPE. Seek the approved alternative and IPC advice.',
    'This is an educational draft, not authorization to practise independently. Current local IPC policy, occupational-safety law, PPE standards, manufacturer IFU and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'who-standard-precautions-2022',
      title: 'Standard precautions for the prevention and control of infections: aide-memoire',
      organization: 'World Health Organization',
      url: 'https://iris.who.int/bitstream/handle/10665/356855/WHO-UHL-IHS-IPC-2022.1-eng.pdf',
      accessedAt: '2026-12-14',
      publicationDate: '2022',
      notes: 'Global standard-precautions framework including risk-based PPE and hand hygiene. It does not establish a universal PPE ensemble or donning sequence.'
    },
    {
      id: 'cdc-core-infection-prevention-practices',
      title: 'Core Infection Prevention and Control Practices for Safe Healthcare Delivery in All Settings',
      organization: 'US Centers for Disease Control and Prevention',
      url: 'https://www.cdc.gov/infection-control/hcp/core-practices/',
      accessedAt: '2026-12-14',
      publicationDate: '2024 page; current page checked 2026-12-14',
      notes: 'US public-health framework for standard precautions, PPE risk assessment, respiratory hygiene, cleaning and reprocessing. Local policy and occupational-safety rules remain controlling.'
    }
  ],
  videoStatus: 'no_video_approved_original_local_ensemble_demonstration_required',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Local infection-prevention lead approval of the exact PPE matrix, product standards and donning sequence.',
      'Respiratory-protection programme approval for fit testing, seal checks, respirator model and use conditions.',
      'Verify the ensemble against local product inventory and manufacturer instructions.',
      'Produce a practical video using the approved local ensemble and sequence; no universal sequence should be implied.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-003',
  title: 'Doffing personal protective equipment safely',
  level: 'Basic',
  category: 'Infection prevention and control',
  summary: 'Adult-care practical draft for removing task-specific PPE while minimizing self-contamination, with exact sequence, location and respirator-removal rules controlled by local policy; locked pending clinical review.',
  population: 'Healthcare personnel completing care of adults aged 18 years and over',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To remove and dispose of task-specific PPE in a controlled manner while reducing contamination of skin, clothing, mucous membranes and the environment.',
  indications: 'Use after a care activity or when PPE must be changed, following the exact doffing sequence and location approved for the patient precautions, PPE ensemble and facility. Doffing is ensemble- and setting-specific; this draft does not define a universal numbered order.',
  equipment: [
    'The current facility doffing procedure for the exact PPE ensemble and transmission precautions.',
    'The designated doffing area and any observer/checklist required by local policy.',
    'Approved waste containers and any reusable-PPE collection/reprocessing container.',
    'Hand-hygiene supplies and approved skin/occupational-health supplies for contamination events.',
    'The exact PPE manufacturer instructions where removal technique is product-specific.'
  ],
  steps: [
    'Before leaving the care area, identify the exact PPE ensemble and check the facility procedure for where each item must be removed. Confirm whether the respirator must remain in place until after leaving the room or designated contaminated area.',
    'Move to the designated doffing location and avoid touching clean surfaces, personal items or the face. If a trained observer or buddy is required, use the local checklist and verbal prompts.',
    'Remove PPE in the exact sequence specified for the ensemble and organism. Do not substitute a generic online sequence or combine steps from a different PPE set.',
    'Use the approved technique to remove gloves and other contaminated items without touching exposed skin or clothing with contaminated outer surfaces. If skin or clothing is contaminated, stop and follow the local exposure/contamination response.',
    'Remove gown/apron and eye/face protection using the designated straps, ties or clean areas specified by the manufacturer and local procedure. Avoid snapping, shaking or creating splash/aerosol contamination.',
    'Perform hand hygiene at each point specified by the local sequence, including immediately after removal of contaminated gloves or other high-risk items when required.',
    'Remove the mask/respirator at the location and time specified by the transmission-based precaution and respiratory-protection policy. Do not touch the front/filter surface; handle by straps or designated clean parts.',
    'Discard single-use PPE into the correct waste stream and place reusable PPE in the approved closed collection container for reprocessing. Do not carry contaminated PPE into clean areas or take it home.',
    'Perform final hand hygiene after all PPE has been removed and before touching clean equipment, documentation devices or personal items. Follow local instructions for changing contaminated clothing or showering after a significant exposure.',
    'If a breach, splash, tear, needlestick or suspected self-contamination occurs, stop and activate the facility occupational exposure/IPC pathway promptly. Record and report the incident as required.',
    'Check that the doffing area is left safe and that reusable equipment is sent for approved reprocessing. Document/report completion only where local policy requires a record.'
  ],
  safetyPrecautions: [
    'There is no universal doffing sequence. The exact order, location, observer requirement and point of respirator removal depend on the PPE ensemble, organism, task and local policy.',
    'Avoid touching the front of a mask/respirator, contaminated glove surfaces, gown exterior or eye protection surfaces. Do not shake or snap contaminated PPE.',
    'Hand hygiene is required at the locally specified points and after complete PPE removal. Gloves do not replace hand hygiene.',
    'Do not reuse single-use PPE or carry contaminated PPE into clean areas unless a formally approved contingency policy and product requirements explicitly authorize it.',
    'For high-consequence pathogens or enhanced PPE ensembles, use the dedicated trained-observer procedure and competency validation; this basic draft is not sufficient.',
    'Report any exposure or contamination breach immediately through occupational health and IPC pathways. Do not delay post-exposure assessment.',
    'This is an educational draft, not authorization to practise independently. Current local IPC policy, occupational-safety law, PPE manufacturer instructions and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'who-standard-precautions-2022',
      title: 'Standard precautions for the prevention and control of infections: aide-memoire',
      organization: 'World Health Organization',
      url: 'https://iris.who.int/bitstream/handle/10665/356855/WHO-UHL-IHS-IPC-2022.1-eng.pdf',
      accessedAt: '2026-12-14',
      publicationDate: '2022',
      notes: 'Global standard-precautions framework. Specific doffing sequences remain governed by national/facility PPE policy and product instructions.'
    },
    {
      id: 'cdc-core-infection-prevention-practices',
      title: 'Core Infection Prevention and Control Practices for Safe Healthcare Delivery in All Settings',
      organization: 'US Centers for Disease Control and Prevention',
      url: 'https://www.cdc.gov/infection-control/hcp/core-practices/',
      accessedAt: '2026-12-14',
      publicationDate: '2024 page; current page checked 2026-12-14',
      notes: 'US public-health framework for PPE and standard precautions. It does not replace local doffing policy.'
    }
  ],
  videoStatus: 'no_video_approved_original_local_doffing_sequence_demonstration_required',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Local infection-prevention lead approval of the exact doffing sequence and location for each PPE ensemble.',
      'Respiratory-protection programme confirmation of respirator-removal location/timing.',
      'Confirm observer requirements, reusable PPE collection and occupational-exposure pathway.',
      'Produce a practical video using the approved local sequence; do not imply one universal sequence.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-004',
  title: 'Safe handling and disposal of clinical sharps',
  level: 'Basic',
  category: 'Infection prevention and control',
  summary: 'Practical draft for safe point-of-use handling and disposal of clinical sharps, with local container and exposure-response requirements; locked pending clinical review.',
  population: 'Healthcare personnel handling clinical sharps during care of adults aged 18 years and over',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To prevent sharps injuries and bloodborne pathogen exposure through safe preparation, handling, immediate disposal and prompt response to sharps incidents.',
  indications: 'Use whenever a needle, lancet, scalpel or other sharp instrument is prepared, used, passed, transported or discarded during clinical care. Follow the local sharps safety policy and the specific device instructions.',
  equipment: [
    'An approved, puncture-resistant, leak-resistant and closable sharps container of the correct type and size for the device.',
    'A designated point-of-use container position within safe reach and below any local height/reach limit.',
    'Safety-engineered sharps devices where available and approved.',
    'Task-appropriate PPE and hand-hygiene supplies.',
    'Access to the facility needlestick/sharps exposure and occupational-health pathway.'
  ],
  steps: [
    'Before starting the procedure, identify the correct sharps container and place it at the point of use where it can be reached without carrying an exposed sharp. Check that the container is stable, correctly assembled, not damaged and below its locally defined fill line.',
    'Select and inspect the correct safety-engineered device for the procedure. Activate the safety feature according to the manufacturer instructions as soon as the sharp has completed its intended use.',
    'Keep the sharp visible and under control throughout the task. Do not pass an exposed sharp hand-to-hand when an approved neutral-zone or tray method is available; follow the local safe-passing procedure.',
    'Do not recap, bend, break, shear, remove or manually manipulate a used needle. Do not leave an exposed sharp on a bed, trolley, tray, linen or work surface.',
    'Dispose of the entire used sharp immediately into the correct sharps container at the point of use. Keep hands behind the sharp tip and do not force an item into a full or obstructed container.',
    'Close or replace the sharps container when it reaches the manufacturer/facility fill line or the local replacement criterion. Do not shake, compress, reopen or push down contents to create more space.',
    'If a sharp is found loose or in an unsafe location, restrict access and use the approved trained-person recovery method and equipment. Do not pick up an exposed sharp by hand or ask an untrained person to handle it.',
    'If a needlestick or sharps injury occurs, stop the task, provide immediate first aid as specified by the facility protocol and report promptly to occupational health/IPC for risk assessment and time-critical post-exposure management.',
    'Perform hand hygiene and dispose of PPE/waste according to local policy. Document the sharps injury or near miss using the facility reporting system and participate in follow-up review.'
  ],
  safetyPrecautions: [
    'Never recap, bend, break, shear or manually remove a used needle. Do not leave sharps unattended or carry an exposed sharp across the clinical area.',
    'Use the correct approved container at point of use. Container type, mounting height, fill line, closure and replacement arrangements are jurisdiction/facility and manufacturer-specific.',
    'Do not overfill or push contents down. Never reach into a sharps container or attempt to retrieve an item by hand.',
    'Use safety-engineered devices and neutral-zone passing where approved. Training and device-specific competency are required.',
    'Do not handle an exposed sharp found in linen, waste or on the floor by hand. Isolate the area and follow the trained recovery procedure.',
    'Treat every sharps injury as time-sensitive. Immediate first aid and urgent occupational-health assessment must follow the local exposure pathway; do not delay reporting.',
    'This is an educational draft, not authorization to practise independently. Current occupational-safety law, facility sharps policy, container IFU, device instructions and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'who-standard-precautions-2022',
      title: 'Standard precautions for the prevention and control of infections: aide-memoire',
      organization: 'World Health Organization',
      url: 'https://iris.who.int/bitstream/handle/10665/356855/WHO-UHL-IHS-IPC-2022.1-eng.pdf',
      accessedAt: '2026-12-14',
      publicationDate: '2022',
      notes: 'Global standard precautions include safe injection practices and sharps safety; local occupational-safety rules control container specifications and exposure management.'
    },
    {
      id: 'cdc-safe-injection-practices-2026',
      title: 'Preventing Unsafe Injection Practices',
      organization: 'US Centers for Disease Control and Prevention',
      url: 'https://www.cdc.gov/injection-safety/hcp/clinical-safety/',
      accessedAt: '2026-12-14',
      publicationDate: '2026-12-02',
      notes: 'CDC provider guidance on safe injection equipment and prevention of bloodborne pathogen transmission. Local sharps and occupational-safety policy remains controlling.'
    },
    {
      id: 'osha-bloodborne-pathogens-standard-2026',
      title: 'Bloodborne Pathogens Standard, 29 CFR 1910.1030',
      organization: 'US Occupational Safety and Health Administration',
      url: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1030',
      accessedAt: '2026-12-14',
      notes: 'US occupational safety regulation covering exposure control, safer devices, sharps containers and post-exposure follow-up. US law only; not a global legal standard.'
    }
  ],
  videoStatus: 'no_video_approved_original_point_of_use_sharps_demo_required',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Local IPC/occupational-health review of container type, fill line, placement, safety devices and exposure pathway.',
      'Confirm jurisdictional occupational-safety rules and approved post-exposure workflow.',
      'Produce a practical video showing point-of-use disposal and prohibited handling practices using local equipment.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-005',
  title: 'Cleaning and disinfection of reusable healthcare equipment between patients',
  level: 'Basic',
  category: 'Infection prevention and control',
  summary: 'Practical draft for between-patient cleaning and disinfection of reusable non-critical healthcare equipment using exact manufacturer instructions and facility-approved products; locked pending clinical review.',
  population: 'Healthcare personnel responsible for reusable equipment used in adult patient care',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To reduce cross-transmission by cleaning and disinfecting reusable healthcare equipment between patients using the correct product, method and contact time.',
  indications: 'Use after each patient use or at the frequency specified by the device manufacturer and facility IPC policy for reusable equipment. Confirm the device classification, whether it is single-use or reusable, and the required level of reprocessing before starting.',
  equipment: [
    'The exact equipment manufacturer instructions for use and facility reprocessing/cleaning policy.',
    'The facility-approved compatible detergent/disinfectant with current label and safety data sheet.',
    'Manufacturer-approved wipes, cloths, brushes or other cleaning accessories.',
    'PPE specified by the product safety data and local IPC risk assessment.',
    'A designated dirty-to-clean workflow area, waste containers and hand-hygiene supplies.'
  ],
  steps: [
    'Identify the equipment, its intended patient contact and whether it is single-use, reusable non-critical or requires specialist reprocessing. Check the device IFU and facility policy for the required cleaning/disinfection method before use.',
    'Remove the equipment from patient use and transport it to the designated cleaning area using the facility’s safe dirty-equipment pathway. Do not place contaminated equipment on a clean trolley or clean storage surface.',
    'Perform hand hygiene and don PPE required by the contamination risk, product safety data and local policy. Inspect the device for damage, cracks, fluid ingress or other defects that may prevent safe cleaning.',
    'Select only a facility-approved cleaning/disinfection product that is compatible with the device material and intended pathogen-risk level. Verify dilution, expiry, required wet contact time, rinsing and drying instructions on the exact product label and device IFU.',
    'Remove visible soil and organic material using the approved detergent and cleaning method before disinfection when required. Pay attention to joints, handles, buttons, probes and other high-touch areas without immersing or wetting components that the IFU identifies as non-immersible.',
    'Apply the approved disinfectant to all required surfaces using the product-specific method. Keep the surface visibly wet for the full label contact time; do not estimate or shorten the time. Reapply product as directed if the surface dries before the required contact time is complete.',
    'Rinse, dry or allow the equipment to air-dry only as directed by the device IFU and disinfectant label. Do not use an unapproved chemical, heat source or compressed-air method that may damage the device or create exposure.',
    'Inspect the equipment after cleaning for residual soil, moisture, damage or malfunction. Remove defective equipment from service and report it through the facility maintenance/IPC pathway.',
    'Store or return the clean equipment to the designated clean area in a way that prevents recontamination. Keep clean and dirty equipment physically separated and identify reprocessed equipment where local policy requires.',
    'Remove PPE safely, perform hand hygiene and document cleaning/reprocessing where the device or facility requires a record. Report product incompatibility, supply problems or a missed cleaning step before the equipment is reused.'
  ],
  safetyPrecautions: [
    'This procedure covers reusable non-critical equipment between patients only. Critical/semi-critical devices, endoscopes, respiratory circuits, surgical instruments, ultrasound probes requiring high-level disinfection and single-use devices require separate reprocessing procedures.',
    'The exact disinfectant, concentration, wet contact time, rinsing, drying and compatibility are product- and device-specific. Do not publish a universal chemical concentration or contact time.',
    'Cleaning must remove visible soil before disinfection when required. Disinfection does not compensate for inadequate cleaning.',
    'Never mix cleaning chemicals or decant them into unlabelled containers. Follow the safety data sheet, ventilation and PPE instructions.',
    'Do not immerse electronic devices, probes or components unless the manufacturer IFU explicitly permits it. Remove damaged equipment from service.',
    'Keep dirty and clean equipment separate throughout transport, cleaning and storage. Do not return a device to patient care until all required steps are complete.',
    'This is an educational draft, not authorization to practise independently. Current device IFU, approved disinfectant label, facility reprocessing policy, occupational-safety rules and qualified IPC approval take precedence.'
  ],
  sources: [
    {
      id: 'who-standard-precautions-2022',
      title: 'Standard precautions for the prevention and control of infections: aide-memoire',
      organization: 'World Health Organization',
      url: 'https://iris.who.int/bitstream/handle/10665/356855/WHO-UHL-IHS-IPC-2022.1-eng.pdf',
      accessedAt: '2026-12-14',
      publicationDate: '2022',
      notes: 'Global standard-precautions framework includes environmental cleaning and equipment reprocessing. Exact products, contact times and device compatibility remain local/IFU controlled.'
    },
    {
      id: 'who-environmental-cleaning-2019',
      title: 'Environmental Cleaning and Infection Prevention and Control in Health Care Facilities in Resource-Limited Settings',
      organization: 'World Health Organization',
      url: 'https://www.who.int/publications/i/item/9789241515085',
      accessedAt: '2026-12-14',
      publicationDate: '2019',
      notes: 'WHO technical guidance for environmental cleaning programmes and processes in healthcare facilities. It does not replace device-specific reprocessing instructions.'
    },
    {
      id: 'cdc-environmental-cleaning-2024',
      title: 'Environmental Cleaning Procedures and Disinfection in Healthcare Settings',
      organization: 'US Centers for Disease Control and Prevention',
      url: 'https://www.cdc.gov/infection-control/hcp/environmental-control/cleaning-and-disinfecting-environmental-surfaces.html',
      accessedAt: '2026-12-14',
      publicationDate: '2024',
      notes: 'CDC guidance on environmental cleaning and disinfection in healthcare. US reference; product label, device IFU and facility policy control exact implementation.'
    }
  ],
  videoStatus: 'no_video_approved_original_device_specific_cleaning_demo_required',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Local IPC/reprocessing and biomedical engineering review of device classifications and approved products.',
      'Verify exact device IFUs, disinfectant label contact times, compatibility, rinse/dry and storage instructions.',
      'Confirm role boundaries between bedside cleaning, environmental services and specialist reprocessing staff.',
      'Produce a practical video using an approved non-critical device and local disinfectant; no generic chemical settings.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-006',
  title: 'Management of a blood or body-fluid spill in a healthcare area',
  level: 'Basic',
  category: 'Infection prevention and control',
  summary: 'Practical draft for securing and managing routine blood/body-fluid spills using the facility-approved spill kit, PPE, disinfectant and waste pathway; locked pending clinical review.',
  population: 'Healthcare personnel authorized to manage routine blood/body-fluid spills in adult-care areas',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To contain and safely clean a blood or body-fluid spill while protecting patients, staff and the environment from exposure and preventing cross-contamination.',
  indications: 'Use when a routine blood/body-fluid spill occurs in a clinical area and the staff member is trained and authorized under the local spill policy. Large spills, chemical/cytotoxic spills, mercury, infectious high-consequence materials, broken glass/sharps or spills beyond the available spill-kit capacity require the designated specialist response.',
  equipment: [
    'The facility-approved spill response procedure and the correct spill kit for the spill type and size.',
    'PPE selected from the spill risk assessment and local IPC policy.',
    'Facility-approved absorbent materials, disposable scraper/tongs where required and waste bags/containers.',
    'The exact approved detergent/disinfectant, label and safety data sheet.',
    'Hand-hygiene supplies, warning signage/barrier and incident reporting access.'
  ],
  steps: [
    'Secure the area immediately. Warn others, prevent patient/visitor access and display the local wet-floor/contamination warning. Do not walk through or spread the spill.',
    'Assess the spill type, approximate extent, location, presence of sharps/broken glass, chemical or cytotoxic material and any special infectious risk. If it is large, hazardous, contains sharps or exceeds your training/spill kit, isolate the area and call the designated response team.',
    'Check the facility spill procedure and the exact spill-kit instructions. Select PPE for the exposure risk, including eye/face protection or respiratory protection when the local risk assessment requires it.',
    'Perform hand hygiene and don the required PPE. Prepare the approved spill kit and waste containers without touching contaminated materials with unprotected hands.',
    'If sharps or broken glass are present, do not pick them up by hand or use absorbent material to conceal them. Use the approved forceps/tongs and sharps container method or call the trained specialist response.',
    'Contain and absorb the spill using the kit’s approved method, working from the outer edge toward the centre when the product/procedure directs. Avoid splashing, spraying or actions that spread contamination.',
    'Remove visible organic material with the approved detergent/absorbent process. Apply the approved disinfectant to the affected surface using the exact product label and facility procedure, ensuring the required wet contact time is achieved.',
    'Do not mix chemicals, improvise a dilution or use bleach/chlorine unless the facility procedure and exact product label specify that product and method. Do not shorten the contact time or use an incompatible product on the surface.',
    'Dispose of contaminated absorbent materials, PPE and waste in the correct facility waste stream and packaging. Close and label waste containers according to local policy; do not compress waste by hand.',
    'Inspect the area to confirm visible contamination has been removed and the required disinfection process is complete. Remove barriers only when the area is safe and dry according to the product instructions.',
    'Remove PPE using the local doffing sequence, perform hand hygiene and clean/replenish reusable spill-kit items only as instructed. Report any exposure, sharps injury, kit deficiency or unusual spill through the facility incident/IPC pathway.',
    'Document the event and response where local policy requires, including spill type/location, approximate extent, product used, contact time, waste route, people notified and any exposure or injury.'
  ],
  safetyPrecautions: [
    'This procedure covers routine blood/body-fluid spills only. Chemical, cytotoxic, mercury, large-volume, high-consequence pathogen and sharps-containing spills require separate specialist response.',
    'Do not enter an unsafe area or clean a spill without the PPE and training required by the local risk assessment.',
    'Never pick up broken glass or sharps by hand. Use approved tools and a sharps container or call the trained response team.',
    'Use only the facility-approved disinfectant and exact label dilution/contact time. Never mix chemicals or use unlabelled decanted products.',
    'Do not spray or use methods that create splashes/aerosols unless the exact product and local protocol authorize them.',
    'Treat any splash to eyes/mucosa, broken skin exposure or needlestick as an urgent occupational exposure and follow the local first-aid and post-exposure pathway.',
    'This is an educational draft, not authorization to practise independently. Current facility spill policy, chemical safety data, product label, waste regulations and qualified IPC approval take precedence.'
  ],
  sources: [
    {
      id: 'who-standard-precautions-2022',
      title: 'Standard precautions for the prevention and control of infections: aide-memoire',
      organization: 'World Health Organization',
      url: 'https://iris.who.int/bitstream/handle/10665/356855/WHO-UHL-IHS-IPC-2022.1-eng.pdf',
      accessedAt: '2026-12-14',
      publicationDate: '2022',
      notes: 'Global standard precautions include environmental cleaning, safe waste management and exposure risk reduction. Local spill procedure and product label control exact response.'
    },
    {
      id: 'who-environmental-cleaning-2019',
      title: 'Environmental Cleaning and Infection Prevention and Control in Health Care Facilities in Resource-Limited Settings',
      organization: 'World Health Organization',
      url: 'https://www.who.int/publications/i/item/9789241515085',
      accessedAt: '2026-12-14',
      publicationDate: '2019',
      notes: 'WHO environmental cleaning guidance supports structured cleaning processes; facility spill policy and chemical safety data control the exact spill method.'
    },
    {
      id: 'osha-bloodborne-pathogens-standard-2026',
      title: 'Bloodborne Pathogens Standard, 29 CFR 1910.1030',
      organization: 'US Occupational Safety and Health Administration',
      url: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1030',
      accessedAt: '2026-12-14',
      notes: 'US occupational exposure standard for bloodborne pathogens; jurisdiction-specific legal reference.'
    }
  ],
  videoStatus: 'no_video_approved_original_spill_response_demo_required',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Local IPC/occupational health/environmental services review of spill-size thresholds and response roles.',
      'Confirm exact spill kits, PPE, disinfectant products, label contact times, waste routes and exposure pathway.',
      'Confirm specialist escalation for sharps, chemical/cytotoxic and large spills.',
      'Produce a practical video using the facility-approved spill kit and product; do not teach universal chemical settings.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-007',
  title: 'Preparation of a clean bedside procedure area',
  level: 'Basic',
  category: 'Infection prevention and control',
  summary: 'Practical draft for preparing a clean bedside work area and separating clean/contaminated items before routine care, without implying that a clean area is a sterile field; locked pending clinical review.',
  population: 'Healthcare personnel preparing bedside work areas for routine adult patient care',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To organize a clean, uncluttered bedside work area that reduces avoidable contamination of equipment and supplies before a routine clinical task.',
  indications: 'Use before routine bedside care or a non-sterile procedure when a clean work area is required. Sterile procedures, aseptic non-touch technique, medication preparation areas and specialist device reprocessing require their own approved standards and are not replaced by this preparation skill.',
  equipment: [
    'The planned procedure’s equipment list and local clean/dirty workflow policy.',
    'Facility-approved detergent/disinfectant wipes or products compatible with the work surface.',
    'Clean tray or designated clean surface and separate container for used/contaminated items.',
    'Clean gloves and other PPE only when indicated by the task and cleaning-product risk assessment.',
    'Hand-hygiene supplies and appropriate waste containers.'
  ],
  steps: [
    'Identify the planned task and the level of cleanliness/asepsis it requires. Confirm that this is a routine clean bedside work area, not a sterile field or medication-preparation zone.',
    'Explain the preparation to the patient, obtain cooperation and protect privacy. Move or cover personal items and patient belongings without placing them on contaminated surfaces.',
    'Perform hand hygiene and apply PPE required for the cleaning product and anticipated exposure. Check the local cleaning policy and exact product label for surface compatibility, dilution, wet contact time and any rinse/dry requirements.',
    'Remove clutter and used/contaminated equipment from the work area using the designated dirty-equipment and waste routes. Do not place clean supplies on a surface that has not been cleaned and disinfected as required.',
    'Inspect the bedside surface and nearby equipment for visible soil, spills or damage. If a spill, sharps hazard or high-risk contamination is present, stop and follow the specific spill/sharps response procedure.',
    'Clean visible soil using the approved method before disinfection where required. Apply the facility-approved surface disinfectant to the required surfaces and maintain the full label contact time; do not estimate or shorten it.',
    'Allow surfaces to dry or rinse only as directed by the product label and local policy. Do not mix cleaning chemicals or use a product incompatible with the surface or nearby equipment.',
    'Prepare a clean tray or designated clean surface. Arrange required clean supplies so that sterile items, if separately required for a later aseptic task, remain protected in their packaging and are not confused with a sterile field.',
    'Separate clean equipment from used/contaminated items throughout the procedure. Keep waste and specimen containers within the planned workflow but away from clean supplies and medication preparation areas.',
    'Perform hand hygiene again before handling clean equipment or commencing the patient-care task. Check that required supplies are available and that the area is uncluttered, dry and safe.',
    'After the procedure, move used equipment to the designated dirty route and restore the bedside area according to the facility cleaning policy. Report any product incompatibility, environmental defect or unavailable cleaning supply.'
  ],
  safetyPrecautions: [
    'A clean bedside work area is not a sterile field. Do not use this procedure as a substitute for aseptic non-touch technique, sterile-field preparation, medication preparation or device reprocessing.',
    'The cleaning product, dilution, contact time, surface compatibility, rinsing and drying instructions are product-specific. Do not publish universal concentrations or times.',
    'Do not mix cleaning chemicals or use unlabelled decanted products. Follow the product safety data and local PPE requirements.',
    'Keep clean supplies separate from used/contaminated equipment and waste. Do not place clean trays or supplies on an uncleaned surface.',
    'Stop and follow the dedicated spill/sharps response if blood/body fluid, broken glass or sharps are found in the work area.',
    'Do not use damaged or visibly contaminated equipment. Send reusable devices through the approved reprocessing route before reuse.',
    'This is an educational draft, not authorization to practise independently. Current local IPC policy, product label, equipment IFU and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'who-standard-precautions-2022',
      title: 'Standard precautions for the prevention and control of infections: aide-memoire',
      organization: 'World Health Organization',
      url: 'https://iris.who.int/bitstream/handle/10665/356855/WHO-UHL-IHS-IPC-2022.1-eng.pdf',
      accessedAt: '2026-12-14',
      publicationDate: '2022',
      notes: 'Global standard-precautions framework includes environmental cleaning and safe care workflows.'
    },
    {
      id: 'cdc-core-infection-prevention-practices',
      title: 'Core Infection Prevention and Control Practices for Safe Healthcare Delivery in All Settings',
      organization: 'US Centers for Disease Control and Prevention',
      url: 'https://www.cdc.gov/infection-control/hcp/core-practices/',
      accessedAt: '2026-12-14',
      publicationDate: '2024 page; current page checked 2026-12-14',
      notes: 'US public-health framework for clean environment, equipment reprocessing and standard precautions. Facility policy and product IFUs control exact workflow.'
    },
    {
      id: 'who-environmental-cleaning-2019',
      title: 'Environmental Cleaning and Infection Prevention and Control in Health Care Facilities in Resource-Limited Settings',
      organization: 'World Health Organization',
      url: 'https://www.who.int/publications/i/item/9789241515085',
      accessedAt: '2026-12-14',
      publicationDate: '2019',
      notes: 'WHO environmental cleaning guidance supports structured preparation and cleaning of healthcare environments.'
    }
  ],
  videoStatus: 'no_video_approved_original_clean_bedside_setup_demo_required',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Local IPC lead approval of the exact clean/dirty workflow, approved products and work-area requirements.',
      'Confirm boundaries with sterile-field preparation, ANTT and medication preparation.',
      'Verify product contact times and surface compatibility from current local products and IFUs.',
      'Produce a practical video using the local bedside layout and approved cleaning products.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

 
// B-008: adult temperature measurement using the facility-approved route/device.
procedureDrafts.push({
  id: 'B-008',
  title: 'Measurement and documentation of adult body temperature',
  level: 'Basic',
  category: 'Adult physiological observations',
  summary: 'Adult-focused temperature measurement using the approved thermometer and route, with route-specific precautions, device hygiene and accurate documentation; locked pending clinical review.',
  population: 'Adults aged 18 years and over requiring a temperature measurement',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To obtain and record an adult temperature using an appropriate approved device and anatomical route while minimizing measurement error and cross-infection.',
  indications: 'Use when temperature measurement is requested, scheduled by the facility observation plan or clinically indicated. Select the route and device according to patient condition, the exact thermometer IFU and local policy. Do not apply universal conversion factors between routes.',
  equipment: [
    'A validated, maintained thermometer approved by the facility for the selected route.',
    'The correct manufacturer-compatible probe cover or single-use sensor accessory where required.',
    'Approved cleaning/disinfection supplies for the thermometer and accessories.',
    'Hand-hygiene supplies and task-appropriate PPE.',
    'The approved observation chart or electronic record.'
  ],
  steps: [
    'Confirm the patient’s identity using the required identifiers. Explain the measurement, obtain cooperation and consider privacy, comfort, cognition, ability to follow instructions and any route-specific contraindication.',
    'Select the measurement route and thermometer according to the patient’s condition, the facility observation chart and the exact device IFU. Confirm that the selected route is authorized and that the device is designed for that route.',
    'Perform hand hygiene and apply PPE required by the patient’s precautions. Inspect the thermometer for damage, cleanliness, battery/function status and correct probe/sensor. Use the correct single-use cover or accessory where specified.',
    'Prepare the patient and measurement site as directed by the device IFU. For an oral route, confirm the patient can safely keep the probe in place and follow local restrictions after recent hot/cold intake, smoking or oral procedures. For other routes, follow the specific device and facility instructions.',
    'Position the thermometer at the correct anatomical site and orientation for the selected route. Do not estimate placement or substitute a different route because it is more convenient. Maintain the position for the device-indicated measurement cycle.',
    'Wait for the device completion signal and read the displayed result. If the device shows an error, poor contact or an implausible value, troubleshoot using the IFU and repeat only when clinically appropriate and safe.',
    'Remove and discard the probe cover or single-use accessory without contaminating the device or environment. Clean/disinfect the thermometer and reusable components using the approved product and contact time in the IFU and facility policy.',
    'Record the actual temperature value, units, route/site, date/time and device/context required by the observation chart. Do not convert one route to another using an unapproved factor or compare different routes as if they were directly interchangeable.',
    'Consider the result alongside the patient’s symptoms, overall condition and trend. Repeat or verify an unexpected result according to the approved local observation pathway and communicate concerning change promptly.',
    'Return the patient to a comfortable position, perform hand hygiene and document any technical limitation, repeat measurement, patient tolerance and escalation.'
  ],
  safetyPrecautions: [
    'Temperature routes and devices are not interchangeable. Do not apply a universal conversion factor or combine readings from different sites as if directly equivalent.',
    'Do not use a route that is contraindicated by the patient’s condition, recent surgery/injury, oral status, cognition or the device IFU. Use the locally approved alternative.',
    'Use a clean probe cover/sensor and disinfect reusable equipment between patients using the exact product/device instructions.',
    'Do not force an oral probe into a patient who is confused, unable to cooperate, at aspiration risk or unable to close the mouth safely.',
    'Record the route/site and units with the result. A number without route/context may be misinterpreted.',
    'Do not use a temperature value alone to diagnose infection or initiate treatment. Follow the local clinical assessment and escalation pathway.',
    'This is an educational draft, not authorization to practise independently. Current thermometer IFU, local observation chart, IPC policy and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'openstax-vital-signs-2023',
      title: 'Fundamentals of Nursing: How to Perform Vital Signs',
      organization: 'OpenStax',
      url: 'https://openstax.org/books/fundamentals-nursing/pages/7-2-how-to-perform-vital-signs',
      accessedAt: '2026-12-10',
      publicationDate: '2023',
      notes: 'Open educational nursing text covering vital-sign measurement and temperature routes. Separate adult/paediatric recommendations and use exact device IFUs.'
    },
    {
      id: 'ncbi-temperature-documentation-ch7',
      title: 'Chapter 7: Demonstrate Reporting and Documentation of Client Data',
      organization: 'NCBI Bookshelf / Open RN Nursing Skills',
      url: 'https://www.ncbi.nlm.nih.gov/sites/books/NBK599391/',
      accessedAt: '2026-12-10',
      notes: 'Temperature route selection depends on patient factors and agency policy; route must be documented because site readings vary.'
    }
  ],
  videoCandidateId: 'leveluprn-temperature-measurement-b008',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Adult nursing educator and infection-prevention review of route selection, technique and device cleaning.',
      'Confirm the exact thermometer models and approved routes in each facility profile.',
      'Watch each route segment and compare with the exact thermometer IFU; confirm captions/accessibility and rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-009',
  title: 'Assessment and recording of an adult radial pulse',
  level: 'Basic',
  category: 'Adult physiological observations',
  summary: 'Adult-focused radial pulse palpation and documentation of rate, rhythm and locally adopted pulse characteristics; locked pending clinical review.',
  population: 'Adults aged 18 years and over requiring a peripheral pulse assessment',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To assess and document an adult radial pulse accurately and recognize when an abnormal or changing finding requires further clinical assessment.',
  indications: 'Use when pulse assessment is requested, included in the facility observation plan or clinically indicated. This procedure covers radial pulse palpation only; apical pulse, pulse deficit, advanced rhythm interpretation and vascular assessment are separate competencies.',
  equipment: [
    'A watch or approved timing device with a seconds display.',
    'The current observation chart/electronic record and locally approved pulse terminology.',
    'Hand-hygiene supplies and task-appropriate PPE.',
    'A stethoscope only if a separately authorized apical pulse procedure is required.'
  ],
  steps: [
    'Identify the patient using the required identifiers. Explain the assessment and position the patient comfortably with the arm supported and relaxed.',
    'Perform hand hygiene and apply PPE required by the patient’s precautions. Ensure the wrist and radial area are accessible without constrictive clothing or jewellery.',
    'Place the pads of the index and middle fingers over the radial artery on the thumb side of the wrist. Do not use your thumb because its own pulsation can be mistaken for the patient’s pulse.',
    'Apply gentle pressure until the pulse is felt clearly. Avoid pressing so firmly that the artery is occluded or the patient experiences discomfort.',
    'Assess the pulse rate and rhythm using the timing interval specified by the local observation chart. If the rhythm is irregular, the pulse is weak or difficult to count, or the patient is symptomatic, count for the full interval required by local policy and seek appropriate clinical review.',
    'Assess pulse volume/strength only using the facility’s approved grading terminology and method. Do not introduce an unfamiliar scale or convert a descriptive finding into an unapproved numeric grade.',
    'Compare with the patient’s previous observations and current clinical presentation. If the pulse is absent, newly irregular, markedly changed or associated with chest pain, breathlessness, syncope or deterioration, escalate promptly.',
    'Record the actual rate, rhythm and any locally required strength/volume description, the site, date/time and relevant symptoms. Do not document a normal finding when the pulse could not be reliably assessed.',
    'Return the patient to a comfortable position, perform hand hygiene and communicate concerning findings using the local observation/escalation pathway.'
  ],
  safetyPrecautions: [
    'This procedure covers radial pulse palpation only. It does not teach apical pulse measurement, pulse deficit, ECG interpretation or advanced vascular assessment.',
    'Do not use the thumb to palpate the pulse. Use gentle pressure and avoid occluding the artery.',
    'Counting intervals, strength grades, normal ranges and escalation thresholds must follow the facility’s approved adult observation chart; do not import a foreign chart or universal threshold.',
    'An irregular or difficult-to-palpate pulse, or a pulse change with symptoms, requires appropriate clinical review rather than repeated undocumented estimates.',
    'This is an educational draft, not authorization to practise independently. Current local observation chart, professional scope and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'openstax-vital-signs-2023',
      title: 'Fundamentals of Nursing: How to Perform Vital Signs',
      organization: 'OpenStax',
      url: 'https://openstax.org/books/fundamentals-nursing/pages/7-2-how-to-perform-vital-signs',
      accessedAt: '2026-12-10',
      publicationDate: '2023',
      notes: 'Open educational nursing text covering pulse assessment and vital-sign technique; local chart terminology and timing remain controlling.'
    },
    {
      id: 'torontomu-radial-pulse-oer-video',
      title: 'Radial Pulse — Introduction to Health Assessment for the Nursing Professional',
      organization: 'Toronto Metropolitan University',
      url: 'https://pressbooks.library.torontomu.ca/assessmentnursingmain/chapter/radial-pulse/',
      accessedAt: '2026-12-11',
      publicationDate: '2024',
      notes: 'Canadian nursing OER with radial-pulse demonstration and technique discussion. Check current facility grading/counting method and OER license.'
    }
  ],
  videoCandidateId: 'registerednurserern-radial-pulse-b009',
  additionalVideoCandidateIds: ['torontomu-radial-pulse-b009'],
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Adult nursing educator review of palpation, timing and local pulse-strength terminology.',
      'Confirm the facility observation chart’s pulse count interval and escalation rules.',
      'Watch both candidates in full; confirm technique, adult relevance, captions/accessibility and rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-010',
  title: 'Measurement and recording of adult respiratory rate and effort',
  level: 'Basic',
  category: 'Adult physiological observations',
  summary: 'Adult-focused observation of respiratory rate, rhythm, depth and effort, with unobtrusive counting and documentation; locked pending clinical review.',
  population: 'Adults aged 18 years and over requiring respiratory observation',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To measure and document adult respiratory rate and observe the quality and effort of breathing so that deterioration is recognized and communicated.',
  indications: 'Use when respiratory observation is requested, scheduled by the facility plan or clinically indicated. Respiratory rate must be considered with work of breathing, mental status, oxygen therapy and the patient’s overall condition; it is not a standalone score.',
  equipment: [
    'A watch or approved timing device with a seconds display.',
    'The approved adult observation chart/electronic record and locally adopted terminology.',
    'Hand-hygiene supplies and task-appropriate PPE.',
    'Pulse oximeter or other monitoring equipment only when separately indicated by the patient’s plan.'
  ],
  steps: [
    'Identify the patient using the required identifiers and explain the observation without creating unnecessary anxiety. Position the patient comfortably and ensure the chest/abdomen can be observed without compromising dignity.',
    'Perform hand hygiene and apply PPE required by the patient’s precautions. Observe the patient at rest where clinically appropriate; do not delay urgent assessment if they are visibly distressed.',
    'Observe the pattern of breathing, chest/abdominal movement, symmetry, depth, rhythm, pauses, accessory muscle use, posture, audible sounds, colour and ability to speak. Record relevant signs of increased work of breathing.',
    'Count each complete respiratory cycle using the approved timing method. A full 60-second count is the preferred adult acute-care method in the cited nursing review; follow the facility chart and repeat/extend the count when rhythm is irregular or the reading is uncertain.',
    'Avoid asking the patient to deliberately change their breathing during the count. If you have just assessed the pulse, you may continue observing chest movement discreetly if this is appropriate and does not compromise patient interaction.',
    'If breathing is irregular, shallow, laboured, interrupted or difficult to count, record the observed pattern and seek clinical review according to the local pathway. Do not estimate or enter a rounded value to make the chart appear complete.',
    'Compare the result with previous observations and the patient’s clinical presentation, including mental status, oxygen therapy and symptoms. Escalate new or worsening respiratory distress, altered consciousness, cyanosis or other concerning change immediately.',
    'Record the actual respiratory rate, counting interval, rhythm/effort findings, position, date/time and oxygen/device context where required. Document any limitation or reason a reliable count could not be obtained.',
    'Return the patient to a comfortable position, perform hand hygiene and communicate concerning findings through the facility’s approved observation and escalation pathway.'
  ],
  safetyPrecautions: [
    'Do not use a short visual estimate or rely on the monitor’s displayed rate without checking the patient and signal quality when the clinical picture is concerning.',
    'A full-minute count is supported for adult acute-care measurement; follow local policy for irregular breathing and any device-assisted observation.',
    'Do not apply NEWS2, MEWS, TEWS thresholds, observation intervals or escalation times unless that exact system is formally adopted by the facility and separately configured.',
    'Do not delay urgent clinical assessment or escalation to finish a routine count when the patient is deteriorating.',
    'Record work of breathing and mental-status changes, not just the numerical rate. A normal-looking number does not exclude serious respiratory compromise.',
    'This is an educational draft, not authorization to practise independently. Current adult observation chart, professional scope and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'ncbi-respiratory-assessment-ch10',
      title: 'Chapter 10: Respiratory Assessment',
      organization: 'NCBI Bookshelf / Open RN Nursing Skills',
      url: 'https://www.ncbi.nlm.nih.gov/sites/books/NBK593192/',
      accessedAt: '2026-12-10',
      notes: 'Adult respiratory assessment source covering rate, rhythm, depth, symmetry, work of breathing, accessory muscle use and documentation.'
    },
    {
      id: 'jocn-respiratory-rate-integrative-review-2022',
      title: 'How registered nurses are measuring respiratory rates in adult acute care health settings: an integrative review',
      organization: 'Journal of Clinical Nursing',
      url: 'https://doi.org/10.1111/jocn.16522',
      accessedAt: '2026-12-10',
      publicationDate: '2022',
      notes: 'Review supports full 60-second counting as more accurate than short counts in adult acute care; local policy and clinical judgment remain controlling.'
    }
  ],
  videoCandidateId: 'nurseminder-respiratory-rate-b010',
  additionalVideoCandidateIds: ['uab-vital-signs-b010'],
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Adult nursing educator review of respiratory observation and full-minute counting.',
      'Confirm local adult observation chart, monitoring frequency and escalation thresholds without importing a foreign score.',
      'Watch both candidate videos and compare technique with the adopted local chart; verify captions/accessibility and rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-011',
  title: 'Measurement of adult blood pressure using a manual auscultatory method',
  level: 'Basic',
  category: 'Adult physiological observations',
  summary: 'Adult-focused manual blood-pressure measurement using a validated cuff/device and standardized auscultatory technique, with patient positioning and context documentation; locked pending clinical review.',
  population: 'Adults aged 18 years and over requiring manual blood-pressure measurement',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To obtain and document an adult blood-pressure measurement using a correctly sized cuff and approved manual auscultatory technique.',
  indications: 'Use when manual BP measurement is requested, required by the facility observation plan or needed to verify an automated reading under local policy. This procedure does not diagnose hypertension, determine treatment or define universal normal/abnormal thresholds.',
  equipment: [
    'A validated, maintained manual sphygmomanometer with aneroid or approved column gauge.',
    'A calibrated stethoscope and a range of manufacturer-compatible cuffs to fit the patient’s arm.',
    'A supported chair/bed and arm support to achieve the locally approved measurement position.',
    'Hand-hygiene supplies and task-appropriate PPE.',
    'The approved adult observation chart/electronic record.'
  ],
  steps: [
    'Identify the patient using the required identifiers. Explain the measurement and allow the patient to rest in the position and for the period specified by the facility’s adopted technique when clinically appropriate.',
    'Check for factors that may affect the selected arm or site, including IV infusion, vascular access, fistula/graft, injury, surgery, lymphoedema or other local restriction. Follow the patient-specific plan and facility policy when selecting the arm.',
    'Perform hand hygiene and apply PPE required by the patient’s precautions. Inspect the sphygmomanometer, tubing, valve, gauge and stethoscope for damage, calibration status and function.',
    'Select a cuff with bladder dimensions and range appropriate for the patient’s measured arm circumference and the device manufacturer’s instructions. Do not use a cuff that is too small or too large for the arm.',
    'Position the patient and arm according to the facility’s approved method: support the back and arm, place the arm at the specified heart-level position, keep feet/legs as required by the local technique and apply the cuff to the bare upper arm without constrictive clothing.',
    'Locate the brachial artery and place the cuff marker/tubing according to the cuff instructions. Position the stethoscope over the brachial artery without placing it under the cuff or applying excessive pressure.',
    'Estimate systolic pressure by the locally approved palpatory method where required to reduce auscultatory gap error. Inflate and deflate the cuff according to the calibrated device instructions and the facility manual-BP procedure.',
    'Listen for the Korotkoff sounds and identify systolic and diastolic points using the method taught and authorized by the facility. Deflate at the locally specified controlled rate and avoid rapid or repeated inflation that causes discomfort.',
    'If the result is unexpected, technically poor or inconsistent with the patient’s condition, repeat or verify according to the approved local protocol after the required interval and with correct cuff/position. Do not average or discard readings outside the facility rule.',
    'Remove the cuff and restore patient comfort. Record the actual systolic/diastolic values, units, arm/site, patient position, cuff/device context, date/time and repeat/verification details required by the observation chart.',
    'Compare the result with the patient’s prior measurements and clinical presentation. Communicate concerning findings through the locally adopted escalation pathway; do not diagnose or initiate treatment from this measurement alone.',
    'Clean the cuff and stethoscope using the approved product and contact time, perform hand hygiene and document any technical limitation or escalation.'
  ],
  safetyPrecautions: [
    'Cuff size, patient position, arm support, device validation/calibration and technique affect measurement accuracy. Follow the exact device IFU and current facility standard.',
    'Do not measure on a restricted arm/site, over clothing or with a cuff outside the manufacturer’s arm-circumference range.',
    'Do not apply hypertension diagnostic thresholds, treatment decisions, repeat intervals or escalation thresholds from another country’s guideline.',
    'If a result is unexpected or conflicts with the patient’s condition, verify using the approved technique and escalate rather than entering an unverified value.',
    'Do not delay urgent clinical response for a routine manual BP when the patient is unstable or deteriorating.',
    'This is an educational draft, not authorization to practise independently. Current validated device, local BP policy, professional scope and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'aha-bp-measurement-scientific-statement-2019',
      title: 'Measurement of Blood Pressure in Humans: A Scientific Statement',
      organization: 'American Heart Association',
      url: 'https://pubmed.ncbi.nlm.nih.gov/30827125/',
      accessedAt: '2026-12-10',
      publicationDate: '2019-03-04',
      notes: 'Evidence-based statement on standardized BP measurement, patient positioning, rest, cuff sizing, validated devices, repeated measurements and observer training. US professional guidance; adapt only after local clinical review.'
    },
    {
      id: 'who-automated-bp-device-specifications-2020',
      title: 'Technical specifications for automated non-invasive blood pressure measuring devices with cuff',
      organization: 'World Health Organization',
      url: 'https://www.who.int/publications/i/item/9789240002654',
      accessedAt: '2026-12-10',
      publicationDate: '2020',
      notes: 'WHO technical specification for device procurement and validation; not a substitute for manual technique training or the device IFU.'
    }
  ],
  videoCandidateId: 'bihs-manual-bp-tutorials-b011',
  additionalVideoCandidateIds: ['nottingham-manual-bp-video-b011'],
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Adult nursing educator and biomedical engineering review of cuff sizing, gauge calibration and manual technique.',
      'Confirm arm/site restrictions and standardized position for each facility.',
      'Watch both manual-BP video candidates and verify technique against local device IFU and current policy; confirm accessibility and rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-012',
  title: 'Measurement and recording of adult oxygen saturation by pulse oximetry',
  level: 'Basic',
  category: 'Adult physiological observations',
  summary: 'Adult-focused pulse-oximetry measurement with probe placement, signal-quality checks, oxygen context and accuracy limitations; locked pending clinical review.',
  population: 'Adults aged 18 years and over requiring pulse-oximetry monitoring',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To obtain and document a reliable peripheral oxygen saturation estimate using an approved pulse oximeter while recognizing device limitations and assessing the patient clinically.',
  indications: 'Use when SpO2 monitoring is requested, included in the patient observation plan or clinically indicated. This procedure measures and records SpO2 only; it does not prescribe oxygen, select target ranges, titrate oxygen or diagnose hypoxaemia.',
  equipment: [
    'A validated and maintained pulse oximeter approved for the intended clinical use.',
    'A compatible probe/sensor suitable for the patient and measurement site.',
    'The device IFU, including signal-quality and cleaning instructions.',
    'Hand-hygiene supplies and task-appropriate PPE.',
    'The approved observation chart/electronic record and current oxygen prescription/device information.'
  ],
  steps: [
    'Identify the patient using the required identifiers. Explain the measurement and check the patient’s symptoms, current oxygen delivery device/flow and prescribed target range where applicable.',
    'Perform hand hygiene and apply PPE required by the patient’s precautions. Inspect the pulse oximeter and probe for damage, cleanliness, correct compatibility, battery and function.',
    'Select a suitable measurement site according to the device IFU and patient condition. Consider perfusion, temperature, movement, nail products, skin integrity, edema, sensor size and any site restriction. Use an approved alternative site/probe when the usual site is unsuitable.',
    'Prepare the site and position the probe exactly as shown by the manufacturer. Ensure correct alignment of emitter and detector, appropriate fit and no excessive pressure. Shield from ambient light only when the IFU directs.',
    'Ask the patient to remain still and allow the device to acquire a stable signal. Check the displayed pulse/signal-quality indicator or waveform where available and confirm that the displayed pulse is plausible in relation to the patient’s actual pulse.',
    'Wait for a stable reading according to the device instructions. If the signal is poor or the value conflicts with the clinical picture, check probe position, perfusion, movement, temperature, sensor compatibility and device function; repeat at an appropriate alternative site or use another approved method as directed by local policy.',
    'Observe the patient’s work of breathing, colour, mental status, perfusion and symptoms alongside the displayed SpO2. Do not rely on the number alone, especially when the patient appears unwell or the signal is unreliable.',
    'Record the actual SpO2 value, date/time, site/probe where required, signal-quality limitation, pulse reading if used, oxygen device/flow or room-air status and the prescribed target context. Do not document a room-air value when oxygen is being delivered.',
    'Compare the result with the patient-specific prescribed target and previous trend. Escalate concerning symptoms, deterioration or a reading that conflicts with clinical presentation through the local pathway; do not independently change oxygen flow or target.',
    'Remove the probe, inspect the skin, clean/disinfect reusable components according to the IFU and facility policy, perform hand hygiene and document any repeat, limitation or escalation.'
  ],
  safetyPrecautions: [
    'Pulse oximetry estimates arterial oxygen saturation and must not be interpreted in isolation. A normal-looking reading does not exclude serious illness or tissue hypoxia.',
    'Motion, poor peripheral perfusion, cold extremities, probe misposition, ambient light, nail products, skin characteristics and device quality can affect accuracy.',
    'Some pulse oximeters may overestimate oxygenation in people with darker skin pigmentation, risking occult hypoxaemia. Consider the patient’s clinical condition and approved confirmatory pathway when readings are discordant.',
    'Do not use a universal SpO2 target, hypoxaemia threshold or oxygen flow. Follow the patient-specific prescription and local oxygen policy.',
    'Do not independently initiate, titrate or discontinue oxygen based only on the displayed reading unless authorized by the prescription or standing protocol.',
    'Use the correct sensor for the device and patient; monitor for pressure injury or skin irritation during prolonged use.',
    'This is an educational draft, not authorization to practise independently. Current device IFU, local observation chart, oxygen prescription, professional scope and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'fda-pulse-oximeter-basics',
      title: 'Pulse Oximeter Basics',
      organization: 'US Food and Drug Administration',
      url: 'https://www.fda.gov/consumers/consumer-updates/pulse-oximeter-basics',
      accessedAt: '2026-12-10',
      notes: 'Explains pulse-oximeter limitations and factors affecting accuracy including poor circulation, skin pigmentation, temperature and nail polish. Patient-facing US regulatory resource, not a clinical protocol.'
    },
    {
      id: 'fda-pulse-oximeter-draft-guidance-2025',
      title: 'FDA proposed recommendations to improve pulse oximeter performance across skin tones',
      organization: 'US Food and Drug Administration',
      url: 'https://www.fda.gov/news-events/press-announcements/fda-proposes-updated-recommendations-help-improve-performance-pulse-oximeters-across-skin-tones',
      accessedAt: '2026-12-10',
      publicationDate: '2025-01-06',
      notes: 'FDA draft manufacturer guidance addressing validation across skin pigmentation. It is proposed device guidance, not a bedside measurement protocol.'
    }
  ],
  videoCandidateId: 'who-pulse-oximeter-setup-b012',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Adult nursing educator/respiratory clinician and biomedical engineering review.',
      'Confirm approved devices, probe types, site alternatives, signal-quality criteria and cleaning requirements.',
      'Review current regulatory evidence on skin pigmentation, device accuracy and limitations; do not create universal targets.',
      'Watch the exact WHO training video and verify device version, accessibility and rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-013',
  title: 'Adult pain assessment and documentation',
  level: 'Basic',
  category: 'Adult physiological observations',
  summary: 'Adult-focused structured pain assessment using self-report where possible, an appropriate validated tool and contextual documentation; locked pending clinical review.',
  population: 'Adults aged 18 years and over who report pain or require pain assessment',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To understand and document the patient’s pain experience, identify changes and communicate findings to support an appropriate clinician-led management plan.',
  indications: 'Use when an adult reports pain, has a condition/procedure likely to cause pain, shows possible pain-related distress or requires reassessment under the facility plan. Select a tool appropriate to the patient’s ability to communicate, cognition, language and clinical setting.',
  equipment: [
    'The facility-approved adult pain assessment tool or chart appropriate to the patient’s communication/cognitive status.',
    'Interpreter or communication aids when needed.',
    'The current clinical record and medication/analgesia plan for context only.',
    'Hand-hygiene supplies and task-appropriate PPE.'
  ],
  steps: [
    'Identify the patient using the required identifiers. Introduce the assessment, explain why pain information is being collected and ask permission to discuss the patient’s experience.',
    'Ask the patient to describe the pain in their own words. Prioritize self-report whenever the patient can communicate reliably; do not substitute staff opinion or a behavioural score for a valid self-report.',
    'Use an appropriate locally approved scale that the patient understands, such as a numeric, verbal descriptor or visual scale. If the patient cannot self-report, use the facility-approved observational tool for the relevant population and document why self-report was not possible.',
    'Explore the pain using a structured interview such as onset, location, duration, character, aggravating/relieving factors, radiation, timing and impact on function. Adapt questions to the patient’s language, culture, communication needs and condition.',
    'Ask about associated symptoms, previous pain history, current treatments, allergies or adverse effects and the patient’s goals/concerns. Do not make assumptions based on facial expression, diagnosis, age, disability, ethnicity or perceived pain tolerance.',
    'Observe relevant non-verbal cues and functional impact, including movement, sleep, breathing, activity, distress or guarding, while recognizing that behaviour alone does not prove or exclude pain.',
    'Record the patient’s reported score/descriptor, tool used, site, character, onset/timing, functional impact, relevant context and whether self-report or an observational tool was used. Record the patient’s own words when useful.',
    'Communicate the findings and any concerning change to the responsible clinician and care team. Follow the authorized pain-management plan; do not prescribe, select a dose or independently alter analgesic treatment under this procedure.',
    'Reassess after an intervention at the interval and using the tool specified by the facility plan, considering pain relief, function and adverse effects. Document the response and escalate persistent, worsening or unexplained pain.',
    'Provide privacy, reassurance and appropriate non-pharmacological comfort measures only when within scope and the care plan. Document patient preferences, education, communication and any refusal or limitation.'
  ],
  safetyPrecautions: [
    'Pain is a personal experience. Self-report is preferred when the patient can communicate; use a validated observational tool only when self-report is not reliable or possible.',
    'Do not assume absence of pain because the patient is quiet, sleeping, cognitively impaired, non-verbal or has no visible distress. Equally, do not infer a numeric score from behaviour alone.',
    'Use the tool approved for the patient population and setting. Do not apply one scale or numeric threshold universally across adults, people with dementia, communication impairment or critical illness.',
    'Consider language, culture, disability, cognition and communication access. Use an interpreter or communication aid when required.',
    'Do not prescribe, withhold or change analgesics based solely on this assessment. Follow the authorized medication and escalation pathways.',
    'Reassess after intervention according to the facility plan and report worsening, persistent or unexplained pain promptly.',
    'This is an educational draft, not authorization to practise independently. Current facility pain policy, validated tool, professional scope and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'iasp-pain-assessment-measurements',
      title: 'Pain Assessment and Measurements',
      organization: 'International Association for the Study of Pain',
      url: 'https://www.iasp-pain.org/resources/topics/pain-assessment-and-measurements/',
      accessedAt: '2026-12-11',
      notes: 'International professional resource on self-report, standardized tools, non-verbal cues, multidimensional pain and cultural considerations.'
    },
    {
      id: 'nmc-adult-pain-assessment-marking-criteria',
      title: 'Adult Nursing — Pain Assessment Marking Criteria',
      organization: 'Nursing and Midwifery Council, United Kingdom',
      url: 'https://www.nmc.org.uk/contentassets/01447f02aa1d4a4581bcc66360450d0c/rn1-adult-nursing-marking-criteria.pdf',
      accessedAt: '2026-12-11',
      notes: 'UK adult nursing assessment criteria include structured pain interview, scale use, comfort, reassessment and documentation. Not a universal pain scale or analgesic protocol.'
    },
    {
      id: 'eusem-acute-pain-guideline-2025',
      title: 'Guidelines for the management of acute pain in emergency situations — 2025 update',
      organization: 'European Society for Emergency Medicine / European Pain Initiative',
      url: 'https://eusem.org/images/251104_EUSEM_European_Pain_Initiative_Guidelines_Updated_Oct_2025.pdf',
      accessedAt: '2026-12-11',
      publicationDate: '2025-10',
      notes: 'European emergency-medicine guideline update on acute pain assessment. Recommends tools by ability to self-report and context; not a global analgesic protocol.'
    }
  ],
  videoCandidateId: 'thatnursingprof-pain-assessment-b013',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Adult nursing educator and pain specialist review of scale choice, interview content and reassessment.',
      'Confirm validated tools and local documentation for self-report and non-verbal patients.',
      'Watch the role-played video and verify cultural/language accessibility and rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-014',
  title: 'Adult level-of-consciousness assessment using the locally adopted tool',
  level: 'Basic',
  category: 'Adult physiological observations',
  summary: 'Adult-focused assessment and documentation of responsiveness/consciousness using the facility-adopted tool, with confounder and escalation safeguards; locked pending clinical review.',
  population: 'Adults aged 18 years and over requiring a level-of-consciousness observation',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To identify and document a change in an adult patient’s responsiveness or level of consciousness using the tool adopted by the facility and to communicate deterioration promptly.',
  indications: 'Use when level of consciousness is part of the patient’s observation plan, after a clinical event or when a change in responsiveness is suspected. Confirm whether the facility uses AVPU/ACVPU, Glasgow Coma Scale or another approved tool. This draft does not select one score for all jurisdictions.',
  equipment: [
    'The facility-approved adult consciousness assessment chart/tool and current baseline documentation.',
    'A watch/timing device if required by the adopted neurological observation chart.',
    'Pen or approved electronic record for component-level documentation.',
    'Hand-hygiene supplies and task-appropriate PPE.'
  ],
  steps: [
    'Identify the patient using the required identifiers where possible and explain the assessment if the patient is responsive. Review the documented baseline, recent observations, relevant clinical events and factors that may affect responsiveness.',
    'Confirm the exact consciousness tool required by the facility and the patient’s care plan. Do not switch between AVPU/ACVPU, GCS or another scale without authorization or combine scores from different tools.',
    'Perform hand hygiene and apply PPE required by the patient’s precautions. Observe the patient before stimulation, noting spontaneous eye opening, speech, movement, posture, breathing and any obvious change from baseline.',
    'Assess response to voice using the locally adopted tool and the exact approved instructions. Speak clearly, identify yourself and give a simple instruction or request appropriate to the tool; do not use painful stimulation when the patient responds appropriately to voice.',
    'If the patient does not respond as expected, proceed only with the stimulation method and sequence specified by the adopted tool and your competency. Do not improvise painful stimuli, apply excessive force or use a method that could cause injury.',
    'If the facility has adopted GCS, assess and record eye, verbal and motor components separately using the official structured method. Record non-testable components and confounders such as sedation, intubation, language barrier, hearing impairment or facial injury; do not report only a total score when components cannot be tested.',
    'If the facility uses AVPU/ACVPU or another tool, record the exact category and any additional components required by that chart. Do not convert a category into an unapproved numeric score.',
    'Compare the result with the patient’s baseline and previous observations. Consider potential confounders and the overall clinical picture, but do not dismiss a new change as medication or sleep without appropriate clinical review.',
    'Escalate a new reduction in responsiveness, failure to respond, seizure, abnormal breathing, new focal change or other deterioration immediately using the local emergency/neurological pathway. Do not delay escalation to complete repeated scoring.',
    'Document the tool/version, each required component, actual response, confounders, date/time, comparison with baseline, people notified and actions taken. Reassess only at the frequency specified by the authorized clinical plan.'
  ],
  safetyPrecautions: [
    'There is no universal consciousness score or observation frequency. Use the exact facility-adopted tool and version; do not mix GCS with AVPU/ACVPU or import NEWS2/MEWS/TEWS thresholds.',
    'GCS is a structured tool with separate eye, verbal and motor components. Record non-testable components and confounders; a total score alone can conceal important information.',
    'Do not use painful stimulation when the patient responds appropriately to voice. Use only the approved stimulation method within your training and avoid injury.',
    'A new change in consciousness is a potential emergency. Activate the local response pathway promptly rather than delaying for repeated assessment or documentation.',
    'Do not independently diagnose the cause of reduced consciousness or change sedation/analgesic medication under this procedure.',
    'This is an educational draft, not authorization to practise independently. Current facility neurological observation chart, professional scope and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'glasgow-coma-scale-assessment-aid',
      title: 'Glasgow Coma Scale: Do it this way — Assessment Aid',
      organization: 'Institute of Neurological Sciences, NHS Greater Glasgow and Clyde / Glasgow Coma Scale',
      url: 'https://www.glasgowcomascale.org/downloads/GCS-Assessment-Aid-English.pdf',
      accessedAt: '2026-12-10',
      notes: 'Official structured GCS aid covering confounders, observation, stimulation, eye/verbal/motor components and non-testable responses. Use only where the facility adopts GCS.'
    },
    {
      id: 'ncbi-glasgow-coma-scale',
      title: 'Glasgow Coma Scale',
      organization: 'NCBI Bookshelf / StatPearls',
      url: 'https://ncbi.nlm.nih.gov/books/NBK513298/',
      accessedAt: '2026-12-10',
      notes: 'Supporting reference for component-based GCS assessment and recording; a total score should not conceal an untestable component. Not a local escalation protocol.'
    }
  ],
  videoCandidateId: 'glasgow-coma-scale-assessment-b014',
  videoStatus: 'candidate_only_if_facility_adopts_gcs_other_tools_require_separate_demo',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Adult nursing educator, emergency clinician and neurological specialist review.',
      'Confirm the exact facility-adopted tool and version (AVPU/ACVPU, GCS or other) before learner release.',
      'Confirm the local stimulation method, observation frequency and escalation pathway.',
      'Watch the GCS video only for facilities adopting GCS; produce a separate AVPU/ACVPU demonstration where those tools are used.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-017',
  title: 'Adult capillary blood glucose measurement using a professional-use meter',
  level: 'Basic',
  category: 'Adult physiological observations',
  summary: 'Adult-focused point-of-care capillary glucose collection and meter operation with POCT quality-control, infection-prevention and escalation boundaries; locked pending clinical review.',
  population: 'Adults aged 18 years and over requiring an authorized point-of-care capillary glucose measurement',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To obtain and document an adult capillary blood glucose result using a facility-approved professional-use meter and quality-controlled testing process.',
  indications: 'Use when a valid order or approved clinical pathway requires point-of-care glucose monitoring. Confirm the patient-specific monitoring plan, meter authorization, test-strip compatibility and any symptoms or clinical context. This procedure does not diagnose diabetes, prescribe treatment or authorize insulin dose adjustment.',
  equipment: [
    'A facility-approved professional-use blood glucose meter enrolled in the POCT quality-control programme.',
    'The exact compatible test strips, control solution and manufacturer instructions.',
    'A single-use safety lancet and approved sharps container at the point of use.',
    'Gloves, hand-hygiene supplies and approved skin-cleaning materials.',
    'The approved POCT record/electronic chart and local result/escalation pathway.'
  ],
  steps: [
    'Confirm the order or authorized monitoring pathway and identify the patient using the required identifiers. Check the patient’s symptoms, relevant clinical context, prescribed monitoring plan and any local restrictions on capillary sampling.',
    'Confirm that you are trained and authorized for the exact professional-use meter. Check meter quality-control status, maintenance/lockout messages, strip lot/expiry, storage conditions, compatibility and the manufacturer instructions before testing.',
    'Perform hand hygiene and apply gloves and any additional PPE required by local policy. Prepare the meter, compatible strip and single-use safety lancet at a clean work surface; keep clean supplies separate from used sharps.',
    'Select an appropriate fingertip site according to the meter IFU and local policy. Avoid a site that is cold, poorly perfused, swollen, infected, damaged or otherwise unsuitable. Use an approved alternative site only if the device and local pathway permit it.',
    'Clean the site using the approved method and allow it to dry completely. Do not puncture through wet antiseptic or contaminate the sample with food, lotion, sugar or water residue.',
    'Insert the compatible strip and prepare the meter as directed. Use a new single-use safety lancet and puncture the approved area, typically the lateral fingertip, using the device instructions. Do not reuse a lancet or share a lancing device between patients.',
    'Obtain the blood sample using the exact meter/lancet instructions. Avoid excessive squeezing or milking of the finger, which can contaminate or dilute the sample. Wipe or retain the first drop only as the meter IFU and facility POCT procedure specify; do not assume one universal rule.',
    'Apply the blood sample to the strip as directed and wait for the meter result. If the meter reports an error, insufficient sample or an implausible result, follow the POCT troubleshooting and repeat/confirmatory testing pathway rather than entering an estimated value.',
    'Apply clean gauze and pressure until bleeding stops. Dispose of the lancet immediately into the sharps container and the strip/materials into the correct waste stream. Do not leave sharps or contaminated items on the bedside surface.',
    'Record the actual result, units, date/time, meter/device identifier where required, sample site, operator and any relevant symptoms/clinical context. Verify that the result is transmitted to the correct patient record.',
    'Compare the result with the patient-specific prescribed action/monitoring plan and local escalation criteria. Communicate unexpected, critical or symptom-discordant results promptly. Do not independently diagnose diabetes or adjust insulin/other medication under this procedure.',
    'Clean/disinfect the meter and reusable accessories exactly as the manufacturer and facility POCT policy require. Perform hand hygiene and document errors, repeat/confirmatory tests, quality-control issues and escalation.'
  ],
  safetyPrecautions: [
    'Only trained and authorized staff may operate the facility professional-use meter under the POCT quality-control programme. A consumer home meter is not automatically approved for inpatient clinical use.',
    'Use only the compatible strip, correct lot/expiry and device-specific instructions. Follow quality-control lockouts, maintenance and result-reporting requirements.',
    'Never share lancets or lancing devices between patients. Use a new single-use safety lancet for every patient and dispose of it immediately.',
    'Do not use an unsuitable or poorly perfused sampling site. Cold, oedematous, infected or contaminated fingers may produce unreliable results.',
    'Do not force a sample by excessive squeezing or apply a universal first-drop rule; follow the exact device IFU and facility procedure.',
    'Point-of-care glucose may be unreliable in critically ill patients or in conditions affecting peripheral perfusion. Follow the facility confirmatory laboratory pathway when the result conflicts with the clinical picture.',
    'Do not use this procedure to diagnose diabetes, calculate insulin doses, titrate medication or set universal glucose thresholds. Follow the patient-specific order and local hypoglycaemia/hyperglycaemia protocol.',
    'This is an educational draft, not authorization to practise independently. Current POCT governance, device IFU, infection-prevention policy, professional scope and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'clsi-poct12-professional-blood-glucose-2013',
      title: 'POCT12-A3 — Point-of-Care Blood Glucose Testing in Acute and Chronic Care Facilities',
      organization: 'Clinical and Laboratory Standards Institute',
      url: 'https://clsi.org/shop/standards/poct12/',
      accessedAt: '2026-12-12',
      publicationDate: '2013-01-30',
      notes: 'Professional-use hospital POCT guideline covering governance, operator authorization, meter verification, quality assurance, reporting and procedures. Older edition; confirm the current CLSI edition and local accreditation requirements.'
    },
    {
      id: 'clsi-poct17-glucose-critically-ill-2016',
      title: 'POCT17 — Use of Glucose Meters for Critically Ill Patients',
      organization: 'Clinical and Laboratory Standards Institute',
      url: 'https://clsi.org/shop/standards/poct17/',
      accessedAt: '2026-12-12',
      publicationDate: '2016; reaffirmed 2023',
      notes: 'Guidance on limitations of glucose meters in critically ill patients and need for appropriate confirmatory testing. Confirm current edition and local laboratory policy.'
    },
    {
      id: 'leveluprn-capillary-glucose-video-2022',
      title: 'Clinical Skills — Capillary Blood Glucose Sample',
      organization: 'Level Up RN',
      url: 'https://leveluprn.com/blogs/clinical-nursing-skills/9-capillary-blood-glucose-sample',
      accessedAt: '2026-12-11',
      publicationDate: '2022-02-10; updated 2025-09-12',
      notes: 'Practical capillary glucose collection and glucometer demonstration. Review against exact professional-use meter, POCT policy and current device IFU.'
    }
  ],
  videoCandidateId: 'leveluprn-capillary-glucose-b017',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'POCT coordinator, laboratory professional and adult nursing educator review.',
      'Confirm the exact professional-use meter, strip, QC, operator authorization and confirmatory testing requirements.',
      'Confirm site selection, first-drop policy, infection prevention, result reporting and critical-value escalation.',
      'Watch the video and verify current device applicability, captions/accessibility and rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-018',
  title: 'Assessment of adult peripheral perfusion using capillary refill and related signs',
  level: 'Basic',
  category: 'Adult physiological observations',
  summary: 'Adult-focused bedside assessment of peripheral perfusion using capillary refill and contextual skin/pulse findings, without a universal numeric threshold; locked pending clinical review.',
  population: 'Adults aged 18 years and over requiring peripheral perfusion assessment',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To assess and document selected signs of adult peripheral perfusion and recognize changes that require further clinical assessment.',
  indications: 'Use when peripheral perfusion is part of the patient’s assessment or observation plan, or when there is a concern about circulation, shock, limb perfusion or clinical deterioration. This procedure is not a standalone shock diagnosis or vascular examination.',
  equipment: [
    'The approved adult observation/vascular assessment chart and locally adopted terminology.',
    'A watch or timing device if the local capillary-refill method requires timed observation.',
    'Hand-hygiene supplies and task-appropriate PPE.',
    'Additional monitoring equipment only when separately indicated by the clinical plan.'
  ],
  steps: [
    'Identify the patient using the required identifiers. Explain the assessment and obtain cooperation. Review the patient’s baseline, symptoms, relevant limb history and any local restrictions.',
    'Perform hand hygiene and apply PPE required by the patient’s precautions. Observe the patient’s general appearance, skin colour, temperature, moisture, discomfort and signs of distress in the context of the full clinical picture.',
    'Select the capillary-refill site and technique specified by the facility chart. Ensure the area is not excessively cold and consider ambient temperature, peripheral vasoconstriction, skin characteristics, nail condition and local injury that may affect the result.',
    'Apply the locally approved brief pressure to the selected nail bed or skin site to blanch it, then release and observe return of colour using the timing method specified by the local tool. Do not use excessive pressure or cause pain.',
    'Record the observed response and exact site/context. Do not convert the finding into a universal pass/fail threshold; thresholds vary by population, site, temperature and local assessment method.',
    'Assess related signs within your competence and local chart, such as skin temperature/colour, peripheral pulse presence/quality, limb symmetry, sensation, pain, swelling and movement. Do not perform advanced vascular tests or interpret findings outside your scope.',
    'Compare findings between sides where clinically appropriate and with the patient’s previous observations. Consider cold environment, pain, medication, peripheral vascular disease and other factors that may influence the findings.',
    'Escalate delayed or absent refill, a cool/pale/mottled limb, new severe pain, sensory or movement change, weak/absent pulse or other signs of deterioration promptly through the local emergency/vascular pathway.',
    'Document the exact site, technique/tool, observed response, associated findings, symptoms, date/time, comparison with baseline, people notified and actions taken.'
  ],
  safetyPrecautions: [
    'Capillary refill is one clinical sign and must not be used alone to diagnose shock, hypoperfusion or limb ischaemia.',
    'There is no single universal adult capillary-refill cut-off. Use the facility-adopted method and interpret in the context of age, temperature, site, skin characteristics and overall condition.',
    'Cold hands, ambient temperature, peripheral vasoconstriction, nail products, skin injury and technique can affect the result. Record limitations and assess other signs.',
    'Do not delay urgent escalation for a deteriorating patient or a threatened limb while repeating capillary refill measurements.',
    'Do not apply paediatric threshold rules to adults or import another facility’s scale without approval.',
    'This is an educational draft, not authorization to practise independently. Current local adult observation/vascular assessment chart, professional scope and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'ncbi-capillary-refill-time-2023',
      title: 'Capillary Refill Time',
      organization: 'NCBI Bookshelf / StatPearls',
      url: 'https://www.ncbi.nlm.nih.gov/sites/books/NBK557753/',
      accessedAt: '2026-12-14',
      publicationDate: '2023-04-23',
      notes: 'Adult and paediatric overview of CRT technique, limitations and contextual interpretation. Do not adopt its threshold or frequency as a universal adult ward rule.'
    },
    {
      id: 'capillary-refill-measurement-review-2024',
      title: 'Research Progress on the Measurement Methods and Clinical Significance of Capillary Refill Time',
      organization: 'Sensors',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11679391/',
      accessedAt: '2026-12-14',
      publicationDate: '2024',
      notes: 'Review discusses method variation and challenges to a single CRT cut-off across age groups and clinical conditions. Supports documenting context and using CRT as one component of multimodal assessment.'
    },
    {
      id: 'registerednurserern-capillary-refill-video-2022',
      title: 'Capillary Refill Time Test: Normal vs Abnormal',
      organization: 'RegisteredNurseRN',
      url: 'https://www.youtube.com/watch?v=EwaDSZRH1LE',
      accessedAt: '2026-12-11',
      publicationDate: '2022-03-21',
      notes: 'Practical capillary refill demonstration. The video describes more than one threshold depending on population; do not import a single numeric cut-off into global content.'
    },
    {
      id: 'torontomu-capillary-refill-oer-video',
      title: 'Testing Capillary Refill — Peripheral Vascular Assessment',
      organization: 'Toronto Metropolitan University',
      url: 'https://pressbooks.library.torontomu.ca/assessmentnursingmain/chapter/inspection-and-palpation-of-hands-and-arms/',
      accessedAt: '2026-12-11',
      notes: 'Canadian nursing OER includes capillary refill video and context factors such as cold hands. Local assessment method and thresholds remain controlling.'
    }
  ],
  videoCandidateId: 'registerednurserern-capillary-refill-b018',
  additionalVideoCandidateIds: ['torontomu-capillary-refill-b018'],
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Adult nursing educator, emergency/critical-care clinician and vascular specialist review.',
      'Confirm local adult capillary-refill method, site, charting and escalation pathway.',
      'Watch both candidate videos and verify adult applicability, context, captions/accessibility and rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

 
// B-019: focused adult peripheral oedema assessment; no diagnosis or universal grading scale.
procedureDrafts.push({
  id: 'B-019',
  title: 'Adult peripheral oedema assessment and documentation',
  level: 'Basic',
  category: 'Adult physiological observations',
  summary: 'Adult-focused bedside assessment of peripheral swelling, distribution, associated symptoms and locally adopted grading/measurement methods; locked pending clinical review.',
  population: 'Adults aged 18 years and over with suspected or observed peripheral swelling',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To assess and document the location, distribution and observable characteristics of adult peripheral oedema and identify changes or associated symptoms requiring clinical review.',
  indications: 'Use when peripheral swelling is reported, observed during routine care or included in the patient’s assessment plan. The procedure supports nursing observation and communication only; it does not diagnose the cause, assign an unapproved grade or determine treatment.',
  equipment: [
    'The facility-approved adult assessment chart and any locally adopted oedema grading/measurement method.',
    'A tape measure only when the local assessment pathway specifies a defined anatomical landmark and measurement method.',
    'A watch or observation chart for recording associated symptoms and changes over time.',
    'Hand-hygiene supplies and task-appropriate PPE.'
  ],
  steps: [
    'Identify the patient using the required identifiers. Explain the assessment and obtain consent. Ask when the swelling began, whether it is new or recurrent, whether one or both limbs are affected, how it has changed and whether the patient has pain, tightness, heaviness or functional difficulty.',
    'Ask about associated symptoms and relevant history within your role, including breathlessness, chest discomfort, recent immobility, injury, surgery, known vascular/cardiac/renal conditions, medication changes and previous swelling. Do not attempt to diagnose the cause from the history alone.',
    'Perform hand hygiene and apply PPE required by the patient’s precautions. Position and expose the area sufficiently while preserving dignity, warmth and privacy.',
    'Inspect the affected area and compare with the opposite side where clinically appropriate. Note distribution, symmetry, extent, skin colour, temperature, integrity, redness, wounds, leakage, visible venous changes and any obvious deformity.',
    'Palpate gently where appropriate and within scope to assess tissue warmth, tenderness and whether swelling leaves an indentation. Avoid forceful pressure over painful, injured, fragile or compromised skin.',
    'Use a pitting or non-pitting classification only if the facility has adopted a specific method and grading scale. Apply the exact local method consistently and document the scale used; do not substitute a remembered grade or assume one universal scale.',
    'Measure limb circumference only when the care plan or local pathway requires it. Use the approved anatomical landmark, position, tape tension and recording method, and record the exact site so that later measurements can be compared reliably.',
    'Assess associated peripheral findings within your competence and the local chart, such as skin temperature/colour, capillary refill, peripheral pulses, sensation, movement and pain. Do not perform advanced vascular tests or interpret findings outside your scope.',
    'Compare the findings with the patient’s baseline and previous documentation. Escalate new unilateral swelling with pain, warmth or redness, rapidly increasing swelling, severe tenderness, a cool/pale limb, new sensory or movement change, or swelling associated with chest pain or acute breathlessness through the urgent local pathway.',
    'Document the site and side, onset/history, distribution, skin findings, tenderness, locally adopted pitting grade or measurement if used, associated symptoms, date/time, comparison with baseline, people notified and actions taken.',
    'Explain any agreed monitoring or follow-up to the patient and communicate the findings to the responsible clinician. Reassess only at the interval specified by the authorized care plan and local policy.'
  ],
  safetyPrecautions: [
    'Peripheral oedema is a clinical sign with multiple possible causes. Do not diagnose deep-vein thrombosis, heart failure, renal disease or another cause from swelling alone.',
    'Do not use an unapproved pitting scale, numeric grade, circumference threshold or reassessment interval. Use the exact locally adopted method and record it.',
    'New unilateral swelling with pain, warmth or redness may require urgent clinical assessment. Acute breathlessness or chest pain requires emergency escalation; do not delay for a detailed limb measurement.',
    'Avoid forceful palpation or compression over painful, injured, fragile or compromised tissue. Do not massage the limb as part of this assessment.',
    'Consider environmental temperature, skin integrity, patient positioning and other factors that may affect the findings. Compare sides and trends when appropriate.',
    'This is an educational draft, not authorization to practise independently. Current local assessment chart, professional scope and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'aafp-peripheral-edema-evaluation-2022',
      title: 'Peripheral Edema: Evaluation and Management in Primary Care',
      organization: 'American Family Physician',
      url: 'https://www.aafp.org/afp/2022/1100/peripheral-edema',
      accessedAt: '2026-12-11',
      publicationDate: '2022-11',
      notes: 'Clinical review emphasizes onset, laterality and location; acute unilateral oedema may require urgent diagnostic evaluation. Not a nursing procedure or local escalation policy.'
    },
    {
      id: 'medbridge-lower-extremity-edema-assessment-video',
      title: 'Lower Extremity Peripheral Edema Assessment',
      organization: 'Medbridge',
      url: 'https://www.medbridge.com/educate/courses/lower-extremity-peripheral-edema-assessment-amanda-fay',
      accessedAt: '2026-12-11',
      notes: 'Subscription course includes practical video demonstration and RN/PhD review. Commercial access/reuse rights are not established; confirm licence and local documentation scale.'
    }
  ],
  videoCandidateId: 'geekymedics-peripheral-edema-b019',
  additionalVideoCandidateIds: ['medbridge-peripheral-edema-b019'],
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Adult nursing educator and medical/vascular reviewer approval of the assessment domains and urgent escalation boundaries.',
      'Confirm whether each facility adopts a pitting scale, measurement landmarks or other formal documentation method.',
      'Watch both video candidates in full; confirm adult relevance, grading terminology, accessibility and reuse rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-026',
  title: 'Collection of an adult midstream urine specimen',
  level: 'Basic',
  category: 'Specimen collection and diagnostics',
  summary: 'Adult-focused midstream urine specimen collection with test/laboratory verification, privacy, contamination prevention, bedside labelling and assay-specific transport; locked pending clinical review.',
  population: 'Adults aged 18 years and over who can provide a midstream urine specimen, independently or with authorized assistance',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To obtain a correctly identified, minimally contaminated midstream urine specimen for the exact laboratory test requested.',
  indications: 'Use when a clinician or approved pathway requests a midstream urine specimen and the patient can provide one or receive authorized assistance. Confirm the exact assay and receiving laboratory instructions before collection. This procedure excludes catheter specimens, suprapubic aspiration, urine bag sampling, diagnostic interpretation and antimicrobial decisions.',
  equipment: [
    'The exact laboratory-approved sterile urine container or preservative container required for the requested test.',
    'The valid laboratory request and current receiving-laboratory collection instructions.',
    'Patient-identification labels and approved leak-proof specimen transport bag.',
    'Patient-facing collection instructions appropriate to the patient’s anatomy, mobility, language and privacy needs.',
    'Hand-hygiene supplies and gloves/PPE when staff assist with collection or contact body fluids.'
  ],
  steps: [
    'Confirm the requested test and receiving laboratory. Check the exact container, any preservative, patient preparation, collection instructions, minimum fill requirement, storage and transport conditions. Do not use a generic urine container or collection leaflet if the laboratory specifies another system.',
    'Identify the patient using the required identifiers and match the request. Explain the purpose and process, obtain consent and provide privacy. Ask whether the patient can collect independently or requires authorized assistance.',
    'Provide the correct labelled or ready-to-label container and the anatomy-appropriate instructions supplied by the receiving laboratory. Use respectful, inclusive language and do not assume anatomy from gender identity or appearance.',
    'Explain the clean-catch/midstream method using the exact laboratory instructions. Cleansing products and preparation wording differ between laboratories; do not add antiseptic or cleansing steps unless the receiving laboratory specifically directs them.',
    'Perform hand hygiene. If assisting with collection or handling urine, apply gloves and any additional PPE required by the patient’s precautions. Keep the inside of the container and lid sterile; do not touch the inner surfaces.',
    'Ask the patient to begin passing urine into the toilet or approved receptacle, then collect the midstream portion directly into the container without interrupting the flow if the local method specifies this. Avoid contact between the container and skin, clothing or toilet surfaces.',
    'Close the container securely immediately after collection. Do not transfer urine between containers or add water/preservative unless the exact laboratory kit and instructions require it.',
    'Label the specimen at the bedside immediately after collection using the required identifiers, specimen type, collection date/time and collector details. Verify the label against the patient and request before leaving.',
    'Place the specimen in the approved leak-proof transport bag and keep paperwork separate as required. Send promptly under the receiving laboratory’s exact time, temperature and transport requirements; do not assume a universal interval or refrigeration rule.',
    'If the patient cannot provide a specimen, the sample is contaminated, or assistance requires a different collection method, stop and contact the responsible clinician/laboratory for an authorized alternative. Do not catheterize or obtain a catheter specimen under this procedure.',
    'Perform hand hygiene, dispose of used materials safely and document the test requested, collection method, date/time, patient tolerance, any difficulty/deviation, label verification and dispatch/transport details.'
  ],
  safetyPrecautions: [
    'This procedure covers adult midstream urine collection only. It does not cover catheter urine, suprapubic aspiration, urine drainage-bag sampling, infant/paediatric collection or diagnostic interpretation.',
    'The requested assay and receiving laboratory determine container, preservative, preparation, volume, storage and transport. Do not publish universal collection quantities or transport intervals.',
    'Cleansing products and clean-catch instructions vary. Follow the exact receiving-laboratory instructions; do not add antiseptic or other products by assumption.',
    'Do not touch the inner container or lid, allow the container to contact skin/toilet surfaces, or transfer a specimen between containers unless the laboratory procedure explicitly requires it.',
    'Label at the bedside and maintain specimen identity through packaging and dispatch. Unlabelled or contaminated specimens may be rejected or lead to diagnostic error.',
    'Respect privacy, consent, mobility limitations, disability, language and the patient’s anatomy. Use authorized assistance or a separate approved collection pathway if independent collection is not possible.',
    'This is an educational draft, not authorization to practise independently. Current laboratory SOP, national infection-prevention guidance, professional scope and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'who-afro-ipc-guideline-urine-stool-collection-2023',
      title: 'Infection Prevention and Control Guideline, Third Edition — specimen collection appendices',
      organization: 'WHO Regional Office for Africa',
      url: 'https://www.afro.who.int/sites/default/files/2024-03/IPC%20Guideline%203rd%20edition_final_31%20Oct%202023.pdf',
      accessedAt: '2026-12-11',
      publicationDate: '2023',
      notes: 'WHO AFRO regional IPC reference includes urine and faecal specimen collection SOP appendices. Confirm national adoption and current receiving-laboratory requirements.'
    },
    {
      id: 'idsa-asm-microbiology-laboratory-utilization-2024',
      title: 'Guide to Utilization of the Microbiology Laboratory for Diagnosis of Infectious Diseases: 2024 Update',
      organization: 'Infectious Diseases Society of America / American Society for Microbiology',
      url: 'https://academic.oup.com/cid/advance-article/doi/10.1093/cid/ciae104/7619499',
      accessedAt: '2026-12-11',
      publicationDate: '2024',
      notes: 'Laboratory-utilization guidance discusses urine collection methods, cleansing evidence, transport media and processing delay. Test-specific laboratory workflow remains controlling.'
    },
    {
      id: 'uksha-uti-urine-sampling-quick-reference',
      title: 'Diagnosis of urinary tract infections: quick reference tools for primary care',
      organization: 'UK Health Security Agency',
      url: 'https://www.gov.uk/government/publications/urinary-tract-infection-diagnosis/diagnosis-of-urinary-tract-infections-quick-reference-tools-for-primary-care',
      accessedAt: '2026-12-11',
      notes: 'UK guidance includes adult midstream urine sampling and distinguishes catheter and other collection methods. UK-specific; reconcile with the receiving laboratory SOP.'
    },
    {
      id: 'atu-clinic-sop-specimen-collection-2024',
      title: 'Standard Operating Procedures Manual — Clinic',
      organization: 'Accra Technical University',
      url: 'https://atu.edu.gh/wp-content/uploads/2024/08/SOP-Manual-ATU-Clinic-Policy.pdf',
      accessedAt: '2026-12-11',
      publicationDate: '2024 hosted manual',
      notes: 'Ghanaian institutional clinic comparator for urine and stool specimen collection. Not national MOH/GHS policy; confirm current version and laboratory acceptance.'
    }
  ],
  videoStatus: 'patient_instruction_only_nurse_assisted_practical_video_not_approved',
  supplementaryVideoCandidateIds: ['rcgp-target-msu-adult-b026', 'cuh-urine-collection-b026'],
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified adult nursing educator, microbiology/laboratory professional and infection-prevention review.',
      'Confirm the exact urine assay, container, preservative, cleaning instructions, fill requirements, transport and rejection criteria for each enabled laboratory.',
      'Confirm the nurse-assisted collection method for dependent, disabled or mobility-limited adults.',
      'Review both patient-facing/laboratory-specific video candidates; do not map them as nurse competency demonstrations unless the complete role and technique are verified.',
      'Produce an original nurse-assisted practical demonstration if the app intends to teach dependent collection.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-027',
  title: 'Collection of an adult stool specimen for laboratory testing',
  level: 'Basic',
  category: 'Specimen collection and diagnostics',
  summary: 'Adult-focused collection of a stool specimen using the correct assay-specific container, contamination prevention, bedside labelling and laboratory transport; locked pending clinical review.',
  population: 'Adults aged 18 years and over requiring a stool specimen for an authorized laboratory test',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To obtain a correctly identified stool specimen for the requested laboratory test while preventing contamination and maintaining the required specimen integrity.',
  indications: 'Use when a clinician or approved pathway requests a stool specimen and the patient can provide one independently or with authorized assistance. Confirm the exact test and receiving-laboratory requirements before collection. This procedure excludes rectal examination, rectal swab, manual evacuation, interpretation and treatment.',
  equipment: [
    'The exact laboratory-approved stool container, collection kit or preservative system for the requested assay.',
    'The valid laboratory request and current receiving-laboratory collection instructions.',
    'A clean, dry collection receptacle/commode pan or approved stool collection device that prevents contact with toilet water.',
    'Disposable gloves and additional PPE required by the patient’s precautions, including enteric/contact precautions when indicated.',
    'Patient-identification labels, leak-proof specimen transport bag and approved waste containers.',
    'Hand-hygiene supplies and cleaning/disinfection products for the collection area.'
  ],
  steps: [
    'Confirm the requested assay and receiving laboratory. Check the exact container/kit, preservative, required specimen amount, number of samples, patient preparation, storage, transport and rejection criteria. Do not use one generic container or quantity for all stool tests.',
    'Identify the patient using the required identifiers and match the request. Explain the collection method, obtain consent and provide privacy. Determine whether the patient can collect independently or requires authorized assistance.',
    'Assess the infection-prevention requirements. If infectious diarrhoea or another enteric pathogen is suspected, follow the local contact/enteric precautions and waste/environmental cleaning pathway before providing the collection equipment.',
    'Perform hand hygiene and apply gloves and any additional PPE required by the patient’s precautions. Provide a clean, dry receptacle or approved collection device and explain how to prevent the specimen from contacting toilet water, urine, cleaning agents or other contaminants.',
    'Ask the patient to pass stool into the clean receptacle/device rather than directly into toilet water. If the patient uses a bedpan or commode, ensure it is clean, dry and prepared according to the facility procedure.',
    'Using the approved scoop or transfer device, place the amount specified by the receiving laboratory into the correct container. Avoid touching the inside of the container or lid and do not overfill a container that contains preservative.',
    'If the laboratory kit contains preservative or transport medium, follow the exact manufacturer/laboratory instructions for the required ratio and mixing. Do not add water, saline or another substance unless the kit instructions explicitly require it.',
    'Close the container securely and check for external contamination or leakage. Label the specimen at the bedside immediately after collection with the required patient identifiers, specimen type, date/time and collector details.',
    'Place the container in the approved leak-proof transport bag and keep the request form separate as required. Send promptly using the test-specific storage, temperature, packaging and transport conditions provided by the receiving laboratory.',
    'Dispose of used collection materials and PPE in the correct waste stream. Clean and disinfect the receptacle/commode and surrounding area using the approved product and full label contact time. Perform hand hygiene.',
    'If the sample is contaminated with urine or toilet water, the wrong container was used, the patient cannot provide the specimen or the collection kit is unsuitable, contact the laboratory/clinician for instructions. Do not relabel an unsuitable specimen as acceptable.',
    'Document the requested test, collection method, date/time, patient tolerance, specimen container/kit, any difficulty or deviation, label verification, infection precautions and dispatch/transport details.'
  ],
  safetyPrecautions: [
    'This procedure covers adult stool specimen collection only. It does not cover rectal swabs, rectal examination, manual evacuation, bowel irrigation or treatment.',
    'Container, preservative, amount, number of samples, temperature, storage and transport differ by assay and laboratory. Do not publish universal quantities, timings or preservation instructions.',
    'Prevent contamination with urine, toilet water, cleaning chemicals, paper or other material unless the receiving laboratory specifically instructs a different collection method.',
    'Use contact/enteric precautions and environmental cleaning appropriate to the suspected infection and local IPC policy.',
    'Do not touch the inside of the container or lid and do not overfill preservative containers. Follow the kit IFU exactly.',
    'Respect patient dignity, privacy, consent, mobility and communication needs. Use authorized assistance when the patient cannot collect independently.',
    'This is an educational draft, not authorization to practise independently. Current receiving-laboratory SOP, kit IFU, national IPC guidance, professional scope and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'who-afro-ipc-guideline-urine-stool-collection-2023',
      title: 'Infection Prevention and Control Guideline, Third Edition — specimen collection appendices',
      organization: 'WHO Regional Office for Africa',
      url: 'https://www.afro.who.int/sites/default/files/2024-03/IPC%20Guideline%203rd%20edition_final_31%20Oct%202023.pdf',
      accessedAt: '2026-12-11',
      publicationDate: '2023',
      notes: 'WHO AFRO regional IPC reference includes urine and faecal specimen collection SOP appendices. Confirm national adoption and receiving-laboratory requirements.'
    },
    {
      id: 'who-stool-specimen-processing-sop-2026',
      title: 'B14 — Processing of Stool Specimens, WHO SOP Toolkit for Bacteriology, Mycology and Antimicrobial Susceptibility Testing',
      organization: 'World Health Organization',
      url: 'https://cdn.who.int/media/docs/default-source/antimicrobial-resistance/hq-amr/toolkit-of-standard-operating-procedures-for-bacteriology--mycology-and-antimicrobial-susceptibility-testing/final-sops/b14---processing-of-stool-specimens.pdf',
      accessedAt: '2026-12-11',
      publicationDate: '2026-11-17',
      notes: 'WHO laboratory SOP version 1.0 includes test-specific stool collection, transport, storage and rejection criteria. It is a laboratory workflow, not a universal nursing collection schedule.'
    },
    {
      id: 'cdc-dpdx-stool-specimen-collection',
      title: 'Diagnostic Procedures — Stool Specimen Collection',
      organization: 'US Centers for Disease Control and Prevention',
      url: 'https://www.cdc.gov/dpdx/diagnosticProcedures/stool/specimencoll.html',
      accessedAt: '2026-12-11',
      notes: 'CDC laboratory reference for clean leak-proof containers, contamination prevention and preservation/processing based on test method. Confirm the current receiving-laboratory manual.'
    },
    {
      id: 'atu-clinic-sop-specimen-collection-2024',
      title: 'Standard Operating Procedures Manual — Clinic',
      organization: 'Accra Technical University',
      url: 'https://atu.edu.gh/wp-content/uploads/2024/08/SOP-Manual-ATU-Clinic-Policy.pdf',
      accessedAt: '2026-12-11',
      publicationDate: '2024 hosted manual',
      notes: 'Ghanaian institutional clinic comparator for urine and stool specimen collection. Not national MOH/GHS policy; confirm current version and local laboratory acceptance.'
    }
  ],
  videoCandidateId: 'osmosis-stool-specimen-b027',
  additionalVideoCandidateIds: ['nhs-midlands-stool-sample-animation-b027'],
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified adult nursing educator, microbiology/laboratory professional and infection-prevention review.',
      'Confirm the exact assay-specific container, preservative, quantity, storage, transport and rejection criteria for each enabled laboratory.',
      'Confirm enteric precautions, bedpan/commode cleaning and waste routes for each facility.',
      'Watch both video candidates in full; confirm RN/assistant role, assay/container, accessibility and commercial reuse rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

 
// B-020: record actual oral and enteral intake using the local chart categories.
procedureDrafts.push({
  id: 'B-020',
  title: 'Measurement and recording of adult oral and enteral fluid intake',
  level: 'Basic',
  category: 'Fluid balance and urinary care',
  summary: 'Adult-focused measurement and recording of actual oral and enteral fluid intake using the facility-approved chart, units and categories; locked pending clinical review.',
  population: 'Adults aged 18 years and over who require prescribed or locally indicated fluid-intake monitoring',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To measure and record the adult patient’s actual oral and enteral fluid intake accurately within the correct local chart period and categories.',
  indications: 'Use when a current care plan or facility pathway requires formal intake monitoring. Confirm the correct chart, monitoring period, units, categories and who is responsible for recording/review. Routine hydration support is not automatically the same as strict fluid-balance monitoring.',
  equipment: [
    'The current facility-approved adult fluid-balance chart or electronic record.',
    'Clean, graduated cups/measures or the approved enteral-feed/flush recording system.',
    'The patient-specific intake plan and current enteral feeding prescription where applicable.',
    'Hand-hygiene supplies and task-appropriate PPE.',
    'The approved documentation and escalation pathway.'
  ],
  steps: [
    'Confirm the patient’s identity and the authorized fluid-monitoring plan. Check why monitoring is required, the exact chart/EHR, measurement period, units, intake categories, recording frequency and responsible reviewer under local policy.',
    'Explain the monitoring to the patient and, where appropriate, the caregiver. Encourage participation and explain how to report fluids consumed, refused, spilled or taken outside the usual meal routine.',
    'Review the chart categories and identify which oral fluids, enteral formula, water/flushes and other intake sources must be recorded for this patient. Do not add medication carrier fluids or parenteral intake to this procedure; those are recorded under the separate local parenteral-intake workflow.',
    'Perform hand hygiene and apply PPE required by the task. Select a clean, graduated measuring cup or the approved enteral system and confirm the scale and units match the chart.',
    'Measure the amount offered or prepared when required by the local chart, then determine the amount actually consumed. Record actual intake, not merely the amount offered. If the amount is estimated, refused, spilled or not observed, identify it honestly according to the chart rather than entering it as measured intake.',
    'For enteral feeds and prescribed water/flushes, use the exact pump, feeding record and prescription workflow. Record only the amount actually delivered or administered and account for interruptions or residual volume according to the local policy.',
    'Record each intake promptly in the correct category and time period using the chart’s required units. Do not convert household measures, ice chips, thickened fluids, semi-solid foods or formula volumes unless the approved local chart specifies the conversion.',
    'Check for duplicate entries and ensure a single intake event is not counted in more than one category. Reconcile the chart with the patient, caregiver, feeding record or pump record when a discrepancy is identified.',
    'At the end of the locally defined period, total intake only as the chart directs and ensure it covers the same time window used for output. Do not calculate or interpret a clinical fluid balance under this procedure; that is covered by B-023.',
    'Communicate missing, uncertain or unexpected intake records and any patient concern through the local pathway. Document the source of information, estimated/unmeasured entries, refusals, interruptions and the person notified.',
    'Perform hand hygiene, clean reusable measuring equipment according to local policy and return the patient’s supplies to the approved storage location.'
  ],
  safetyPrecautions: [
    'The local chart defines which fluids and categories count as intake. Do not import US, UK or another facility’s chart categories, abbreviations or conversions.',
    'Record actual consumed/delivered amounts, not amounts simply offered or prescribed. Clearly identify estimates, refusals, spills, interruptions and missing observations.',
    'Do not invent a universal ice-chip conversion, standard cup volume, enteral flush volume, recording interval or daily fluid target.',
    'Do not double-count medication carrier fluids, enteral flushes, oral fluids or parenteral intake. Use the patient’s chart and facility workflow.',
    'Do not change a fluid restriction, enteral prescription or prescribed fluid target under this measurement procedure. Clarify discrepancies with the authorized clinician.',
    'Respect patient dignity, swallowing plan, aspiration precautions, fluid restriction and enteral-device safety. Do not offer fluids that conflict with the current care plan.',
    'This is an educational draft, not authorization to practise independently. Current facility chart, patient-specific plan, professional scope and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'openstax-clinical-nursing-skills-fluid-balance',
      title: 'Nursing Assessment for Fluid and Electrolytes',
      organization: 'OpenStax, Clinical Nursing Skills',
      url: 'https://openstax.org/books/clinical-nursing-skills/pages/19-2-nursing-assessment-for-fluid-and-electrolytes',
      accessedAt: '2026-12-10',
      notes: 'Educational resource describing intake/output categories, accurate measurement, patient participation and charting. US educational source; facility chart governs.'
    },
    {
      id: 'worcestershire-adult-fluid-balance-policy-2024',
      title: 'Policy for Management of Fluid Balance in Adult Inpatients',
      organization: 'Worcestershire Acute Hospitals NHS Trust',
      url: 'https://apps.worcsacute.nhs.uk/KeyDocumentPortal/Home/DownloadFile/3226',
      accessedAt: '2026-12-10',
      publicationDate: '2024-10-16',
      notes: 'Local adult inpatient policy comparator. Do not generalize its charting frequency or escalation thresholds to other trusts or countries.'
    },
    {
      id: 'sigma-ghana-fluid-balance-documentation-2017',
      title: 'Documentation of fluid balance of patients on intravenous therapy in a university hospital in Ghana',
      organization: 'Sigma Theta Tau International Biennial Convention; University of Cape Coast-affiliated authors',
      url: 'https://www.sigmarepository.org/convention/2017/presentations_2017/112/',
      accessedAt: '2026-12-10',
      publicationDate: '2017-09-19',
      notes: 'Ghanaian quality-improvement context for accurate fluid-balance documentation; not national policy or a source for thresholds or monitoring intervals.'
    }
  ],
  videoCandidateId: 'nursing-uk-fluid-balance-chart-b020',
  additionalVideoCandidateIds: ['osmosis-intake-output-b020'],
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified adult nursing educator and fluid-balance/renal clinician review.',
      'Obtain and approve the exact adult fluid-balance chart/EHR, categories, units, time window and responsibility matrix for each jurisdiction/facility.',
      'Confirm oral/enteral feed, flush, thickened-fluid and ice-chip rules from the local chart.',
      'Review both videos for chart context, units, patient role, accessibility and rights; replace with an original local demonstration where the chart differs.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-021',
  title: 'Measurement and recording of prescribed adult parenteral fluid intake',
  level: 'Basic',
  category: 'Fluid balance and urinary care',
  summary: 'Adult-focused recording of actual delivered parenteral fluid volume from approved pump/infusion records, with medication and transfusion traceability boundaries; locked pending clinical review.',
  population: 'Adults aged 18 years and over receiving prescribed intravenous or other locally charted parenteral fluids',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To record the actual parenteral fluid volume delivered to an adult patient in the correct local fluid-balance chart and time period without changing the prescribed infusion.',
  indications: 'Use when a current prescription and facility workflow require parenteral fluid intake to be recorded on the adult fluid-balance chart. Confirm the exact infusion, route, pump/administration record, chart category and documentation responsibilities. This procedure is documentation only; it does not authorize IV fluid prescribing, preparation, administration or rate adjustment.',
  equipment: [
    'The current prescription and adult fluid-balance chart/EHR.',
    'The approved infusion pump or administration record showing actual delivered volume.',
    'The local medication/IV fluid administration record and pump event history where available.',
    'The patient-specific fluid-balance plan and local instructions for flushes/carrier fluids.',
    'Hand-hygiene supplies and task-appropriate PPE.'
  ],
  steps: [
    'Confirm patient identity and the prescribed IV/parenteral fluid plan. Check the fluid type, route, prescribed rate/volume, start/end time, chart category and local documentation workflow.',
    'Identify the approved source of actual delivered volume, such as the pump history, validated infusion record or locally authorized manual record. Do not use the prescribed volume alone as proof that the entire amount was delivered.',
    'Review the infusion record for start/stop times, pauses, rate changes, line changes, occlusion alarms, residual volume, disconnections or other interruptions that affect the amount actually delivered.',
    'Record the fluid type and actual delivered volume in the correct parenteral-intake category and time period using the units required by the chart. Do not enter the entire bag volume if some fluid remains or was not infused.',
    'Record medication carrier fluids, diluents, line flushes or other volumes only when the local chart and medication policy specify that they count as intake. Avoid double-counting volumes already documented in another chart category.',
    'Keep blood components within the separate transfusion traceability and observation workflow. Include them in fluid balance only if the local policy explicitly directs the method, and do not replace transfusion documentation with a fluid-balance entry.',
    'If the pump record, prescription, administration record and actual infusion do not reconcile, do not estimate or silently correct the entry. Check with the responsible nurse and follow the local discrepancy/escalation process.',
    'Ensure the recorded volume is assigned to the correct patient and charting period. If the pump/EHR uses automatic transfer, verify the entry is present and not duplicated.',
    'Communicate interruptions, unexpected delivered volume, incomplete records or concerns about the infusion to the responsible clinician using the local pathway. Do not adjust the infusion rate or prescribe replacement fluid under this procedure.',
    'Document the source used to establish actual volume, date/time, any interruption or discrepancy, person notified and actions taken. Complete the local authentication/sign-off process.'
  ],
  safetyPrecautions: [
    'This procedure is for recording actual delivered intake only. It does not authorize prescribing, preparing, administering, stopping or adjusting IV fluids or medication infusions.',
    'Use the actual pump/administration record and local policy; prescribed volume or bag size is not the same as actual delivered volume.',
    'Carrier fluids, diluents, flushes and residual volumes are handled differently by local charts. Do not invent a universal inclusion or conversion rule.',
    'Blood products have separate transfusion traceability, checks and documentation. Do not double-count or replace transfusion records with a fluid-balance entry.',
    'Do not estimate missing pump data or alter an infusion to reconcile a chart. Escalate discrepancies and document the uncertainty.',
    'Do not copy another country’s EHR fields, chart categories, units or time windows into the local workflow.',
    'This is an educational draft, not authorization to practise independently. Current prescription, local infusion/medication policy, pump IFU, transfusion policy and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'openstax-clinical-nursing-skills-fluid-balance',
      title: 'Nursing Assessment for Fluid and Electrolytes',
      organization: 'OpenStax, Clinical Nursing Skills',
      url: 'https://openstax.org/books/clinical-nursing-skills/pages/19-2-nursing-assessment-for-fluid-and-electrolytes',
      accessedAt: '2026-12-10',
      notes: 'Educational resource for intake/output categories and accurate documentation. Does not define local pump/EHR or transfusion workflow.'
    },
    {
      id: 'sigma-ghana-fluid-balance-documentation-2017',
      title: 'Documentation of fluid balance of patients on intravenous therapy in a university hospital in Ghana',
      organization: 'Sigma Theta Tau International Biennial Convention; University of Cape Coast-affiliated authors',
      url: 'https://www.sigmarepository.org/convention/2017/presentations_2017/112/',
      accessedAt: '2026-12-10',
      publicationDate: '2017-09-19',
      notes: 'Ghanaian quality-improvement context for fluid-balance documentation; not national policy or a source for thresholds or monitoring intervals.'
    },
    {
      id: 'western-trust-adult-fluid-balance-policy-comparator',
      title: 'Policy for Monitoring and Recording of Fluid Balance in Adult Patients',
      organization: 'Western Health and Social Care Trust',
      url: 'https://westerntrust.hscni.net/wp-content/uploads/wpfd/preview_files/Monitoring-and-Recording-of-Fluid-Balance-in-Adult-Patients%28ba530cdf0a884348613f2aaa3a5ba5e8%29.pdf',
      accessedAt: '2026-12-10',
      notes: 'UK adult hospital policy comparator; do not import its local categories, thresholds or recording frequency to other jurisdictions.'
    }
  ],
  videoCandidateId: 'englishmeded-parenteral-intake-b021',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified adult nursing educator, infusion therapy nurse and fluid-balance clinician review.',
      'Confirm pump/EHR fields, actual delivered volume source, residual volume and interruption rules for each facility.',
      'Confirm carrier fluid, flush and transfusion accounting boundaries with pharmacy/transfusion services.',
      'Review the EnglishMedEd segment for exact workflow, US context, accessibility and rights; produce a local EHR/pump demonstration where needed.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-022',
  title: 'Measurement and documentation of adult urine output',
  level: 'Basic',
  category: 'Fluid balance and urinary care',
  summary: 'Adult-focused measurement and documentation of urine output using the appropriate collection method and local chart, without universal thresholds or diagnosis; locked pending clinical review.',
  population: 'Adults aged 18 years and over requiring urine-output monitoring',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To measure and document an adult patient’s urine output accurately, with the collection source, time and units required by the local monitoring plan.',
  indications: 'Use when urine output is ordered or included in the patient’s observation/fluid-balance plan. Confirm the method, chart, measurement period and escalation pathway. This procedure does not diagnose acute kidney injury, prescribe fluid therapy or replace the separate urinary catheter drainage-bag emptying procedure.',
  equipment: [
    'The current adult fluid-balance/urine-output chart or electronic record.',
    'A clean, graduated urinal, bedpan, collection receptacle or approved measuring device appropriate to the patient and setting.',
    'Gloves and any additional PPE required by the patient’s precautions.',
    'Hand-hygiene supplies and approved cleaning/disinfection materials.',
    'The local patient-specific urine-output monitoring and escalation instructions.'
  ],
  steps: [
    'Confirm patient identity and the authorized urine-output monitoring plan. Check the required collection method, units, charting period, observation frequency and responsible reviewer under local policy.',
    'Explain the measurement to the patient and provide privacy. Encourage the patient or caregiver to report each void and explain how to use the approved collection device without spilling or contaminating the sample.',
    'Select a clean, graduated collection receptacle suitable for the patient’s mobility and the local workflow. Check the scale and units before use. For an indwelling catheter drainage bag, follow the separate B-025 emptying/measurement procedure; do not disconnect the closed system.',
    'Perform hand hygiene and apply gloves/PPE required by the task. Assist the patient with collection only within the care plan and professional scope.',
    'Collect urine in the approved receptacle and transfer/measure only as directed by the local method. Read the volume at the correct scale/level and units. Do not estimate the amount from a container that is not graduated or use an unapproved household measure.',
    'Record the measured volume promptly against the correct patient, time and output category. Include the collection source and relevant appearance only when the chart requires it. Do not enter an assumed zero when the patient has not voided or the output was not observed.',
    'If urine is spilled, mixed with another fluid, contaminated or cannot be measured reliably, document the limitation honestly and follow the local repeat/communication process rather than inventing a volume.',
    'Compare the result and trend with the patient’s prescribed monitoring plan and clinical presentation. Communicate unexpected change, inability to obtain a reliable measurement or associated symptoms through the local pathway; do not apply a threshold from another country or facility.',
    'Dispose of urine and used materials according to local waste policy. Clean and disinfect reusable receptacles using the approved product and full label contact time, then store them in the designated clean area.',
    'Perform hand hygiene and document the measurement, source, time, units, limitation, person notified and actions taken.'
  ],
  safetyPrecautions: [
    'Do not use a universal urine-output threshold, hourly target, monitoring interval or acute kidney injury diagnosis rule. Use the patient-specific order and local pathway.',
    'Do not disconnect an indwelling catheter from its closed drainage system to measure urine. Use B-025 and the approved catheter/device workflow.',
    'Use a clean graduated receptacle and prevent contamination or spillage. Document estimates and unmeasured periods transparently.',
    'Do not treat an unobserved void as zero output. Record missing/unreliable data and communicate it according to policy.',
    'Consider the patient’s condition and associated symptoms; urine output alone does not establish the cause of deterioration.',
    'This is an educational draft, not authorization to practise independently. Current local fluid-balance chart, patient-specific plan, professional scope and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'openstax-clinical-nursing-skills-fluid-balance',
      title: 'Nursing Assessment for Fluid and Electrolytes',
      organization: 'OpenStax, Clinical Nursing Skills',
      url: 'https://openstax.org/books/clinical-nursing-skills/pages/19-2-nursing-assessment-for-fluid-and-electrolytes',
      accessedAt: '2026-12-10',
      notes: 'Educational resource on adult intake/output measurement and documentation. Local collection method and escalation policy control.'
    },
    {
      id: 'geekymedics-urine-output-measurement-video-2023',
      title: 'Urine Output Measurement',
      organization: 'Geeky Medics',
      url: 'https://ndl.iitkgp.ac.in/he_document/geeky_medics/geeky_medics/dlkhd_yy_ti',
      accessedAt: '2026-12-11',
      publicationDate: '2023-09-25',
      notes: 'Practical demonstration of measuring/recording urine output. Educational/OSCE context; verify local chart, unit and escalation policy; reuse rights not assumed.'
    },
    {
      id: 'worcestershire-adult-fluid-balance-policy-2024',
      title: 'Policy for Management of Fluid Balance in Adult Inpatients',
      organization: 'Worcestershire Acute Hospitals NHS Trust',
      url: 'https://apps.worcsacute.nhs.uk/KeyDocumentPortal/Home/DownloadFile/3226',
      accessedAt: '2026-12-10',
      publicationDate: '2024-10-16',
      notes: 'UK trust-specific comparator; do not import its urine-output triggers or charting frequency into other jurisdictions.'
    }
  ],
  videoCandidateId: 'geekymedics-urine-output-measurement-b022',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Adult nursing educator and renal/critical-care clinician review.',
      'Confirm local collection devices, charting frequency, units, output categories and escalation thresholds.',
      'Review the complete Geeky Medics video for adult applicability, device/measurement technique, accessibility and rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-023',
  title: 'Completion and reconciliation of an adult fluid-balance chart',
  level: 'Basic',
  category: 'Fluid balance and urinary care',
  summary: 'Adult-focused completion and reconciliation of a locally approved fluid-balance chart, with accurate time windows, no double counting and explicit uncertainty; locked pending clinical review.',
  population: 'Adults aged 18 years and over for whom formal fluid-balance charting is authorized',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To complete and reconcile the adult fluid-balance chart accurately over the locally defined period and communicate missing or concerning information without making independent fluid-management decisions.',
  indications: 'Use when the patient has an authorized fluid-balance monitoring plan and a current facility chart/EHR. Confirm the correct chart version, categories, units, period, calculation method, review responsibility and escalation pathway before entering or calculating totals.',
  equipment: [
    'The current facility-approved adult fluid-balance chart/EHR and documentation policy.',
    'The patient-specific monitoring plan and relevant oral/enteral/parenteral intake records.',
    'The approved urine, stool, drain, emesis and other measurable output records where applicable.',
    'A calculator or approved EHR calculation function if required by the chart.',
    'Hand-hygiene supplies and access to the responsible reviewer/escalation pathway.'
  ],
  steps: [
    'Confirm patient identity and the authorized monitoring plan. Verify the exact chart/EHR, start/end time of the period, units, intake/output categories and who must review or authenticate the chart.',
    'Check that the chart belongs to the correct patient and date/period. Review all source records for actual oral, enteral and parenteral intake and measurable urine, gastrointestinal, stoma, drain or other output categories that the local chart requires.',
    'Enter each measured event in the correct category and time window. Use the source record and actual delivered/collected amount; do not copy a prescribed amount as if it was administered or measured.',
    'Reconcile the intake entries against the oral/enteral record and pump/administration record. Reconcile output entries against the measurement source. Check for missing periods, duplicate entries, incorrect units, transposed values and estimates presented as measured amounts.',
    'Identify and document estimated, unmeasured, refused, spilled, interrupted or unavailable data according to the local chart. Do not invent a value or enter zero when the output was not observed.',
    'Calculate total intake and total output only over the same defined time window and using the chart’s approved categories and method. The mathematical balance is total recorded intake minus total recorded output; use the local chart/EHR rounding and sign convention.',
    'Check the calculation independently or use the approved EHR calculation function as required by local policy. Confirm that blood products, medication carrier fluids, enteral flushes, irrigation fluids or other special categories are handled once only and not double-counted.',
    'Review the total alongside the patient’s observations, symptoms, prescribed plan and trends. A positive or negative balance figure alone does not diagnose fluid overload, dehydration, renal injury or determine treatment.',
    'Communicate incomplete records, discrepancies, unexpected trends or concerns to the responsible clinician using the local pathway. Document who was notified, when, the information provided and the response as required.',
    'Complete the local authentication/sign-off process, date/time and role details. Ensure the chart is available to the next responsible team and that any outstanding entries or uncertainty are clearly handed over.'
  ],
  safetyPrecautions: [
    'There is no universal fluid-balance chart, recording interval, intake category, fluid target, 24-hour cut-off, urine-output threshold or escalation algorithm. Use the current facility chart and patient-specific plan.',
    'Do not combine categories, conversions or thresholds from US educational texts, UK trust policies, Ghana institutional audits or other jurisdictions into one global chart.',
    'Record actual measured/delivered amounts. Label estimates, omissions, refusals, interruptions and missing data transparently.',
    'Do not double-count medication carrier fluids, flushes, blood products, irrigation or enteral intake. Follow the local chart and specialist traceability requirements.',
    'A positive/negative balance is not a diagnosis and does not authorize fluid prescription, IV rate changes, diuretic administration or other treatment decisions.',
    'Escalate concerning trends and discrepancies using the local policy; do not wait for a generic numeric threshold when the patient is deteriorating.',
    'This is an educational draft, not authorization to practise independently. Current facility chart/EHR, professional scope, patient-specific plan and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'openstax-clinical-nursing-skills-fluid-balance',
      title: 'Nursing Assessment for Fluid and Electrolytes',
      organization: 'OpenStax, Clinical Nursing Skills',
      url: 'https://openstax.org/books/clinical-nursing-skills/pages/19-2-nursing-assessment-for-fluid-and-electrolytes',
      accessedAt: '2026-12-10',
      notes: 'Educational resource describing intake/output categories and fluid-balance calculations. Local chart and policy control.'
    },
    {
      id: 'sigma-ghana-fluid-balance-documentation-2017',
      title: 'Documentation of fluid balance of patients on intravenous therapy in a university hospital in Ghana',
      organization: 'Sigma Theta Tau International Biennial Convention; University of Cape Coast-affiliated authors',
      url: 'https://www.sigmarepository.org/convention/2017/presentations_2017/112/',
      accessedAt: '2026-12-10',
      publicationDate: '2017-09-19',
      notes: 'Ghanaian quality-improvement context; not national policy or a source for thresholds or monitoring intervals.'
    },
    {
      id: 'worcestershire-adult-fluid-balance-policy-2024',
      title: 'Policy for Management of Fluid Balance in Adult Inpatients',
      organization: 'Worcestershire Acute Hospitals NHS Trust',
      url: 'https://apps.worcsacute.nhs.uk/KeyDocumentPortal/Home/DownloadFile/3226',
      accessedAt: '2026-12-10',
      publicationDate: '2024-10-16',
      notes: 'UK trust-specific comparator; do not import its local thresholds, recording frequency or inclusion criteria.'
    },
    {
      id: 'leveluprn-intake-output-calculation-video-2023',
      title: 'Calculating Intake and Output',
      organization: 'Level Up RN',
      url: 'https://leveluprn.com/blogs/dosage-calculation/20-calculating-intake-output',
      accessedAt: '2026-12-11',
      publicationDate: '2023-10-25; updated 2025-03-11',
      notes: 'Worked examples for 24-hour fluid balance. Chart conventions and conversions must match local policy; reuse rights not assumed.'
    }
  ],
  videoCandidateId: 'leveluprn-fluid-balance-calculation-b023',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Adult nursing educator, renal/fluid-balance clinician and health-information management review.',
      'Obtain and approve the exact chart/EHR, categories, units, period, calculation and sign-off workflow for each facility.',
      'Confirm how medication carrier fluids, blood products, irrigation, enteral flushes and estimates are handled locally.',
      'Review the Level Up RN video for jurisdiction-specific examples, accessibility and rights; produce a local chart demonstration where required.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-024',
  title: 'Routine care of an existing adult indwelling urinary catheter and drainage system',
  level: 'Basic',
  category: 'Fluid balance and urinary care',
  summary: 'Adult-focused routine maintenance of an existing closed indwelling urinary catheter system, with local drainage-bag positioning, securement, hygiene and escalation boundaries; locked pending clinical review.',
  population: 'Adults aged 18 years and over with an existing indwelling urinary catheter',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To maintain the integrity and safe function of an existing adult indwelling urinary catheter and drainage system and recognize concerns requiring clinical review.',
  indications: 'Use for routine care of an already inserted indwelling urinary catheter under an authorized care plan and facility policy. This procedure excludes insertion, removal, replacement, irrigation, specimen collection, troubleshooting and independent diagnosis/treatment of catheter-associated infection.',
  equipment: [
    'The patient-specific catheter care plan and current facility catheter-maintenance policy.',
    'The exact catheter, securement and drainage-bag manufacturer instructions.',
    'Hand-hygiene supplies and task-appropriate PPE.',
    'Approved hygiene supplies and clean materials for routine external care.',
    'The approved observation/documentation chart and escalation pathway.'
  ],
  steps: [
    'Confirm patient identity and review the indication and ongoing need for the indwelling catheter through the authorized local process. If the indication is no longer clear or the device is no longer required, notify the responsible clinician; do not independently remove it under this procedure.',
    'Explain routine care and obtain consent. Ask about discomfort, pain, leakage, bladder spasms, reduced drainage, blood in the urine or other new symptoms.',
    'Perform hand hygiene and apply gloves/PPE required by the patient’s precautions. Inspect the catheter, securement device, connectors, tubing and drainage bag for damage, leakage, contamination, tension, kinks or disconnection.',
    'Maintain the closed drainage system. Avoid unnecessary disconnection of the catheter from the drainage tubing or bag. If the system becomes disconnected, contaminated or compromised, follow the local replacement/escalation procedure rather than reconnecting it informally.',
    'Check that the catheter is secured without traction and that tubing is positioned to allow unobstructed urine flow. Remove dependent loops or kinks only when this can be done safely without pulling on the catheter.',
    'Position and support the drainage bag according to the exact jurisdiction/facility policy and device IFU. The adopted wording may differ between national guidance; do not combine or substitute a generic below-waist/below-bladder instruction without the approved local profile. Keep the bag off the floor and prevent tubing from being compressed or trapped.',
    'Provide routine external hygiene around the catheter and perineal area using the approved local product and method. Avoid unnecessary antiseptic application or manipulation of the catheter/meatus unless the local protocol specifically requires it.',
    'Check the bag and tubing for visible urine flow, unexpected leakage, sediment or other changes that the local chart requires. Do not flush, irrigate, milk, strip or manipulate the catheter to restore flow under this routine-care procedure.',
    'Assess the patient for pain, fever/systemic symptoms, haematuria, new leakage, absent/reduced drainage, trauma or other concerns. Escalate promptly through the local catheter/urinary pathway rather than attempting troubleshooting outside scope.',
    'Document catheter indication review, device/site observations, closed-system integrity, securement, drainage-bag position under the local policy, hygiene performed, patient tolerance, symptoms, output if separately ordered, communication and actions taken.',
    'Remove gloves safely, perform hand hygiene and ensure the patient is comfortable. Report any defect or device concern and arrange follow-up according to the authorized care plan.'
  ],
  safetyPrecautions: [
    'This procedure covers routine care of an existing indwelling urinary catheter only. It does not cover insertion, removal, replacement, irrigation, manual washout, specimen collection or troubleshooting.',
    'Maintain the closed drainage system and avoid unnecessary disconnection. Do not sample urine from the drainage bag; use the separate approved sampling-port procedure.',
    'Drainage-bag positioning wording differs across national guidance and the Ghana policy reviewed. Use the exact locally approved instruction and device IFU; do not present one country’s wording as universal.',
    'Do not change the catheter or drainage bag at a fixed interval unless a clinical indication, manufacturer instruction or applicable policy requires it.',
    'Do not flush, irrigate, milk, strip or force the catheter/tubing to treat absent or reduced flow. Escalate possible obstruction or device complication.',
    'Do not apply antiseptic meatal care or a universal hygiene frequency unless the local catheter-care policy specifically requires it.',
    'Escalate pain, fever/systemic illness, haematuria, trauma, leakage, disconnection, compromised system or absent/reduced drainage promptly.',
    'This is an educational draft, not authorization to practise independently. Current national/facility catheter policy, exact device IFU, professional scope and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'cdc-cauti-summary-maintenance',
      title: 'Prevention of Catheter-Associated Urinary Tract Infections: Summary of Recommendations',
      organization: 'US Centers for Disease Control and Prevention',
      url: 'https://www.cdc.gov/infection-control/hcp/cauti/summary-of-recommendations.html',
      accessedAt: '2026-12-11',
      notes: 'US public-health recommendations for closed drainage, unobstructed flow, bag positioning and clinically indicated changes. Does not establish Ghana facility workflow.'
    },
    {
      id: 'eaun-indwelling-catheter-adults-guideline',
      title: 'Indwelling catheterisation in adults — urethral and suprapubic: principles of management of nursing intervention',
      organization: 'European Association of Urology Nurses',
      url: 'https://nurses.uroweb.org/guidelines/indwelling-catheterisation-in-adults-urethral-and-suprapubic/chapter/principles-of-management-of-nursing-intervention',
      accessedAt: '2026-12-11',
      notes: 'European adult-specific professional guidance for catheter and drainage-system maintenance. Confirm country adoption, scope and device IFU.'
    },
    {
      id: 'ghana-moh-ipc-catheter-policy-2015',
      title: 'National Policy and Guidelines for Infection Prevention and Control in Health Care Settings',
      organization: 'Ministry of Health, Ghana',
      url: 'https://ghs.gov.gh/wp-content/uploads/2022/10/IPC-Policy-and-Guidelines-FINAL-15517-1.pdf',
      accessedAt: '2026-12-11',
      publicationDate: '2015',
      notes: 'Ghana national IPC policy comparator; its drainage-bag position wording differs from CDC/NICE. Dated source; verify newer Ghana technical guidance and facility SOP before use.'
    },
    {
      id: 'nice-qs61-urinary-catheter-quality-standard',
      title: 'Quality statement 4: Urinary catheters',
      organization: 'National Institute for Health and Care Excellence',
      url: 'https://www.nice.org.uk/Guidance/QS61/chapter/quality-statement-4-urinary-catheters',
      accessedAt: '2026-12-11',
      notes: 'England quality standard summarizing closed drainage, bag position, emptying and hygiene. Not a complete nursing procedure.'
    },
    {
      id: 'osmosis-urinary-catheter-care-video',
      title: 'Urinary Catheters and Routine Indwelling Catheter Care',
      organization: 'Osmosis',
      url: 'https://www.osmosis.org/learn/Urinary_catheters_and_routine_indwelling_catheter_care%3A_Clinical_skills_notes',
      accessedAt: '2026-12-11',
      notes: 'Clinical skills resource includes routine catheter care and drainage-bag emptying. Full content must be checked against local hygiene, closed-system and bag-emptying policies; subscription and reuse rights apply.'
    }
  ],
  videoCandidateId: 'osmosis-indwelling-catheter-care',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified adult urology/vascular-access/IPC nurse and clinical educator review.',
      'Resolve the drainage-bag position wording for each jurisdiction, including the Ghana policy discrepancy, against current national/facility policy and device IFU.',
      'Confirm routine hygiene, securement, closed-system breach, escalation and documentation workflow for each facility.',
      'Watch the full Osmosis resource; reject the fixed emptying-frequency and floor-placement instructions if inconsistent with local policy; verify accessibility and rights.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
});

procedureDrafts.push({
  id: 'B-025',
  title: 'Emptying and measuring an existing adult urinary drainage bag',
  level: 'Basic',
  category: 'Fluid balance and urinary care',
  summary: 'Adult-focused emptying and measurement of urine from an existing closed drainage system using a patient-dedicated receptacle and local outlet-cleaning policy; locked pending clinical review.',
  population: 'Adults aged 18 years and over with an indwelling urinary catheter and a drainage bag requiring emptying/measurement',
  reviewStatus: 'draft',
  publicationStatus: 'locked_pending_clinical_review',
  contentVersion: '0.1.0-draft',
  purpose: 'To empty and, when ordered, measure urine from an adult indwelling catheter drainage bag while maintaining the closed system and preventing contamination.',
  indications: 'Use when the drainage bag requires emptying or urine output measurement under the patient-specific plan and facility policy. Confirm the local bag/receptacle system and measurement/documentation method. This procedure excludes catheter insertion/removal, sampling-port collection, bag replacement and troubleshooting.',
  equipment: [
    'The patient-specific catheter/drainage care plan and local bag-emptying procedure.',
    'A clean patient-dedicated graduated receptacle or approved measuring device.',
    'Gloves and any additional PPE required by the patient’s precautions.',
    'Approved outlet cleaning materials only when required by the device IFU/local policy.',
    'Hand-hygiene supplies, waste route and the approved urine-output chart/EHR.'
  ],
  steps: [
    'Confirm patient identity and check whether emptying and measurement are required by the local care plan. Review the charting period, units, output documentation and any patient-specific infection-prevention instructions.',
    'Explain the procedure and preserve privacy. Check that the drainage bag, outlet tap and tubing are intact and that there is no leakage, disconnection, visible damage or other reason to stop and escalate.',
    'Perform hand hygiene and apply gloves/PPE required by the patient’s precautions. Obtain the clean patient-dedicated receptacle and place it below the drainage outlet without touching the outlet to the receptacle or allowing the receptacle to contact the patient.',
    'Maintain the closed catheter-to-bag connection. Do not disconnect the catheter or drainage tubing to empty the bag. Position the outlet over the receptacle using the device instructions and local procedure.',
    'Open the drainage tap/valve according to the manufacturer instructions and allow urine to drain into the receptacle without splashing. Keep the outlet from touching the receptacle, floor, hands or other surfaces.',
    'Close the tap securely when drainage is complete. Check for leakage and confirm the outlet is returned to its correct closed position. Clean/disinfect the outlet only if and exactly as required by the device IFU and local policy; do not add an unapproved antiseptic step.',
    'Measure the collected urine using the graduated scale at the correct level and units when measurement is required. Do not estimate from bag graduations that are not intended for accurate measurement or use an unapproved conversion.',
    'Record the actual volume, date/time, source and units in the correct urine-output/fluid-balance chart. If output is not measured, spilled, contaminated or otherwise unreliable, document the limitation rather than entering an assumed value.',
    'Dispose of urine and any single-use materials according to local waste policy. Clean and disinfect the patient-dedicated receptacle using the approved product and contact time, or discard it if single-use.',
    'Inspect the drainage bag and tubing for continued unobstructed flow and correct securement/position under the local policy. Report reduced/absent drainage, leakage, blood, pain, fever or suspected system compromise through the local pathway.',
    'Remove gloves safely, perform hand hygiene, restore patient comfort and document the procedure, measurement, receptacle cleaning/disposal, patient tolerance, any problem and communication.'
  ],
  safetyPrecautions: [
    'Maintain the closed drainage system. Never disconnect the catheter from the drainage tubing simply to empty or measure urine.',
    'Use a clean patient-dedicated receptacle and prevent the outlet from touching the receptacle or other surfaces. Follow the local policy for outlet cleaning/disinfection; do not invent a universal antiseptic method.',
    'There is no universal bag fill percentage or emptying interval. Empty according to the patient-specific plan, device IFU and facility policy; do not wait for overfilling or apply a generic schedule.',
    'Do not use bag graduations as an accurate measurement unless the exact device and local procedure authorize them. Use the approved graduated receptacle when required.',
    'Do not collect a diagnostic urine specimen from the drainage bag. Use the separate aseptic sampling-port procedure and laboratory container.',
    'Do not manipulate, flush, irrigate or force the catheter/tubing if drainage is absent or reduced. Escalate possible obstruction or device complication.',
    'This is an educational draft, not authorization to practise independently. Current facility catheter policy, device IFU, professional scope and qualified clinical approval take precedence.'
  ],
  sources: [
    {
      id: 'cdc-cauti-summary-maintenance',
      title: 'Prevention of Catheter-Associated Urinary Tract Infections: Summary of Recommendations',
      organization: 'US Centers for Disease Control and Prevention',
      url: 'https://www.cdc.gov/infection-control/hcp/cauti/summary-of-recommendations.html',
      accessedAt: '2026-12-11',
      notes: 'US guidance supports patient-dedicated receptacles, closed-system integrity and unobstructed drainage. Local outlet-cleaning method and emptying frequency remain facility-specific.'
    },
    {
      id: 'eaun-indwelling-catheter-adults-guideline',
      title: 'Indwelling catheterisation in adults — urethral and suprapubic: principles of management of nursing intervention',
      organization: 'European Association of Urology Nurses',
      url: 'https://nurses.uroweb.org/guidelines/indwelling-catheterisation-in-adults-urethral-and-suprapubic/chapter/principles-of-management-of-nursing-intervention',
      accessedAt: '2026-12-11',
      notes: 'European adult-specific professional guidance for drainage-system maintenance. Confirm local receptacle, outlet and documentation procedure.'
    },
    {
      id: 'nice-qs61-urinary-catheter-quality-standard',
      title: 'Quality statement 4: Urinary catheters',
      organization: 'National Institute for Health and Care Excellence',
      url: 'https://www.nice.org.uk/Guidance/QS61/chapter/quality-statement-4-urinary-catheters',
      accessedAt: '2026-12-11',
      notes: 'England quality standard includes clean patient-specific collection receptacles and emptying. Not a complete nursing procedure or global schedule.'
    },
    {
      id: 'wis-tech-openrn-emptying-urinary-drainage-bag-video-2023',
      title: 'Emptying a Urinary Catheter Drainage Bag',
      organization: 'WisTech Open / Chippewa Valley Technical College — Open RN',
      url: 'https://www.youtube.com/watch?v=V2Xq4GWcfow',
      accessedAt: '2026-12-11',
      publicationDate: '2023-01-14',
      notes: 'Instructor demonstration; video description states CC BY 4.0. Verify original license/attribution and compare outlet, receptacle and documentation steps with local policy.'
    }
  ],
  videoCandidateId: 'openrn-emptying-drainage-bag-b025',
  review: {
    status: 'draft',
    reviewerRole: null,
    approvedAt: null,
    version: '0.1.0-draft',
    nextReviewAt: null,
    outstanding: [
      'Qualified adult catheter-care nurse, IPC lead and fluid-balance clinician review.',
      'Confirm exact bag/outlet design, patient-dedicated receptacle, outlet cleaning, measurement and waste workflow for each facility.',
      'Confirm local emptying frequency, bag-position and closed-system requirements without importing another country’s policy.',
      'Watch the full Open RN demonstration and verify the original CC BY 4.0 license/attribution, device match, accessibility and local policy compatibility.',
      'Confirm the draft maps to the approved five-section learner format.'
    ]
  }
})

// B-001, B-015, B-016 and B-028–B-041: common adult ward procedures.
// Draft-only records: all remain locked pending qualified clinical and jurisdictional review.
procedureDrafts.push(
{
  "id": "B-001",
  "title": "Clinical hand hygiene",
  "level": "Basic",
  "category": "Infection prevention and control",
  "summary": "Use alcohol-based hand rub or soap and running water according to the clinical indication and local IPC policy. Soap and water are required when hands are visibly soiled and for specified organism/outbreak situations under local guidance.",
  "population": "Adults aged 18 years and over receiving or providing care in a healthcare setting",
  "reviewStatus": "draft",
  "publicationStatus": "locked_pending_clinical_review",
  "contentVersion": "0.1.0-draft",
  "purpose": "To reduce transient and resident microorganisms on hands and lower the risk of transmitting pathogens between patients, staff and the care environment.",
  "indications": "Perform hand hygiene at the locally adopted WHO Five Moments or equivalent indications, including before patient contact, before an aseptic task, after body-fluid exposure risk, after patient contact and after contact with patient surroundings.",
  "equipment": [
    "Approved alcohol-based hand rub or access to a handwashing sink, liquid soap and disposable towels.",
    "Hand-hygiene audit/teaching materials when competency is being assessed."
  ],
  "steps": [
    "Identify the care activity and determine whether hand rub or soap-and-water handwashing is indicated by visible soil, exposure, organism-specific guidance and local policy.",
    "Remove hand/wrist jewellery and ensure nails and skin comply with local IPC requirements; cover cuts with an appropriate waterproof dressing.",
    "For hand rub, apply enough product to cover all hand surfaces and rub palms, backs of hands, between fingers, thumbs, fingertips and wrists until completely dry.",
    "For soap and water, wet hands, apply liquid soap and systematically rub all surfaces, including thumbs, fingertips, nail folds and interdigital spaces, for the duration specified by the adopted standard.",
    "Rinse thoroughly with running water while keeping hands positioned to avoid recontamination.",
    "Dry completely with a single-use towel; use the towel to turn off a manual tap where required.",
    "Apply hand-care product only if compatible with the hand-hygiene product and local policy.",
    "Perform hand hygiene again if hands become contaminated during glove removal or another care activity."
  ],
  "safetyPrecautions": [
    "Gloves do not replace hand hygiene; perform it at the indicated moments.",
    "Do not apply alcohol hand rub to visibly dirty or contaminated hands; use soap and water.",
    "Follow organism/outbreak-specific requirements and local product instructions; do not invent a universal duration where standards differ.",
    "Allow alcohol hand rub to dry fully before gloves or patient contact.",
    "Report dermatitis, damaged skin or product intolerance through occupational-health pathways."
  ],
  "sources": [
    {
      "id": "evidence-b-001",
      "title": "WHO Guidelines on Hand Hygiene in Health Care",
      "organization": "World Health Organization",
      "url": "https://www.who.int/publications/i/item/9789241597906",
      "accessedAt": "2026-12-15",
      "notes": "Evidence lead for qualified review; verify current edition, population applicability and jurisdictional requirements before approval."
    }
  ],
  "review": {
    "status": "draft",
    "reviewerRole": null,
    "approvedAt": null,
    "version": "0.1.0-draft",
    "nextReviewAt": null,
    "outstanding": [
      "Qualified adult nursing/subject-matter clinical review and jurisdiction-specific adaptation.",
      "Confirm local scope, equipment, documentation, stop/escalation criteria and facility policy.",
      "Identify and fully review an exact practical demonstration; verify captions, accessibility and reuse/embedding rights before approval.",
      "Confirm the learner-facing page uses the five agreed sections and does not expose this draft before approval."
    ]
  }
},
{
  "id": "B-015",
  "title": "Assisting an adult patient to use a bedpan",
  "level": "Basic",
  "category": "Elimination and personal care",
  "summary": "Practical assistance with bedpan use for an adult who cannot safely access a toilet or commode; preserve dignity, comfort, skin integrity and infection prevention.",
  "population": "Adults aged 18 years and over who require assistance with elimination while in bed",
  "reviewStatus": "draft",
  "publicationStatus": "locked_pending_clinical_review",
  "contentVersion": "0.1.0-draft",
  "purpose": "To enable an adult patient with limited mobility to pass urine or stool safely while in bed, while supporting independence and preventing spills, pressure injury and contamination.",
  "indications": "Use when the patient needs to eliminate and cannot safely or promptly use a toilet or commode. Select a standard or fracture bedpan according to mobility, positioning restrictions, comfort and the device design.",
  "equipment": [
    "Appropriate bedpan with cover if available (standard or fracture type).",
    "Disposable gloves and additional PPE based on anticipated exposure.",
    "Waterproof/absorbent bed protection when indicated.",
    "Toilet tissue, wipes or washcloth, cleansing supplies and hand-hygiene facilities.",
    "Dedicated receptacle/sluice access and approved cleaning/disinfection supplies.",
    "Graduated measuring container only when output measurement is prescribed or required."
  ],
  "steps": [
    "Confirm the patient’s preferred method, mobility/positioning restrictions, ability to assist, and whether urine or stool must be measured or a specimen collected; explain the procedure and obtain consent.",
    "Gather equipment, perform hand hygiene, provide privacy and position the bed at a safe working height while maintaining the patient’s comfort and prescribed precautions.",
    "Place an absorbent waterproof pad beneath the hips if indicated; expose only the area needed and keep the patient covered.",
    "Put on gloves immediately before handling the bedpan. Ask the patient to bend the knees and lift the hips if able; support only as trained and permitted.",
    "If the patient cannot lift the hips, use the approved side-rolling technique with adequate assistance and spinal/orthopaedic precautions; position the bedpan without dragging it across the skin.",
    "Check that the bedpan is correctly positioned, stable and comfortable. Raise the head of the bed only as tolerated and permitted by the patient’s clinical restrictions.",
    "Place toilet tissue, hand wipes and the call bell within reach. Explain how to signal when finished; remain nearby or observe at the frequency required by the care plan rather than leaving an unsafe patient unattended.",
    "When the patient signals, perform hand hygiene as needed, put on clean gloves and lower the head of the bed if required for safe removal.",
    "Ask the patient to lift the hips if able, or assist with the approved side-roll technique. Remove the bedpan carefully without spilling or shearing the skin.",
    "Provide or assist with perineal hygiene as needed, using the correct direction and clean materials; offer hand hygiene and restore clothing, linen, comfort and privacy.",
    "Observe the output and skin condition. Measure and record output only when required; collect a specimen only into the correct labelled container using the separate specimen procedure.",
    "Empty contents into the designated sluice/toilet using the approved method, clean/disinfect reusable equipment according to facility policy, remove gloves and perform hand hygiene.",
    "Return the bed to the prescribed safe position, place the call bell within reach and document assistance, output if required, tolerance and any concerns."
  ],
  "safetyPrecautions": [
    "Do not use a bedpan if a safer toilet/commode option is appropriate and available; promote patient independence.",
    "Never pull the patient across the bedpan or drag it over fragile skin; use adequate staff and approved handling aids.",
    "Follow spinal, pelvic, hip, fracture and post-operative movement restrictions; seek assistance if positioning is uncertain.",
    "Do not leave a patient unattended on a bedpan when cognition, mobility, falls risk, distress or clinical condition makes this unsafe; avoid prolonged pressure.",
    "Use gloves and additional PPE according to exposure risk; change gloves and perform hand hygiene between contaminated and clean tasks.",
    "Do not pour or rinse contents in a clinical handwashing sink; follow designated sluice and equipment decontamination policy.",
    "Escalate pain, bleeding, new skin injury, inability to pass urine/stool, unexpected output or acute deterioration according to local policy."
  ],
  "sources": [
    {
      "id": "evidence-b-015-bedpan",
      "title": "Nursing Bedpan Management",
      "organization": "NCBI Bookshelf / StatPearls",
      "url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK499978/",
      "accessedAt": "2026-12-15",
      "notes": "Clinical skills reference for bedpan selection, positioning, hygiene and removal. Use as an evidence lead only; adult applicability, handling technique, equipment cleaning and local policy require qualified review."
    }
  ],
  "videoCandidateId": "wgtc-bedpan-b015",
  "review": {
    "status": "draft",
    "reviewerRole": null,
    "approvedAt": null,
    "version": "0.1.0-draft",
    "nextReviewAt": null,
    "outstanding": [
      "Qualified adult nursing/subject-matter clinical review and jurisdiction-specific adaptation.",
      "Confirm local scope, equipment, documentation, stop/escalation criteria and facility policy.",
      "Identify and fully review an exact practical demonstration; verify captions, accessibility and reuse/embedding rights before approval.",
      "Confirm the learner-facing page uses the five agreed sections and does not expose this draft before approval."
    ]
  }
},
{
  "id": "B-016",
  "title": "Assisting an adult patient to use a urinal",
  "level": "Basic",
  "category": "Elimination and personal care",
  "summary": "Practical assistance with a urinal for an adult who can void while remaining in bed or at the bedside; support independence, privacy and accurate output measurement when required.",
  "population": "Adults aged 18 years and over who require assistance with elimination while in bed",
  "reviewStatus": "draft",
  "publicationStatus": "locked_pending_clinical_review",
  "contentVersion": "0.1.0-draft",
  "purpose": "To provide a convenient, safe means for an adult patient to pass urine when walking to a toilet is not appropriate or is temporarily unavailable.",
  "indications": "Use when the patient needs to void and a urinal is suitable for their anatomy, mobility, positioning and clinical condition. Offer assistance promptly and encourage independent use when safe.",
  "equipment": [
    "Appropriate clean urinal suited to the patient and their anatomy.",
    "Disposable gloves and additional PPE based on anticipated exposure.",
    "Absorbent pad or waterproof protection when indicated.",
    "Toilet tissue, wipes or washcloth and hand-hygiene facilities.",
    "Graduated measuring container or calibrated urinal only when output measurement is required.",
    "Approved cleaning/disinfection supplies and designated storage area."
  ],
  "steps": [
    "Confirm the patient’s preferred urinal, ability to position and hold it, mobility restrictions, and whether urine measurement or specimen collection is required; explain and obtain consent.",
    "Gather equipment, perform hand hygiene, provide privacy and position the patient comfortably according to their mobility and clinical restrictions.",
    "Place an absorbent pad beneath the area if leakage is possible. Put on gloves immediately before handling the urinal.",
    "Assist the patient to a suitable position, such as supported sitting, standing or side-lying, according to ability and the care plan.",
    "Position the urinal securely and explain how the patient can hold or signal for assistance. Avoid forcing a position or causing pressure against skin.",
    "Provide privacy while ensuring the patient can call for help. Do not leave an unstable or confused patient unsupported.",
    "When voiding is complete, assist the patient to remove the urinal without spilling; provide tissue and hygiene assistance as needed.",
    "Inspect urine appearance only as relevant to the care plan and measure the amount when prescribed or required by the monitoring pathway.",
    "If a specimen is required, transfer it using the designated specimen process into the correct labelled container; do not treat urine in the urinal as a sterile specimen.",
    "Empty the urinal into the designated toilet/sluice using the approved method, then clean and disinfect or dispose of it according to manufacturer instructions and facility policy.",
    "Remove gloves and perform hand hygiene. Restore clothing, bedding, comfort and privacy; ensure the call bell is accessible.",
    "Document assistance, measured output and relevant observations, tolerance, and any difficulty or concern requiring handover."
  ],
  "safetyPrecautions": [
    "Use a urinal appropriate to the patient’s anatomy and ability; do not assume one design suits every patient.",
    "Do not force standing or unsupported sitting in a patient with falls risk, weakness, dizziness or movement restrictions.",
    "Maintain privacy and dignity while ensuring an unsafe patient is not left unattended.",
    "Prevent spills and contamination of wounds, dressings, vascular access devices, linen and the surrounding environment.",
    "Use gloves and additional PPE according to exposure risk; perform hand hygiene after glove removal and between patients.",
    "Do not record an estimated amount as measured output; document inability to measure or any spillage clearly.",
    "Do not collect a diagnostic specimen from a used urinal unless the laboratory and local specimen policy explicitly permit the method; use a clean appropriate collection container.",
    "Escalate inability to void, pain, visible blood, unexpected urine characteristics or other concerning changes according to local policy."
  ],
  "sources": [
    {
      "id": "evidence-b-016-urinal",
      "title": "Chapter 5: Provide for Personal Care Needs of Clients — Skills Checklist: Assisting with a Urinal",
      "organization": "NCBI Bookshelf / Nursing Assistant",
      "url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK599385/",
      "accessedAt": "2026-12-15",
      "notes": "Skills checklist describes assisting with urinal use, positioning, privacy, output observation and hygiene. Nursing-assistant educational source; adult RN practice, measurement, infection prevention and local policy require qualified review."
    }
  ],
  "videoCandidateId": "openrn-urinal-b016",
  "review": {
    "status": "draft",
    "reviewerRole": null,
    "approvedAt": null,
    "version": "0.1.0-draft",
    "nextReviewAt": null,
    "outstanding": [
      "Qualified adult nursing/subject-matter clinical review and jurisdiction-specific adaptation.",
      "Confirm local scope, equipment, documentation, stop/escalation criteria and facility policy.",
      "Identify and fully review an exact practical demonstration; verify captions, accessibility and reuse/embedding rights before approval.",
      "Confirm the learner-facing page uses the five agreed sections and does not expose this draft before approval."
    ]
  }
},
{
  "id": "B-028",
  "title": "Adult skin inspection and documentation",
  "level": "Basic",
  "category": "Skin, wound and personal care",
  "summary": "Adequate lighting, privacy, gloves/PPE as indicated, approved skin assessment documentation and repositioning aids where needed.",
  "population": "Adults aged 18 years and over receiving inpatient or community nursing care",
  "reviewStatus": "draft",
  "publicationStatus": "locked_pending_clinical_review",
  "contentVersion": "0.1.0-draft",
  "purpose": "To identify and document changes in skin integrity, colour, temperature, moisture, texture and discomfort so that concerns can be acted on promptly.",
  "indications": "Perform as part of admission/ongoing nursing assessment, personal care, repositioning, device checks or when the patient reports discomfort or a new skin concern.",
  "equipment": [
    "Good lighting and privacy screen/curtains.",
    "Gloves and PPE according to exposure risk.",
    "Approved skin assessment chart and camera only where consent and policy permit."
  ],
  "steps": [
    "Explain the inspection, obtain consent and ask about pain, itch, tenderness or areas the patient is concerned about.",
    "Review mobility, sensation, continence, nutrition, perfusion, medical devices and prior skin concerns that affect inspection priorities.",
    "Provide privacy and adequate lighting; expose only the area being assessed and use a chaperone where required or requested.",
    "Inspect visible skin systematically, including pressure-prone areas and beneath/around devices when safe and authorized.",
    "Compare findings with the patient's baseline and consider natural skin-tone variation; assess colour changes using appropriate lighting and other signs rather than relying only on redness.",
    "Observe skin integrity, moisture, temperature, texture, swelling, bruising, rash, wounds and device-related marks; avoid forceful rubbing or blanching tests unless part of an approved assessment.",
    "Ask the patient about tenderness or altered sensation and assess gently within competence; do not probe wounds or manipulate devices.",
    "Document exact site, laterality, appearance, size when appropriate, symptoms, device association and actions taken using approved terminology.",
    "Escalate new non-blanching changes, skin breakdown, rapidly spreading changes, suspected infection, unexplained bruising or device injury through local pathways.",
    "Reposition or protect the area only in accordance with the care plan and approved prevention/treatment pathway; hand over findings."
  ],
  "safetyPrecautions": [
    "Do not rely on redness alone; changes may appear differently across skin tones.",
    "Do not stage/classify a pressure injury unless trained and authorized using the adopted classification system.",
    "Do not massage persistent discolouration or bony prominences.",
    "Do not remove essential dressings, devices or supports solely to inspect without authorization and a safe plan.",
    "Respect consent, privacy, trauma-informed practice and photography policy; escalate safeguarding concerns."
  ],
  "sources": [
    {
      "id": "evidence-b-028",
      "title": "Pressure ulcers: prevention and management",
      "organization": "NICE",
      "url": "https://www.nice.org.uk/guidance/cg179",
      "accessedAt": "2026-12-15",
      "notes": "Evidence lead for qualified review; verify current edition, population applicability and jurisdictional requirements before approval."
    }
  ],
  "review": {
    "status": "draft",
    "reviewerRole": null,
    "approvedAt": null,
    "version": "0.1.0-draft",
    "nextReviewAt": null,
    "outstanding": [
      "Qualified adult nursing/subject-matter clinical review and jurisdiction-specific adaptation.",
      "Confirm local scope, equipment, documentation, stop/escalation criteria and facility policy.",
      "Identify and fully review an exact practical demonstration; verify captions, accessibility and reuse/embedding rights before approval.",
      "Confirm the learner-facing page uses the five agreed sections and does not expose this draft before approval."
    ]
  }
},
{
  "id": "B-029",
  "title": "Adult pressure-injury risk assessment using an approved tool",
  "level": "Basic",
  "category": "Skin, wound and personal care",
  "summary": "Locally approved risk-assessment tool, skin inspection documentation and access to individualized prevention resources.",
  "population": "Adults aged 18 years and over in settings using a locally approved pressure-injury risk pathway",
  "reviewStatus": "draft",
  "publicationStatus": "locked_pending_clinical_review",
  "contentVersion": "0.1.0-draft",
  "purpose": "To identify patient-specific factors associated with pressure injury and guide an individualized prevention plan.",
  "indications": "Use at the times specified by the local pathway, including admission, changes in clinical condition or mobility, and transfer between care settings. A score supports but does not replace clinical judgment.",
  "equipment": [
    "Current locally approved risk-assessment tool and documentation record.",
    "Access to pressure-redistributing surfaces, heel offloading and repositioning resources as prescribed."
  ],
  "steps": [
    "Confirm which risk tool and version is approved for the setting and patient group; do not substitute another scale without authorization.",
    "Explain the assessment, obtain consent and review relevant history and current clinical status.",
    "Gather information on mobility/activity, ability to reposition, sensory perception, moisture/continence, nutrition, perfusion and other domains included in the approved tool.",
    "Inspect skin as a separate but linked assessment; record actual findings rather than inferring them from the risk score.",
    "Score each domain according to the tool's definitions and training; do not guess missing data or copy a previous score without reassessment.",
    "Calculate and record the total or category exactly as the tool specifies, including date/time and assessor where required.",
    "Apply clinical judgment to identify risks not captured by the tool, including medical devices, surgery, perfusion problems and patient preference.",
    "Translate identified risks into an individualized prevention plan, such as support surface, heel protection, moisture management, nutrition referral or repositioning approach as appropriate.",
    "Communicate the score, findings and prevention actions to the care team and patient; reassess according to the local pathway and changes in condition."
  ],
  "safetyPrecautions": [
    "Do not use a risk score as a diagnosis or as the sole basis for care decisions.",
    "Do not impose one universal scoring threshold, reassessment interval or repositioning schedule across jurisdictions.",
    "Use the current approved tool version and staff training; tools are not interchangeable.",
    "A low score does not override concerning skin findings or clinical judgment.",
    "Escalate suspected pressure injury for assessment and management under the separate wound-care pathway."
  ],
  "sources": [
    {
      "id": "evidence-b-029",
      "title": "Pressure ulcers: prevention and management",
      "organization": "NICE",
      "url": "https://www.nice.org.uk/guidance/cg179",
      "accessedAt": "2026-12-15",
      "notes": "Evidence lead for qualified review; verify current edition, population applicability and jurisdictional requirements before approval."
    }
  ],
  "review": {
    "status": "draft",
    "reviewerRole": null,
    "approvedAt": null,
    "version": "0.1.0-draft",
    "nextReviewAt": null,
    "outstanding": [
      "Qualified adult nursing/subject-matter clinical review and jurisdiction-specific adaptation.",
      "Confirm local scope, equipment, documentation, stop/escalation criteria and facility policy.",
      "Identify and fully review an exact practical demonstration; verify captions, accessibility and reuse/embedding rights before approval.",
      "Confirm the learner-facing page uses the five agreed sections and does not expose this draft before approval."
    ]
  }
},
{
  "id": "B-030",
  "title": "Repositioning an adult patient according to an individualized care plan",
  "level": "Basic",
  "category": "Skin, wound and personal care",
  "summary": "Approved handling aids and sufficient trained staff according to the patient-specific moving-and-handling plan.",
  "population": "Adults aged 18 years and over who require assistance with repositioning",
  "reviewStatus": "draft",
  "publicationStatus": "locked_pending_clinical_review",
  "contentVersion": "0.1.0-draft",
  "purpose": "To support comfort, function, skin protection and respiratory/circulatory needs through an individualized positioning plan.",
  "indications": "Use when repositioning is prescribed or indicated by the patient's mobility, comfort, skin risk, respiratory needs or rehabilitation plan.",
  "equipment": [
    "Slide sheet or other approved repositioning aid selected by the handling plan.",
    "Pillows/positioning supports and bed controls.",
    "Gloves/PPE only when indicated."
  ],
  "steps": [
    "Check the current mobility/handling plan, weight-bearing restrictions, spinal precautions, lines, drains, wounds and patient preferences.",
    "Explain the planned movement, obtain consent and agree a communication method; invite active participation within ability.",
    "Assess whether the patient can assist and determine the required number of trained staff and equipment; do not improvise a manual lift.",
    "Prepare the bed and environment, apply brakes and adjust working height; protect lines and devices without disconnecting them.",
    "Position the approved slide sheet or aid using the manufacturer's technique and local safe-handling procedure.",
    "Coordinate the movement with the patient and team using a clear count or agreed cue; move smoothly without dragging or twisting the patient.",
    "Place the patient in the prescribed position using supports to maintain alignment and relieve pressure as specified in the care plan.",
    "Check comfort, breathing, pain, limb alignment, skin/device contact points and that call bell and belongings are accessible.",
    "Remove or store handling aids as directed, lower the bed safely and ensure required safety measures are in place.",
    "Document position, tolerance, skin/device observations, assistance/equipment used and any change or refusal; communicate concerns."
  ],
  "safetyPrecautions": [
    "Do not use manual lifting as a default when approved aids are indicated.",
    "Do not reposition against spinal, traction, fracture or other restrictions without the authorized plan.",
    "Stop for new pain, breathlessness, dizziness, resistance, line tension or deterioration and reassess.",
    "Use sufficient trained staff and the specified aid; staff should not exceed local manual-handling limits.",
    "Do not impose a universal turning interval; follow the individualized plan and reassess skin and tolerance."
  ],
  "sources": [
    {
      "id": "evidence-b-030",
      "title": "Pressure ulcers: prevention and management",
      "organization": "NICE",
      "url": "https://www.nice.org.uk/guidance/cg179",
      "accessedAt": "2026-12-15",
      "notes": "Evidence lead for qualified review; verify current edition, population applicability and jurisdictional requirements before approval."
    }
  ],
  "review": {
    "status": "draft",
    "reviewerRole": null,
    "approvedAt": null,
    "version": "0.1.0-draft",
    "nextReviewAt": null,
    "outstanding": [
      "Qualified adult nursing/subject-matter clinical review and jurisdiction-specific adaptation.",
      "Confirm local scope, equipment, documentation, stop/escalation criteria and facility policy.",
      "Identify and fully review an exact practical demonstration; verify captions, accessibility and reuse/embedding rights before approval.",
      "Confirm the learner-facing page uses the five agreed sections and does not expose this draft before approval."
    ]
  }
},
{
  "id": "B-031",
  "title": "Adult bed bath and routine hygiene care",
  "level": "Basic",
  "category": "Skin, wound and personal care",
  "summary": "Patient-selected bathing products and method, clean linen, towels, privacy measures and equipment appropriate to mobility and care plan.",
  "population": "Adults aged 18 years and over who need assistance with bathing or routine hygiene",
  "reviewStatus": "draft",
  "publicationStatus": "locked_pending_clinical_review",
  "contentVersion": "0.1.0-draft",
  "purpose": "To maintain cleanliness, comfort and dignity while supporting independence and allowing observation of skin and functional needs.",
  "indications": "Use when illness, disability, fatigue, mobility limitation or patient preference means assistance with bathing is needed. The patient should do as much as safely possible.",
  "equipment": [
    "Basin or approved bathing system and warm water if used by local policy.",
    "Patient-approved cleanser, washcloths, towels, clean clothing and linen.",
    "Waterproof protection, waste/linen bags and gloves/PPE as indicated.",
    "Mobility aids and pressure-relieving supports per care plan."
  ],
  "steps": [
    "Explain the bath, obtain consent, ask about preferences, usual routine, cultural needs and areas the patient wishes to wash independently.",
    "Review mobility, falls risk, pain, cognition, skin concerns, continence, lines/drains and required assistance; plan the safest bathing method.",
    "Prepare a warm private environment, gather supplies and check water temperature using the approved method before patient contact.",
    "Perform hand hygiene and use task-appropriate PPE; protect bed and maintain the patient's warmth and dignity with a bath blanket.",
    "Clean from cleaner areas toward more soiled areas, using a clean cloth surface for each area and changing water/products when contaminated.",
    "Wash face and body according to patient preference and local practice; avoid vigorous friction and dry skin folds carefully.",
    "Provide perineal care using the separate approved procedure and anatomy-appropriate technique; do not combine with wound or catheter procedures.",
    "Observe skin and pressure areas during care, noting new changes and reporting them; do not diagnose or stage lesions outside competence.",
    "Assist with oral care, hair care, dressing and linen change only when included in the agreed care plan; protect devices and dressings.",
    "Reposition safely, ensure comfort and call bell access, dispose of waste/linen, clean reusable equipment and document care, tolerance, independence and concerns."
  ],
  "safetyPrecautions": [
    "Do not leave a patient at risk of falling unattended in a bath or unsupported at the bedside.",
    "Check water temperature and avoid extremes, especially with impaired sensation or cognition.",
    "Maintain privacy, warmth, consent and patient choice; stop if consent is withdrawn or distress occurs.",
    "Protect lines, drains, wounds and medical devices; follow their separate care plans and do not disconnect them.",
    "Do not use routine bathing as a substitute for prescribed wound, oral, perineal or device care."
  ],
  "sources": [
    {
      "id": "evidence-b-031",
      "title": "Assisting with Hygiene and Health Promotion",
      "organization": "OpenStax / Rice University",
      "url": "https://openstax.org/books/clinical-nursing-skills/pages/7-3-assisting-with-hygiene-and-health-promotion",
      "accessedAt": "2026-12-15",
      "notes": "Evidence lead for qualified review; verify current edition, population applicability and jurisdictional requirements before approval."
    }
  ],
  "review": {
    "status": "draft",
    "reviewerRole": null,
    "approvedAt": null,
    "version": "0.1.0-draft",
    "nextReviewAt": null,
    "outstanding": [
      "Qualified adult nursing/subject-matter clinical review and jurisdiction-specific adaptation.",
      "Confirm local scope, equipment, documentation, stop/escalation criteria and facility policy.",
      "Identify and fully review an exact practical demonstration; verify captions, accessibility and reuse/embedding rights before approval.",
      "Confirm the learner-facing page uses the five agreed sections and does not expose this draft before approval."
    ]
  }
},
{
  "id": "B-032",
  "title": "Adult oral hygiene and mouth care",
  "level": "Basic",
  "category": "Skin, wound and personal care",
  "summary": "Soft toothbrush, suitable toothpaste, denture supplies when relevant and suction-assisted equipment only where staff are trained and authorized.",
  "population": "Adults aged 18 years and over who require assistance with oral hygiene",
  "reviewStatus": "draft",
  "publicationStatus": "locked_pending_clinical_review",
  "contentVersion": "0.1.0-draft",
  "purpose": "To maintain oral cleanliness and comfort, remove plaque/debris and support healthy oral tissues and denture care.",
  "indications": "Use for adults who need assistance due to illness, disability, reduced mobility, fatigue or inability to complete oral hygiene independently. High aspiration-risk and critical-care pathways require separate authorization.",
  "equipment": [
    "Soft-bristled toothbrush and appropriate toothpaste.",
    "Hand hygiene supplies, gloves/PPE, towel and emesis basin.",
    "Denture brush, approved cleanser and labelled container when needed.",
    "Suction toothbrush/equipment only for an approved dependent-care pathway and trained staff.",
    "Patient-appropriate oral and lip moisturiser when indicated."
  ],
  "steps": [
    "Explain care, obtain consent and assess oral condition, dentition, dentures, ability to rinse/spit, swallowing risk and ability to participate.",
    "Select the approved self-care, assisted-care or dependent-care pathway; obtain specialist guidance for dysphagia, reduced consciousness or critical-care airway devices.",
    "Perform hand hygiene, apply task-appropriate PPE and position the patient upright when able; use the approved side-lying or airway-protective position for dependent care.",
    "Protect clothing and bedding; prepare only the products and equipment approved for the patient's pathway.",
    "Remove dentures gently when appropriate, clean separately with approved products and store in a labelled container if not reinserted.",
    "Brush natural teeth and gumlines systematically with a soft toothbrush and suitable toothpaste; clean tongue gently and assist only as needed.",
    "For patients unable to swallow or spit safely, use only the trained, approved suction-assisted method with small controlled amounts; do not pour fluids into the mouth.",
    "Clean oral mucosa gently where indicated; use oral swabs for targeted cleansing or comfort, not as a replacement for toothbrushing when brushing is possible.",
    "Allow rinsing and expectoration only when safe; remove residual product using the approved method for dependent patients.",
    "Moisturize lips/oral tissues as indicated, make the patient comfortable, clean equipment and document findings, care provided, tolerance and escalation."
  ],
  "safetyPrecautions": [
    "Never pour fluid or mouthwash into the mouth of a person unable to swallow and spit reliably.",
    "Suction-assisted care requires equipment, competency and local authorization; do not perform deep suction as routine mouth care.",
    "Do not force the mouth open, insert fingers blindly or use improvised mouth props.",
    "Protect endotracheal/tracheostomy devices; ventilated-patient mouth care follows a separate critical-care bundle.",
    "Escalate bleeding, ulceration, pain, suspected infection, loose teeth, choking, coughing or respiratory distress."
  ],
  "sources": [
    {
      "id": "evidence-b-032",
      "title": "Oral Health in Healthcare Settings to Prevent Pneumonia Toolkit",
      "organization": "US Centers for Disease Control and Prevention",
      "url": "https://www.cdc.gov/healthcare-associated-infections/hcp/prevention-healthcare/oral-health-pneumonia-toolkit.html",
      "accessedAt": "2026-12-15",
      "notes": "Evidence lead for qualified review; verify current edition, population applicability and jurisdictional requirements before approval."
    }
  ],
  "review": {
    "status": "draft",
    "reviewerRole": null,
    "approvedAt": null,
    "version": "0.1.0-draft",
    "nextReviewAt": null,
    "outstanding": [
      "Qualified adult nursing/subject-matter clinical review and jurisdiction-specific adaptation.",
      "Confirm local scope, equipment, documentation, stop/escalation criteria and facility policy.",
      "Identify and fully review an exact practical demonstration; verify captions, accessibility and reuse/embedding rights before approval.",
      "Confirm the learner-facing page uses the five agreed sections and does not expose this draft before approval."
    ]
  }
},
{
  "id": "B-033",
  "title": "Adult perineal hygiene care",
  "level": "Basic",
  "category": "Skin, wound and personal care",
  "summary": "Approved gentle cleanser/wipes, clean cloths, privacy measures and patient-specific barrier product only when indicated.",
  "population": "Adults aged 18 years and over requiring assistance with external perineal hygiene",
  "reviewStatus": "draft",
  "publicationStatus": "locked_pending_clinical_review",
  "contentVersion": "0.1.0-draft",
  "purpose": "To maintain cleanliness and comfort of external genital, perineal and perianal skin and reduce moisture-associated irritation.",
  "indications": "Use for routine hygiene or after urinary/faecal soiling when the patient cannot complete care independently. This is external hygiene only.",
  "equipment": [
    "Clean gloves and task-appropriate PPE; hand-hygiene supplies.",
    "Disposable wipes or soft cloths and locally approved gentle cleanser.",
    "Waterproof pad, towels, waste and linen receptacles.",
    "Patient-specific barrier product only when indicated."
  ],
  "steps": [
    "Explain the procedure, obtain consent, ask preferences and chaperone preference, and preserve privacy and dignity.",
    "Prepare supplies and review skin concerns, pain, mobility, catheter presence and any wound-care plan; do not combine this with internal or wound procedures.",
    "Perform hand hygiene, apply gloves/PPE and position the patient safely with only the area being cleaned exposed.",
    "Remove gross soiling gently with a disposable wipe and discard it; use a fresh wipe or clean cloth surface for every stroke.",
    "Clean external genital areas before the anal area, moving from less contaminated to more contaminated regions without wiping back and forth.",
    "For vulval anatomy, separate external folds gently as needed and wipe from front toward the anus; do not insert anything into the vagina.",
    "For penile anatomy, retract foreskin only if it moves easily, clean gently, dry and immediately return it to its normal position; never force retraction.",
    "Clean surrounding folds and inner thighs using fresh wipe surfaces; change gloves/perform hand hygiene when required by contamination and local sequence.",
    "Turn the patient safely if needed and cleanse buttocks/perianal area last using fresh materials; pat dry without friction.",
    "Apply an approved barrier product only when indicated, restore comfort and privacy, dispose of supplies and document skin findings and care."
  ],
  "safetyPrecautions": [
    "This is external hygiene only; no vaginal insertion, douching, internal cleansing or genital examination.",
    "Never force foreskin retraction; return it immediately after cleaning to prevent paraphimosis.",
    "Do not disconnect, flush or manipulate a urinary catheter during hygiene care.",
    "Use fresh wipe surfaces and cleanse the anal area last; avoid vigorous friction and harsh/unprescribed antiseptics.",
    "Stop for pain, distress or withdrawn consent; escalate skin breakdown, bleeding, discharge, swelling or safeguarding concerns."
  ],
  "sources": [
    {
      "id": "evidence-b-033",
      "title": "Assisting with Hygiene and Health Promotion",
      "organization": "OpenStax / Rice University",
      "url": "https://openstax.org/books/clinical-nursing-skills/pages/7-3-assisting-with-hygiene-and-health-promotion",
      "accessedAt": "2026-12-15",
      "notes": "Evidence lead for qualified review; verify current edition, population applicability and jurisdictional requirements before approval."
    }
  ],
  "review": {
    "status": "draft",
    "reviewerRole": null,
    "approvedAt": null,
    "version": "0.1.0-draft",
    "nextReviewAt": null,
    "outstanding": [
      "Qualified adult nursing/subject-matter clinical review and jurisdiction-specific adaptation.",
      "Confirm local scope, equipment, documentation, stop/escalation criteria and facility policy.",
      "Identify and fully review an exact practical demonstration; verify captions, accessibility and reuse/embedding rights before approval.",
      "Confirm the learner-facing page uses the five agreed sections and does not expose this draft before approval."
    ]
  }
},
{
  "id": "B-034",
  "title": "Basic wound assessment and documentation",
  "level": "Basic",
  "category": "Skin, wound and personal care",
  "summary": "Approved wound documentation framework, measuring tool where indicated, PPE and photography equipment only when authorized.",
  "population": "Adults aged 18 years and over with an existing wound within the assessor's competence",
  "reviewStatus": "draft",
  "publicationStatus": "locked_pending_clinical_review",
  "contentVersion": "0.1.0-draft",
  "purpose": "To observe and document the condition of an existing wound and surrounding skin so that changes are recognized and referred appropriately.",
  "indications": "Use during an authorized wound review or dressing change for wounds within the local definition of basic assessment. Complex wounds require specialist pathways.",
  "equipment": [
    "Hand hygiene supplies and task-appropriate PPE.",
    "Approved wound assessment chart and measuring device if required.",
    "Dressing supplies to protect the wound after assessment, as prescribed.",
    "Camera only where consent, privacy and policy permit."
  ],
  "steps": [
    "Confirm the wound-care plan, assessor scope and whether the wound is suitable for basic assessment; seek specialist review if complex or deteriorating.",
    "Explain the assessment, obtain consent and provide privacy; review relevant history, pain and patient-reported changes.",
    "Perform hand hygiene and apply PPE; prepare a clean field and follow the approved aseptic approach if the dressing is removed under the care plan.",
    "Observe the wound and surrounding skin without probing, debriding or disturbing adherent tissue; note site, laterality and wound type as documented.",
    "Describe wound bed, edges, surrounding skin, exudate, odour after cleansing if local framework requires, and any visible structures using objective terms.",
    "Measure length, width and depth only if trained, authorized and permitted by the local framework; use a consistent method and do not probe tunnels or undermining.",
    "Assess pain and patient tolerance; compare with previous documented findings and note meaningful change.",
    "Photograph only with informed consent, approved device, secure storage and local policy; never use a personal device.",
    "Apply or replace the prescribed protective dressing if included in the care plan, and escalate unexpected findings to the responsible clinician/wound specialist.",
    "Document objective findings, measurement method, dressing applied, pain/tolerance, escalation and follow-up plan."
  ],
  "safetyPrecautions": [
    "Do not diagnose wound aetiology, stage pressure injury or classify complex wounds unless trained and authorized.",
    "Do not probe, debride, take tissue samples or independently alter the treatment plan.",
    "Escalate spreading erythema/discolouration, increasing pain, purulent drainage, systemic illness, exposed deep structures or rapid deterioration.",
    "Follow local consent and information-governance rules for wound photography.",
    "Use consistent terminology and measurement methods; do not infer healing from a single observation."
  ],
  "sources": [
    {
      "id": "rch-wound-assessment-management-guideline",
      "title": "Nursing guideline: Wound assessment and management",
      "organization": "The Royal Children's Hospital Melbourne",
      "url": "https://www.rch.org.au/rchcpg/hospital_clinical_guideline_index/wound_assessment_and_management/",
      "accessedAt": "2026-12-15",
      "notes": "Hospital clinical guideline covering wound assessment, preparation, aseptic technique selection, dressing change workflow, PPE and equipment disposal. Although the guideline is from a paediatric hospital, use only general procedural principles after adult-clinician review; it is not a substitute for adult wound-specific policy."
    }
  ],
  "review": {
    "status": "draft",
    "reviewerRole": null,
    "approvedAt": null,
    "version": "0.1.0-draft",
    "nextReviewAt": null,
    "outstanding": [
      "Qualified adult nursing/subject-matter clinical review and jurisdiction-specific adaptation.",
      "Confirm local scope, equipment, documentation, stop/escalation criteria and facility policy.",
      "Identify and fully review an exact practical demonstration; verify captions, accessibility and reuse/embedding rights before approval.",
      "Confirm the learner-facing page uses the five agreed sections and does not expose this draft before approval."
    ]
  }
},
{
  "id": "B-035",
  "title": "Simple wound dressing change",
  "level": "Basic",
  "category": "Skin, wound and personal care",
  "summary": "Prescribed dressing product, approved aseptic technique supplies, PPE and manufacturer instructions.",
  "population": "Adults aged 18 years and over with a wound assessed as suitable for a simple dressing change under an approved plan",
  "reviewStatus": "draft",
  "publicationStatus": "locked_pending_clinical_review",
  "contentVersion": "0.1.0-draft",
  "purpose": "To remove or replace a prescribed simple wound dressing while protecting the wound, surrounding skin and patient comfort.",
  "indications": "Use only when the current care plan specifies a simple dressing change and the wound remains within the local definition of simple; complex, infected or device-associated wounds need separate pathways.",
  "equipment": [
    "Prescribed dressing and compatible fixation materials.",
    "Hand hygiene supplies, gloves/PPE and waste receptacle.",
    "Clean/aseptic field and sterile supplies as required by the local ANTT/aseptic policy.",
    "Approved cleansing solution only if specified in the plan."
  ],
  "steps": [
    "Verify patient identity, wound-care plan, dressing product, timing and staff authorization; clarify any discrepancy before proceeding.",
    "Explain the procedure, obtain consent, assess pain and provide privacy; arrange analgesia only as prescribed/authorized.",
    "Perform hand hygiene, prepare the environment and equipment, and apply the local aseptic technique standard appropriate to the wound and procedure.",
    "Remove the existing dressing gently; if adherent, follow the approved plan for safe removal rather than pulling tissue or improvising a solution.",
    "Observe the removed dressing and wound for unexpected drainage, bleeding, odour or deterioration; escalate concerns before continuing.",
    "Cleanse only with the solution and method specified in the care plan and product instructions; avoid unapproved antiseptics or routine irrigation.",
    "Protect surrounding skin and apply the exact prescribed dressing in accordance with manufacturer instructions, maintaining the required contact and fixation.",
    "Label/date the dressing if required by local policy and ensure it is secure without restricting circulation or movement.",
    "Dispose of waste, remove PPE and perform hand hygiene; make the patient comfortable.",
    "Document wound observations, products used, dressing condition, pain/tolerance, any deviation, escalation and next planned review."
  ],
  "safetyPrecautions": [
    "Do not independently select or substitute dressings, cleansing solutions or change intervals.",
    "Stop and seek review for unexpected bleeding, severe pain, spreading inflammation, purulent drainage, systemic symptoms or exposed structures.",
    "Use the aseptic technique required by the local standard; do not assume one technique applies to every wound.",
    "Do not perform debridement, packing of complex cavities, drain care, NPWT, burn care or complex diabetic-foot/pressure-injury treatment under this basic procedure.",
    "Check allergies/sensitivities and manufacturer instructions; do not apply products outside their approved use."
  ],
  "sources": [
    {
      "id": "rch-wound-assessment-management-guideline",
      "title": "Nursing guideline: Wound assessment and management",
      "organization": "The Royal Children's Hospital Melbourne",
      "url": "https://www.rch.org.au/rchcpg/hospital_clinical_guideline_index/wound_assessment_and_management/",
      "accessedAt": "2026-12-15",
      "notes": "Hospital clinical guideline covering wound assessment, preparation, aseptic technique selection, dressing change workflow, PPE and equipment disposal. Although the guideline is from a paediatric hospital, use only general procedural principles after adult-clinician review; it is not a substitute for adult wound-specific policy."
    }
  ],
  "review": {
    "status": "draft",
    "reviewerRole": null,
    "approvedAt": null,
    "version": "0.1.0-draft",
    "nextReviewAt": null,
    "outstanding": [
      "Qualified adult nursing/subject-matter clinical review and jurisdiction-specific adaptation.",
      "Confirm local scope, equipment, documentation, stop/escalation criteria and facility policy.",
      "Identify and fully review an exact practical demonstration; verify captions, accessibility and reuse/embedding rights before approval.",
      "Confirm the learner-facing page uses the five agreed sections and does not expose this draft before approval."
    ]
  }
},
{
  "id": "B-036",
  "title": "Application of a basic protective bandage",
  "level": "Basic",
  "category": "Skin, wound and personal care",
  "summary": "Approved non-compressive bandage and fixation materials; product instructions and baseline neurovascular assessment where indicated.",
  "population": "Adults aged 18 years and over requiring a non-compressive protective bandage under an approved care plan",
  "reviewStatus": "draft",
  "publicationStatus": "locked_pending_clinical_review",
  "contentVersion": "0.1.0-draft",
  "purpose": "To secure a simple dressing or provide light protection to an area without applying therapeutic compression or immobilization.",
  "indications": "Use only when a non-compressive protective bandage is specified and the user is trained in the selected product and technique.",
  "equipment": [
    "Prescribed non-compressive bandage and fixation material.",
    "Scissors if permitted by product instructions and local sharps safety policy.",
    "PPE and hand-hygiene supplies."
  ],
  "steps": [
    "Confirm the care plan specifies a protective, non-compressive bandage; clarify if compression, splinting or immobilization is intended because those are separate competencies.",
    "Explain the procedure, obtain consent and assess comfort, skin condition and distal circulation/sensation as required by local policy.",
    "Check the bandage product, size, integrity and manufacturer instructions; confirm allergies or skin sensitivities to adhesives/materials.",
    "Position and support the limb comfortably without forcing joints or compromising existing precautions.",
    "Apply the prescribed dressing first if required, then wrap the bandage smoothly with even overlap and no excessive tension, following the product technique.",
    "Avoid wrinkles, constriction and unnecessary layers; leave required distal areas visible for reassessment where appropriate.",
    "Secure the end using the approved fixation method without pins or clips that could injure the patient unless specifically approved.",
    "Reassess comfort, skin, movement, sensation and circulation according to the care plan and local requirements.",
    "Teach the patient how to report increasing pain, numbness, tingling, swelling, colour/temperature change or bandage slippage.",
    "Document product, site, indication, baseline and post-application findings, tolerance and any escalation."
  ],
  "safetyPrecautions": [
    "This is not compression bandaging, splinting, fracture immobilization or vascular support therapy.",
    "Do not apply over an unassessed injury or where constriction may compromise circulation.",
    "Stop and loosen/remove only according to local protocol if new pain, numbness, tingling, swelling or distal perfusion change occurs; seek urgent review when indicated.",
    "Follow product instructions and local policy; do not use pins or improvised fasteners.",
    "Do not cover a dressing or wound in a way that prevents required observation."
  ],
  "sources": [
    {
      "id": "rch-wound-assessment-management-guideline",
      "title": "Nursing guideline: Wound assessment and management",
      "organization": "The Royal Children's Hospital Melbourne",
      "url": "https://www.rch.org.au/rchcpg/hospital_clinical_guideline_index/wound_assessment_and_management/",
      "accessedAt": "2026-12-15",
      "notes": "Hospital clinical guideline covering wound assessment, preparation, aseptic technique selection, dressing change workflow, PPE and equipment disposal. Although the guideline is from a paediatric hospital, use only general procedural principles after adult-clinician review; it is not a substitute for adult wound-specific policy."
    }
  ],
  "review": {
    "status": "draft",
    "reviewerRole": null,
    "approvedAt": null,
    "version": "0.1.0-draft",
    "nextReviewAt": null,
    "outstanding": [
      "Qualified adult nursing/subject-matter clinical review and jurisdiction-specific adaptation.",
      "Confirm local scope, equipment, documentation, stop/escalation criteria and facility policy.",
      "Identify and fully review an exact practical demonstration; verify captions, accessibility and reuse/embedding rights before approval.",
      "Confirm the learner-facing page uses the five agreed sections and does not expose this draft before approval."
    ]
  }
},
{
  "id": "B-037",
  "title": "Repositioning and moving an adult patient in bed using approved aids",
  "level": "Basic",
  "category": "Mobility and safety",
  "summary": "Approved slide sheet/handling aid, trained staff and patient-specific mobility/handling plan.",
  "population": "Adults aged 18 years and over who require assistance to move or reposition in bed",
  "reviewStatus": "draft",
  "publicationStatus": "locked_pending_clinical_review",
  "contentVersion": "0.1.0-draft",
  "purpose": "To move a patient safely in bed while reducing shear, friction and musculoskeletal injury to patients and staff.",
  "indications": "Use according to an individualized moving-and-handling plan for boosting, turning or lateral movement in bed. Complex spinal, traction or unstable trauma cases require specialist plans.",
  "equipment": [
    "Approved slide sheet or repositioning aid selected by the handling plan.",
    "Bed controls, pillows and positioning supports.",
    "Sufficient trained staff and PPE as indicated."
  ],
  "steps": [
    "Review the mobility/handling plan, weight-bearing status, spinal/traction restrictions, pain, cognition, lines, drains and wounds.",
    "Explain the movement, obtain consent and encourage the patient's active participation within ability.",
    "Determine staff numbers and equipment from the plan; do not manually lift or drag as a workaround.",
    "Prepare the bed, apply brakes, adjust height and clear the surrounding area; ensure lines have sufficient slack without disconnecting them.",
    "Place the approved aid using the manufacturer's and local safe-handling technique, using coordinated staff roles.",
    "Move the patient with a coordinated cue, keeping alignment and avoiding twisting, dragging or pulling on limbs/devices.",
    "Remove or reposition the aid as specified; place the patient in the planned alignment with pressure-relieving supports.",
    "Reassess comfort, pain, breathing, skin, device sites and limb alignment; ensure call bell and essential items are reachable.",
    "Return bed to safe height and ensure required safety measures; clean/store reusable aids as directed.",
    "Document movement, aid/staff used, tolerance, skin/device observations and any change to the handling plan."
  ],
  "safetyPrecautions": [
    "Never use an unapproved manual lift or exceed local staff handling limits.",
    "Do not move patients with spinal precautions, traction, unstable trauma or complex devices outside their specific plan.",
    "Stop for new pain, distress, breathlessness, resistance, line tension or clinical deterioration.",
    "Use manufacturer instructions and local training for each aid; slide sheets are not interchangeable.",
    "Do not leave the patient in a position that compromises breathing, circulation, skin or access to call bell."
  ],
  "sources": [
    {
      "id": "evidence-b-037",
      "title": "Manual handling at work: guidance",
      "organization": "UK Health and Safety Executive",
      "url": "https://www.hse.gov.uk/msd/manual-handling/",
      "accessedAt": "2026-12-15",
      "notes": "Evidence lead for qualified review; verify current edition, population applicability and jurisdictional requirements before approval."
    }
  ],
  "review": {
    "status": "draft",
    "reviewerRole": null,
    "approvedAt": null,
    "version": "0.1.0-draft",
    "nextReviewAt": null,
    "outstanding": [
      "Qualified adult nursing/subject-matter clinical review and jurisdiction-specific adaptation.",
      "Confirm local scope, equipment, documentation, stop/escalation criteria and facility policy.",
      "Identify and fully review an exact practical demonstration; verify captions, accessibility and reuse/embedding rights before approval.",
      "Confirm the learner-facing page uses the five agreed sections and does not expose this draft before approval."
    ]
  }
},
{
  "id": "B-038",
  "title": "Assisted transfer of an adult patient between bed and chair",
  "level": "Basic",
  "category": "Mobility and safety",
  "summary": "Appropriate chair, footwear, transfer belt or standing aid only if specified, and trained staff according to plan.",
  "population": "Adults aged 18 years and over authorized for an assisted bed-to-chair transfer",
  "reviewStatus": "draft",
  "publicationStatus": "locked_pending_clinical_review",
  "contentVersion": "0.1.0-draft",
  "purpose": "To support safe movement between bed and chair using the patient's assessed mobility and approved transfer equipment.",
  "indications": "Use only when the current mobility plan authorizes a standing or pivot transfer and identifies the required assistance and equipment.",
  "equipment": [
    "Stable chair with brakes/armrests as appropriate.",
    "Non-slip footwear and walking aid if prescribed.",
    "Transfer belt or standing aid only when included in the plan.",
    "Call bell and environment clearance."
  ],
  "steps": [
    "Verify the current transfer/mobility plan, weight-bearing status, cognition, symptoms, lines and required staff/equipment.",
    "Explain the transfer, obtain consent and confirm the patient can follow instructions and participate as planned.",
    "Check for dizziness, pain, breathlessness or acute change; defer and seek review if transfer safety is uncertain.",
    "Position chair close to bed on the approved side, apply brakes and clear obstacles; ensure footwear and prescribed aids are ready.",
    "Adjust bed height and assist the patient to sit at the edge using the approved method; pause and assess tolerance before standing.",
    "Apply the transfer aid or belt only as trained and authorized; never pull the patient by arms, neck or clothing.",
    "Cue the patient to stand and pivot/step according to the individualized plan with staff guarding and supporting as trained.",
    "Guide the patient to feel the chair behind the legs and lower with controlled support; do not allow an uncontrolled drop.",
    "Position comfortably, ensure posture and required supports, reconnect no devices unless authorized, and place call bell within reach.",
    "Document assistance level, equipment, tolerance, symptoms, transfer outcome and any change/escalation."
  ],
  "safetyPrecautions": [
    "Do not attempt a standing transfer if the patient is not authorized/able to bear weight as required by the plan.",
    "Use a hoist or specialist transfer method when specified; this procedure does not teach hoist operation.",
    "Stop for dizziness, collapse, chest pain, breathlessness, new weakness or loss of balance and follow escalation policy.",
    "Never use a transfer belt or standing aid without training and authorization.",
    "Do not infer mobility ability from prior transfers; reassess current condition and follow the latest plan."
  ],
  "sources": [
    {
      "id": "openstax-clinical-nursing-skills-transferring-patients",
      "title": "9.3 Transferring Patients — Clinical Nursing Skills",
      "organization": "OpenStax / Rice University",
      "url": "https://openstax.org/books/clinical-nursing-skills/pages/9-3-transferring-patients",
      "accessedAt": "2026-12-15",
      "notes": "Nursing education reference for patient transfer preparation, assessment of ability to bear weight, equipment selection, communication and safe transfer/ambulation principles. Adapt techniques to the patient-specific handling plan, local policy and staff competency."
    }
  ],
  "review": {
    "status": "draft",
    "reviewerRole": null,
    "approvedAt": null,
    "version": "0.1.0-draft",
    "nextReviewAt": null,
    "outstanding": [
      "Qualified adult nursing/subject-matter clinical review and jurisdiction-specific adaptation.",
      "Confirm local scope, equipment, documentation, stop/escalation criteria and facility policy.",
      "Identify and fully review an exact practical demonstration; verify captions, accessibility and reuse/embedding rights before approval.",
      "Confirm the learner-facing page uses the five agreed sections and does not expose this draft before approval."
    ]
  }
},
{
  "id": "B-039",
  "title": "Assisted ambulation of an adult patient",
  "level": "Basic",
  "category": "Mobility and safety",
  "summary": "Prescribed walking aid, suitable footwear, required staff and monitoring equipment specified by the mobility plan.",
  "population": "Adults aged 18 years and over authorized to mobilize with assistance",
  "reviewStatus": "draft",
  "publicationStatus": "locked_pending_clinical_review",
  "contentVersion": "0.1.0-draft",
  "purpose": "To support safe walking and functional mobility while observing tolerance and using the patient's prescribed assistance and mobility aid.",
  "indications": "Use when an individualized mobility plan authorizes assisted ambulation. First mobilization after high-risk surgery, acute stroke or unstable illness requires its specific pathway.",
  "equipment": [
    "Prescribed walking aid and supportive non-slip footwear.",
    "Gait belt only if authorized and staff are trained.",
    "Monitoring equipment only when indicated by the plan.",
    "Clear route and chair for rest."
  ],
  "steps": [
    "Confirm the current mobility plan, assistance level, weight-bearing status, route, distance/goal and any precautions.",
    "Explain the walk, obtain consent and assess current symptoms, alertness, pain, balance and ability to participate.",
    "Check footwear, clothing, lines/drains and prescribed aid; clear obstacles and plan a rest point.",
    "Assist the patient to sit and stand using the approved transfer technique; pause to assess tolerance before walking.",
    "Walk beside/behind the patient in the trained guarding position appropriate to the aid and mobility plan; do not pull or push the patient.",
    "Observe gait, balance, effort, colour, symptoms and device/line safety throughout; allow the patient to set a safe pace.",
    "Stop at once for chest pain, severe breathlessness, dizziness, new weakness, near-fall, distress or other deterioration and follow escalation policy.",
    "Assist the patient to a safe seated/resting position and obtain observations or clinical review as indicated by local protocol.",
    "Return using the planned route only if safe; ensure the patient is positioned comfortably with call bell accessible.",
    "Document distance or activity achieved, aid and assistance, tolerance, symptoms, observations if required and any deviation/escalation."
  ],
  "safetyPrecautions": [
    "Do not mobilize a patient whose current condition or restrictions make walking unsafe.",
    "Do not use universal distance, oxygen saturation or vital-sign stop thresholds; follow the patient's prescribed pathway and local escalation criteria.",
    "Protect oxygen tubing, drains and lines; do not disconnect essential therapy to facilitate walking.",
    "Use the correct aid and staff assistance; never improvise a gait belt or lifting technique.",
    "Stop and escalate promptly after a fall, near-fall or acute deterioration."
  ],
  "sources": [
    {
      "id": "openstax-clinical-nursing-skills-transferring-patients",
      "title": "9.3 Transferring Patients — Clinical Nursing Skills",
      "organization": "OpenStax / Rice University",
      "url": "https://openstax.org/books/clinical-nursing-skills/pages/9-3-transferring-patients",
      "accessedAt": "2026-12-15",
      "notes": "Nursing education reference for patient transfer preparation, assessment of ability to bear weight, equipment selection, communication and safe transfer/ambulation principles. Adapt techniques to the patient-specific handling plan, local policy and staff competency."
    }
  ],
  "review": {
    "status": "draft",
    "reviewerRole": null,
    "approvedAt": null,
    "version": "0.1.0-draft",
    "nextReviewAt": null,
    "outstanding": [
      "Qualified adult nursing/subject-matter clinical review and jurisdiction-specific adaptation.",
      "Confirm local scope, equipment, documentation, stop/escalation criteria and facility policy.",
      "Identify and fully review an exact practical demonstration; verify captions, accessibility and reuse/embedding rights before approval.",
      "Confirm the learner-facing page uses the five agreed sections and does not expose this draft before approval."
    ]
  }
},
{
  "id": "B-040",
  "title": "Safe use of a prescribed walking frame",
  "level": "Basic",
  "category": "Mobility and safety",
  "summary": "Correct prescribed walking frame, suitable footwear and clear walking environment.",
  "population": "Adults aged 18 years and over prescribed or assessed for a walking frame",
  "reviewStatus": "draft",
  "publicationStatus": "locked_pending_clinical_review",
  "contentVersion": "0.1.0-draft",
  "purpose": "To support safe standing and walking with a correctly fitted and maintained frame using the gait pattern taught by an authorized clinician.",
  "indications": "Use after assessment and instruction by an appropriately trained clinician; frame type and gait sequence depend on the patient's strength, balance and weight-bearing status.",
  "equipment": [
    "Prescribed walking frame with appropriate tips/wheels and accessories.",
    "Non-slip footwear and clear route.",
    "Chair for rest and call bell as appropriate."
  ],
  "steps": [
    "Confirm the mobility plan specifies the frame type, fit, assistance level and gait pattern; do not independently change the device.",
    "Inspect frame for damage, loose parts, worn ferrules, faulty wheels/brakes and correct accessories; remove from use if unsafe.",
    "Explain and demonstrate the authorized technique; ensure the patient can understand and follow instructions.",
    "Check frame height and handgrip position only within trained scope; refer poor fit to the responsible therapist/clinician.",
    "Ensure the patient wears suitable footwear and the route is clear, dry and well lit.",
    "Assist the patient to stand using the approved transfer method; do not pull on the frame to stand unless the device instructions explicitly allow it.",
    "Position and advance the frame according to the patient's taught gait pattern, keeping all feet/wheels stable before stepping as instructed.",
    "Guard the patient at the level specified in the plan; observe balance, fatigue, pain and frame control.",
    "Stop if the frame slips, becomes unstable or the patient develops dizziness, pain or loss of balance; assist to a safe seat.",
    "Document frame condition, fit concerns, teaching/return demonstration, assistance, tolerance and referral."
  ],
  "safetyPrecautions": [
    "Do not use a frame that is damaged, unstable or incorrectly assembled.",
    "Do not teach a generic gait sequence; follow the patient's prescribed pattern and weight-bearing restrictions.",
    "Do not use the frame to pull the patient up from a chair unless manufacturer instructions and local training specifically permit it.",
    "Do not allow the patient to carry items in a way that compromises grip or balance; use approved accessories.",
    "Refer changes in strength, balance, pain or frame fit for reassessment."
  ],
  "sources": [
    {
      "id": "south-tees-how-to-use-walking-frame",
      "title": "How to use a walking frame or wheeled walking frame",
      "organization": "South Tees Hospitals NHS Foundation Trust",
      "url": "https://www.southtees.nhs.uk/resources/how-to-use-a-walking-frame-or-wheeled-walking-frame/",
      "accessedAt": "2026-12-15",
      "notes": "Physiotherapy patient guidance for walking-frame setup, gait sequence, sit-to-stand/sitting, safety checks and environmental hazards. The nurse must use the exact frame and weight-bearing plan prescribed and confirm physiotherapist instruction."
    }
  ],
  "review": {
    "status": "draft",
    "reviewerRole": null,
    "approvedAt": null,
    "version": "0.1.0-draft",
    "nextReviewAt": null,
    "outstanding": [
      "Qualified adult nursing/subject-matter clinical review and jurisdiction-specific adaptation.",
      "Confirm local scope, equipment, documentation, stop/escalation criteria and facility policy.",
      "Identify and fully review an exact practical demonstration; verify captions, accessibility and reuse/embedding rights before approval.",
      "Confirm the learner-facing page uses the five agreed sections and does not expose this draft before approval."
    ]
  }
},
{
  "id": "B-041",
  "title": "Safe use of prescribed crutches or a walking stick",
  "level": "Basic",
  "category": "Mobility and safety",
  "summary": "Correctly sized prescribed crutches or walking stick, suitable footwear and safe environment.",
  "population": "Adults aged 18 years and over prescribed crutches or a walking stick",
  "reviewStatus": "draft",
  "publicationStatus": "locked_pending_clinical_review",
  "contentVersion": "0.1.0-draft",
  "purpose": "To support safe mobility using a correctly fitted prescribed walking aid and the gait pattern taught for the patient's weight-bearing status.",
  "indications": "Use only after assessment and instruction by an appropriately trained clinician. Device selection and gait sequence depend on diagnosis, balance, strength and prescribed weight-bearing status.",
  "equipment": [
    "Prescribed crutches or walking stick with intact tips and grips.",
    "Non-slip footwear and clear walking route.",
    "Chair/rest point and assistance as specified in the mobility plan."
  ],
  "steps": [
    "Confirm device type, side of use, gait pattern, weight-bearing status and assistance level from the current mobility plan.",
    "Inspect the aid for cracks, loose fittings, worn rubber tips, damaged grips and secure adjustment; remove unsafe equipment from use.",
    "Explain and demonstrate the patient's prescribed sequence; do not infer the sequence from the device alone.",
    "Check fit only within training and manufacturer guidance; refer adjustment needs to the responsible therapist/clinician.",
    "Ensure suitable footwear and a clear, dry, well-lit route; remove trip hazards.",
    "Assist the patient to stand using the approved method and ensure balance before stepping.",
    "Coach the exact prescribed gait pattern and sequence for the patient's weight-bearing status, guarding at the authorized level.",
    "Observe grip, posture, aid placement, balance, pain and fatigue; allow rest and do not rush the patient.",
    "Stop for instability, dizziness, new pain, inability to maintain prescribed weight-bearing or device failure; assist to a safe position.",
    "Document teaching, return demonstration, device condition, assistance, tolerance and any referral or escalation."
  ],
  "safetyPrecautions": [
    "Never assume partial, touch or non-weight-bearing status; verify the explicit order/plan.",
    "Do not teach stair negotiation unless separately assessed and included in the authorized training.",
    "Do not use damaged crutches/sticks or worn tips on slippery surfaces.",
    "Do not alter device height or gait pattern outside scope; refer to physiotherapy/occupational therapy.",
    "Escalate new pain, weakness, falls, loss of balance or inability to follow the prescribed sequence."
  ],
  "sources": [
    {
      "id": "gloucestershire-hospitals-how-to-use-crutches",
      "title": "How to use crutches",
      "organization": "Gloucestershire Hospitals NHS Foundation Trust",
      "url": "https://www.gloshospitals.nhs.uk/your-visit/patient-information-leaflets/how-use-crutches/",
      "accessedAt": "2026-12-15",
      "notes": "Hospital physiotherapy patient guidance for crutch adjustment, standing, sitting and gait sequences. Confirm the prescribed weight-bearing status and device fit with the treating physiotherapist; do not generalize one gait pattern to all injuries or patients."
    }
  ],
  "review": {
    "status": "draft",
    "reviewerRole": null,
    "approvedAt": null,
    "version": "0.1.0-draft",
    "nextReviewAt": null,
    "outstanding": [
      "Qualified adult nursing/subject-matter clinical review and jurisdiction-specific adaptation.",
      "Confirm local scope, equipment, documentation, stop/escalation criteria and facility policy.",
      "Identify and fully review an exact practical demonstration; verify captions, accessibility and reuse/embedding rights before approval.",
      "Confirm the learner-facing page uses the five agreed sections and does not expose this draft before approval."
    ]
  }
}
);
