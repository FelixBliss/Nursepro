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
