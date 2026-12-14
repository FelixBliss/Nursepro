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
