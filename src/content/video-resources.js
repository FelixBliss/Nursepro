// External learning-resource leads. Technical embed verification only confirms that a player endpoint is available;
// it does not approve clinical equivalence, rights, captions or use as a procedure instruction.
// Explicit embedVerified:false records remain external-only; legacy records without the flag retain provider-derived playback.
export const videoResourceCandidates = [
  {
    id: 'registerednurserern-incentive-spirometry-b047',
    title: 'Incentive Spirometry (Spirometer) Demonstration Instruction | Incentive Spirometer Procedure',
    publisher: 'RegisteredNurseRN',
    url: 'https://www.youtube.com/watch?v=pZxq6oroGhk',
    embedUrl: 'https://www.youtube.com/embed/pZxq6oroGhk',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-047',
    track: 'Basic',
    population: 'Nursing learners and patients; adult ward applicability requires full clinical review',
    status: 'editorial_review_required',
    note: 'Published 2016-10-18. Step-by-step demonstration of incentive spirometer use; description explicitly frames it as relevant to both patients and nurses, including perioperative education. Strong practical technique candidate, but not a complete nursing coaching/monitoring workflow. Review exact device, individualized target setting, patient return demonstration, pain/tolerance, monitoring, documentation, clinical indication and rights. External link only; no reuse rights inferred.'
  },
  {
    id: 'archer-review-incentive-spirometry-b047',
    title: 'Nursing Clinical Skill: Incentive Spirometer',
    publisher: 'Archer Review NCLEX, USMLE, TEAS7, and FNP',
    url: 'https://www.youtube.com/watch?v=VhgSgXAdGzk',
    procedureId: 'B-047',
    track: 'Basic',
    population: 'Nursing learners; adult postoperative/bed-rest context described; exact demonstration context requires full review',
    status: 'editorial_review_required',
    note: 'Published 2025-02-07. Nursing clinical skill video describing the device as a practical respiratory-care skill for postoperative or bed-rest patients and emphasizing nurse coaching and progress tracking. Full footage, device model, return-demonstration workflow, patient-specific targets, reassessment, captions and rights require review. External link only.'
  },

  {
    id: 'openrn-ear-drops-administration-b054',
    title: 'Nursing Skills Demonstrations: Ear Drops Administration',
    publisher: 'WisTech Open / Chippewa Valley Technical College — Open RN Project',
    url: 'https://www.youtube.com/watch?v=3fxgxiJQIa0',
    embedUrl: 'https://www.youtube.com/embed/3fxgxiJQIa0',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-054',
    track: 'Basic',
    population: 'Nursing learners; adult and paediatric technique distinctions are covered in associated Open RN material; confirm the exact demonstration context',
    status: 'editorial_review_required',
    note: 'Published 2021-11-11. Open RN Project instructor demonstration associated with Nursing Skills 2e. Publisher description states it is free to reuse under CC BY 4.0 with attribution: "Skills Demonstration: Ear Drops Administration by Chippewa Valley Technical College is licensed by CC BY 4.0." Strong hands-on otic medication candidate. Full video review required for adult technique, product/ear precautions, patient communication, dropper contamination prevention, aftercare, documentation and captions. Do not extrapolate to ear irrigation or ear-wick insertion. Rights statement supports reuse subject to licence terms and attribution; retain external link until clinical approval.'
  },

  {
    id: 'msf-nebulizer-administration-b046',
    title: 'Nebulizer administration method — Learning video for nursing care providers',
    publisher: 'MSF Academy for Healthcare (Médecins Sans Frontières)',
    url: 'https://www.youtube.com/watch?v=7OPBP_DCY-c',
    embedUrl: 'https://www.youtube.com/embed/7OPBP_DCY-c',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-046',
    track: 'Basic',
    population: 'Nursing care providers; adult applicability, clinical setting and medication/device context require full review',
    status: 'editorial_review_required',
    note: 'Public listing identifies a practical learning video from the MSF Academy for Healthcare. Description states that it demonstrates correct nebulizer equipment assembly and safe administration of a nebulized medication. Playlist listing shows approximately 5:20 and publication around 2025. Full footage, medication, device model, adult applicability, interface, driving gas/compressor, monitoring, post-treatment reassessment, cleaning/reprocessing, captions and rights have not been independently verified. Do not copy dose, dilution, gas, flow or duration into Nursepro. External link only.'
  },

  {
    id: 'nurse-niezl-vip-assessment-b058',
    title: 'Visual Infusion Phlebitis (VIP) Assessment Part 1: NMC OSCE',
    publisher: 'Nurse Niezl (independent nursing education channel)',
    url: 'https://www.youtube.com/watch?v=Ucm0fzlnre4',
    procedureId: 'B-058',
    track: 'Basic',
    population: 'Nursing learners; adult applicability and patient/simulation context require full review',
    status: 'editorial_review_required',
    note: 'Published approximately 2023; practical OSCE demonstration focused on visual infusion phlebitis (VIP) assessment. Useful as a candidate for the bedside observation/scoring component only. The specific VIP score, thresholds, actions, documentation and any IV flushing shown must not be treated as universal or automatically adopted. Confirm adult applicability, full video content, assessment tool equivalence, local policy, patient consent/privacy, captions and rights. Do not use the flushing component to teach B-058; flushing/access is separately authorized. External link only.'
  },

  {
    id: 'rcn-safe-soft-bandaging-b036',
    title: 'Mastering Safe Soft Bandaging',
    publisher: 'Royal College of Nursing (RCN), United Kingdom',
    url: 'https://www.youtube.com/watch?v=-nOHDvlKKUY',
    embedUrl: 'https://www.youtube.com/embed/-nOHDvlKKUY',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-036',
    track: 'Basic',
    population: 'Nursing staff; lower-limb soft bandaging; adult applicability and local scope require confirmation',
    status: 'editorial_review_required',
    note: 'Published 2026-03-17; 4:08. Step-by-step demonstration by Cathryn Smith, RCN Professional Lead for Adult Community Nursing. The RCN describes use for securing dressings when adhesive coverings cannot be used, with a lower-limb context. The transcript also mentions lower-leg oedema and temporary support while awaiting specialist review; these indications must not be interpreted as authority for compression therapy. The video explicitly distinguishes soft bandaging from two-layer/compression bandaging in the associated article. Review exact bandage product, patient assessment, contraindications, limb observations, local policy and adult scope. Firecrawl confirmed the public embed endpoint (HTTP 200) and reviewed the English transcript on 2026-12-19. The resource distinguishes soft bandaging from compression; exclude oedema/compression use from B-036. Rights/captions and local product/policy equivalence still require review.'
  },

  {
    id: 'rcn-simple-wound-assessment-b034',
    title: 'How to Perform a Simple Wound Assessment',
    publisher: 'Royal College of Nursing (RCN), United Kingdom',
    url: 'https://www.youtube.com/watch?v=Tmgk0OkfaVo',
    procedureId: 'B-034',
    track: 'Basic',
    population: 'Nursing staff; simple wounds such as skin tears, acute wounds and minor burns; adult-only applicability requires confirmation',
    status: 'editorial_review_required',
    note: 'Published 2026-03-17; 3:45. RCN Professional Lead for Long-Term Conditions introduces a four-part TIME assessment framework (tissue, infection/inflammation, moisture balance, wound edge). The linked RCN article adds symptom assessment and documentation context. Strong practical assessment candidate, but the associated content also discusses dressing selection; Nursepro B-034 scope is observation/documentation only. Review the complete video and use only the approved assessment/documentation content. Verify adult applicability, local terminology, measurement method, photography consent, captions and reuse rights. UK professional resource, not a universal framework or Ghana policy. External link only.'
  },

  {
    id: 'lecturio-wound-assessment-practical-b034',
    title: 'How To Perform a Wound Assessment — Nursing School Clinical Skills',
    publisher: 'Lecturio Nursing',
    url: 'https://www.youtube.com/watch?v=HAu_NsOnFlc',
    procedureId: 'B-034',
    track: 'Basic',
    population: 'Nursing learners; general wound-assessment demonstration; adult-only applicability requires reviewer confirmation',
    status: 'editorial_review_required',
    note: 'Published 2023-09-09. Public chapter list covers wound characteristics, location, wound type, tissue, measurement, exudate, periwound skin and abnormal findings. Useful broad assessment candidate; review full footage for scope, measurement method, pressure-injury classification, wound probing, treatment/dressing content, captions and currency. Copyright/reuse rights are not established; external link only.'
  },

  {
    id: 'gloucestershire-noradrenaline-setup-titration-a012',
    title: 'How to Set Up, Titrate and Double Pump a Noradrenaline Infusion',
    publisher: 'Gloucestershire Hospitals NHS Foundation Trust',
    url: 'https://www.youtube.com/watch?v=9y4mTgolD2g',
    procedureId: 'A-012',
    track: 'Advanced',
    population: 'Adult critical-care/recovery nursing education; exact patient context and local protocol must be verified',
    status: 'editorial_review_required',
    note: 'Published 2025-04-28; 18:22. Public transcript confirms a charge nurse and recovery nurse demonstrate noradrenaline syringe preparation, a BD syringe pump/drug library, prescribed titration and a two-pump changeover. This is a strong practical fit but is explicitly Gloucestershire Trust-specific: it includes local concentration/diluent, ideal-body-weight calculation, dose units/range, pump model/library, central-line configuration and a specific double-pump workflow. It also describes a separate peripheral pathway. Do not copy any concentration, dose, rate, weight scalar, device setting, line arrangement or changeover sequence into Nursepro. Specialist reviewers must compare every action with current local policy, exact product/device IFUs and the intended jurisdiction. External link only; rights and captions remain unverified.'
  },

  {
    id: 'leveluprn-iv-push-medication-a011',
    title: 'IV Push Medication — Clinical Nursing Skills',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=d23c3onTdk8',
    procedureId: 'A-011',
    track: 'Advanced',
    population: 'Nursing clinical-skills demonstration; adult applicability and exact medication workflow require full-video verification',
    status: 'editorial_review_required',
    note: 'Public description states that the presenter demonstrates IV medication administration, commonly called IV push, using a saline lock. Strong practical candidate for a focused IV-push segment only; it does not establish coverage of all medication preparation, reconstitution, intermittent infusions, compatibility, rates or monitoring. Verify complete footage, current medication-specific references, vascular-access device, captions and rights. External link only; no reuse rights established.'
  },
  {
    id: 'ucl-clinical-skills-iv-antibiotic-preparation-a011',
    title: 'How to Prepare Intravenous Antibiotics for IV Infusion',
    publisher: 'UCL Clinical Skills',
    url: 'https://www.youtube.com/watch?v=u8ZL0XLXA54',
    procedureId: 'A-011',
    track: 'Advanced',
    population: 'Clinical skills demonstration; adult-only applicability and exact drug/product are not established from public metadata',
    status: 'editorial_review_required',
    note: 'UCL Clinical Skills practical video specifically titled as preparation of IV antibiotics for infusion. Useful as a preparation/reconstitution complement to an IV-push demonstration, but not evidence of a universal antibiotic method. Verify exact medicine, vial, diluent, final concentration, aseptic technique, compatibility, infusion device, administration and monitoring against current product information and local pharmacy policy. Public metadata indicates an older resource; complete footage, captions and rights need review. External link only.'
  },

  {
    id: 'leveluprn-blood-transfusion-practical-a009',
    title: 'Blood Transfusion — Clinical Nursing Skills',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=Qs6P8vv0R_c',
    procedureId: 'A-009',
    track: 'Advanced',
    population: 'Nursing clinical-skills education; adult population and exact component workflows require full-video verification',
    status: 'editorial_review_required',
    note: 'Publisher description states that the presenters demonstrate how to administer blood to a patient. This is the strongest broad hands-on candidate located in this research pass, but the complete footage, component types, bedside identification sequence, equipment, observations, reaction response, currency and clinical accuracy have not been independently reviewed. Do not copy rates, observation intervals, compatibility rules or numerical thresholds without jurisdiction/facility approval. External link only; reuse, captions and accessibility rights remain unverified.'
  },
  {
    id: 'shot-pretransfusion-check-video-a009',
    title: 'Pre-administration Blood Component Checking Process',
    publisher: 'Serious Hazards of Transfusion (SHOT), United Kingdom',
    url: 'https://www.youtube.com/watch?v=63zio_3abfo',
    embedUrl: 'https://www.youtube.com/embed/63zio_3abfo',
    procedureId: 'A-009',
    track: 'Advanced',
    population: 'Healthcare professionals; UK haemovigilance resource, intended population and exact check method require full review',
    status: 'editorial_review_required',
    note: 'SHOT describes this as a video highlighting the final bedside pre-administration blood-component check. It is a focused adjunct to a full practical administration demonstration, not a complete transfusion procedure. Verify the current UK checking requirements, patient-identification method, component label fields, access, captions and reuse rights; do not export the UK workflow as a universal rule. Direct player URL; verified from publisher page.'
  },

  {
    id: 'icu-nurse-ett-care-demonstration-a019',
    title: 'ET Tube Care | Endotracheal Tube Nursing Care',
    publisher: 'ICU Nurse',
    url: 'https://www.youtube.com/watch?v=D53v8U9_Moc',
    procedureId: 'A-019',
    track: 'Advanced',
    population: 'Adult intubated patient nursing-care context; full population verification required',
    status: 'editorial_review_required',
    note: 'Publisher describes daily endotracheal-tube nursing care. Published 2020; complete video has not yet been checked for hands-on demonstration, currency, suctioning approach, cuff management, securement, oral care and local policy alignment. Candidate only; link-only, no reuse rights established.'
  },
  {
    id: 'qrs-nurse-assisting-endotracheal-intubation-a018',
    title: 'Nurse Assisting with Endotracheal Intubation',
    publisher: 'QRS Educational Services / North Shore Health Network',
    url: 'https://www.youtube.com/watch?v=6dsFFEP50oQ',
    procedureId: 'A-018',
    track: 'Advanced',
    population: 'Adult manikin simulation; nurse airway-assistant role; Canadian rural hospital context',
    status: 'editorial_review_required',
    note: 'Description identifies a raw manikin simulation with a nurse assisting an authorized intubator using video laryngoscopy. It explicitly states that nurses in this context do not perform patient intubation. Review role boundaries, full sequence, equipment and current local airway policy; do not treat as authority for nurse intubation. Link-only; rights/captions not cleared.'
  },
  
  
  
  
  
  {
    id: 'cdc-hand-hygiene-foundations-b001',
    title: 'Educate: Developing Knowledge and Skill in Hand Hygiene',
    publisher: 'US Centers for Disease Control and Prevention',
    url: 'https://www.youtube.com/watch?v=XVYn2AoSneA',
    procedureId: 'B-001',
    track: 'Basic',
    population: 'Healthcare personnel; US source',
    status: 'editorial_review_required',
    note: 'CDC training resource includes demonstrations of alcohol-based hand sanitizer, soap-and-water handwashing and glove removal. Review complete series, currency, local policy equivalence and reuse/embedding rights.'
  },
  {
    id: 'who-five-moments-hand-hygiene-b001',
    title: 'WHO: 5 Moments Hand Hygiene — Training for Health Workers',
    publisher: 'World Health Organization',
    url: 'https://www.youtube.com/watch?v=XZKXMw29kFU',
    procedureId: 'B-001',
    track: 'Basic',
    population: 'Healthcare workers; international training resource',
    status: 'editorial_review_required',
    note: 'WHO training resource for the healthcare 5 Moments. Confirm the full video content and edition against the current adopted hand-hygiene framework; link-only pending rights and clinical review.'
  },
  {
    id: 'paho-ppe-donning-covid-b002',
    title: 'Video — Donning of Personal Protective Equipment (PPE)',
    publisher: 'Pan American Health Organization / WHO',
    url: 'https://www.youtube.com/watch?v=SBifnIT4dz4',
    embedUrl: 'https://www.youtube.com/embed/SBifnIT4dz4',
    procedureId: 'B-002',
    track: 'Basic',
    population: 'COVID-19 clinical-care context; aerosol and non-aerosol environments',
    status: 'editorial_review_required',
    note: 'Practical donning demonstration produced by PAHO Barbados/Eastern Caribbean. COVID-era context only; PPE ensemble and sequence must be compared with current jurisdiction/facility policy. Not a universal donning sequence.'
  },
  {
    id: 'paho-ppe-doffing-covid-b003',
    title: 'Video — Doffing of Personal Protective Equipment (PPE)',
    publisher: 'Pan American Health Organization / WHO',
    url: 'https://www.youtube.com/watch?v=y8lc4egljzI',
    embedUrl: 'https://www.youtube.com/embed/y8lc4egljzI',
    procedureId: 'B-003',
    track: 'Basic',
    population: 'COVID-19 clinical-care context',
    status: 'editorial_review_required',
    note: 'Practical PPE removal demonstration produced by PAHO Barbados/Eastern Caribbean. Review the full video for the exact ensemble, sequence, hand-hygiene moments and contamination controls; do not generalize to all isolation precautions.'
  },
  
  {
    id: 'geeky-medics-opa-adult-a014',
    title: 'Oropharyngeal Airway Insertion — Guedel OPA',
    publisher: 'Geeky Medics',
    url: 'https://www.youtube.com/watch?v=cF2PZ5NpcLA',
    procedureId: 'A-014',
    track: 'Advanced',
    population: 'Adult OSCE simulation demonstration',
    status: 'editorial_review_required',
    note: 'Practical OSCE demonstration covering device components, indications, sizing and insertion. Educational candidate only; review full video against local airway policy and exact OPA IFU. YouTube viewing does not grant rehosting or embedding rights.'
  },
  {
    id: 'geeky-medics-npa-adult-a015',
    title: 'Nasopharyngeal Airway Insertion — NPA',
    publisher: 'Geeky Medics',
    url: 'https://www.youtube.com/watch?v=_hri0MCSFYM',
    procedureId: 'A-015',
    track: 'Advanced',
    population: 'Adult OSCE simulation demonstration',
    status: 'editorial_review_required',
    note: 'Practical OSCE demonstration of NPA components, indications, anatomy and insertion. Review contraindication screening and technique against current local policy/device IFU. Link-only pending rights and clinical approval.'
  },
  {
    id: 'west-london-nhs-bvm-2026-a016',
    title: 'Airway Management and Bag-Valve-Mask (BVM) Ventilation',
    publisher: 'West London NHS Trust',
    url: 'https://www.youtube.com/watch?v=de65nl3xMKQ',
    procedureId: 'A-016',
    track: 'Advanced',
    population: 'Healthcare staff; adult simulation context',
    status: 'editorial_review_required',
    note: '2026 practical healthcare-staff demonstration covering airway manoeuvres, suction and BVM mask seal/ventilation. Review against adopted 2025 resuscitation guideline and local device set. Reuse/embedding rights not established; link-only.'
  },
  
  
  
  {
    id: 'ntsp-adult-inner-cannula-video-a021',
    title: 'Adult Tracheostomy Inner Cannula Care — Practical Video',
    publisher: 'National Tracheostomy Safety Project',
    url: 'https://www.youtube.com/watch?v=TFFl7pU51yI',
    embedUrl: 'https://www.youtube.com/embed/TFFl7pU51yI',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    sourcePageUrl: 'https://tracheostomy.org.uk/healthcare-staff/basic-care/inner-cannula-care/',
    procedureId: 'A-021',
    track: 'Advanced',
    population: 'Adult tracheostomy care; device-type differences highlighted',
    status: 'editorial_review_required',
    note: 'NTSP adult resource includes a practical inner-cannula care video and explains that tube designs differ. Match the video to the exact tracheostomy model and local cleaning policy; some tube designs require different actions.'
  },
  {
    id: 'ntsp-adult-tracheostomy-suction-video-a022',
    title: 'Adult Tracheostomy Suctioning — NTSP Practical Training',
    publisher: 'National Tracheostomy Safety Project',
    url: 'https://www.youtube.com/watch?v=lGpfuHdrUgk',
    embedUrl: 'https://www.youtube.com/embed/lGpfuHdrUgk',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    sourcePageUrl: 'https://tracheostomy.org.uk/healthcare-staff/basic-care/suctioning',
    procedureId: 'A-022',
    track: 'Advanced',
    population: 'Adult tracheostomy; specialist training resource',
    status: 'editorial_review_required',
    note: 'NTSP adult basic-care learning includes practical suctioning material. Review the full video and current content against AARC guidance, exact tube/catheter IFUs and facility policy. Do not apply to ETT suction without separate review.'
  },
  {
    id: 'ntsp-adult-tracheostomy-tube-change-a023',
    title: 'Changing a Tracheostomy Tube — Adult Basic Care',
    publisher: 'National Tracheostomy Safety Project',
    url: 'https://www.youtube.com/watch?v=uDQmMQ9oF_g',
    embedUrl: 'https://www.youtube.com/embed/uDQmMQ9oF_g',
    procedureId: 'A-023',
    track: 'Advanced',
    population: 'Adult tracheostomy; elective tube-change training',
    status: 'editorial_review_required',
    note: 'NTSP adult tube-change resource is linked to its practical/e-learning materials. First change, immature tract, complex airway and emergency change require separate specialist pathways; verify the exact video, patient risk and local credentialing before any approval.'
  },

  {
    id: 'nurse-jenny-stethoscope-cleaning-b005',
    title: 'How to Clean Your Stethoscope in Detail',
    publisher: 'Nurse Jenny',
    url: 'https://www.youtube.com/watch?v=3Q0TEwfNrw0',
    procedureId: 'B-005',
    track: 'Basic',
    population: 'Stethoscope-specific demonstration; US creator context',
    status: 'editorial_review_required',
    note: 'Practical demonstration of cleaning one Littmann stethoscope model. Not a general equipment-cleaning protocol; verify current Littmann IFU, approved disinfectant and local between-patient policy. No reuse rights established.'
  },
  {
    id: 'gv-health-spill-cleanup-b006',
    title: 'How to Clean Up a Blood or Biohazard Spill — Procedure Training',
    publisher: 'GV Health',
    url: 'https://www.youtube.com/watch?v=wwZ7F0cIUas',
    procedureId: 'B-006',
    track: 'Basic',
    population: 'Healthcare/public health; GV Health spill-kit product demonstration',
    status: 'editorial_review_required',
    note: 'Practical spill-kit demonstration including PPE, containment, cleanup and disposal. Product-specific chemistry and kit; must not be generalized. Match local spill policy, product IFU and waste rules. Reuse/embedding rights not established.'
  },
  {
    id: 'antt-asap-reviewed-practical-video-b007',
    title: 'ANTT — Aseptic Non Touch Technique Practical Demonstration',
    publisher: 'Ošetřovatelské Postupy / CTU',
    url: 'https://www.youtube.com/watch?v=BiLM6nijkrA',
    procedureId: 'B-007',
    track: 'Basic',
    population: 'Clinical aseptic technique demonstration; adult nursing skills context',
    status: 'editorial_review_required',
    note: 'Practical ANTT demonstration described as reviewed in consultation with the Association for Safe Aseptic Practice. Compare full video with ANTT Framework 2024 and the specific bedside procedure. Rights/embedding permission not established.'
  },


  {
    id: 'leveluprn-temperature-measurement-b008',
    title: 'Temperature — Vital Signs Clinical Skills',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=xHEahCvTjFU',
    procedureId: 'B-008',
    track: 'Basic',
    population: 'Nursing education; multiple adult temperature routes',
    status: 'editorial_review_required',
    note: 'Practical demonstration of oral, axillary, temporal, tympanic and rectal routes. Review each route against local policy and exact thermometer IFU; routes are not interchangeable and no universal conversion is taught.'
  },
  {
    id: 'registerednurserern-radial-pulse-b009',
    title: 'Radial Pulse Assessment and Palpation',
    publisher: 'RegisteredNurseRN',
    url: 'https://www.youtube.com/watch?v=JmfABHbL-HM',
    procedureId: 'B-009',
    track: 'Basic',
    population: 'Adult nursing/CNA skill demonstration; US educational context',
    status: 'editorial_review_required',
    note: 'Practical demonstration of radial pulse palpation and assessment. Review count duration, strength grading and local chart terminology; do not generalize one counting rule or scale.'
  },
  {
    id: 'torontomu-radial-pulse-b009',
    title: 'Radial Pulse — Nursing Health Assessment',
    publisher: 'Toronto Metropolitan University',
    url: 'https://www.youtube.com/watch?v=cn3aA0G1mgc',
    embedUrl: 'https://www.youtube.com/embed/cn3aA0G1mgc',
    procedureId: 'B-009',
    track: 'Basic',
    population: 'Canadian nursing education OER',
    status: 'editorial_review_required',
    note: 'Practical video within a Canadian OER chapter. Confirm local pulse-strength terminology and assessment policy; verify attribution/license before any reuse.'
  },
  {
    id: 'nurseminder-respiratory-rate-b010',
    title: 'Respiratory Rate Assessment — Nursing Skills',
    publisher: 'NurseMinder',
    url: 'https://www.youtube.com/watch?v=Vk8rBjZKq_8',
    procedureId: 'B-010',
    track: 'Basic',
    population: 'Adult nursing assessment demonstration',
    status: 'editorial_review_required',
    note: 'Practical demonstration of respiratory rate, rhythm and effort. Review count method and ensure no unapproved threshold is treated as universal.'
  },
  
  {
    id: 'bihs-manual-bp-tutorials-b011',
    title: 'Auscultatory Blood Pressure Measurement Tutorials',
    publisher: 'British and Irish Hypertension Society',
    url: 'https://www.youtube.com/watch?v=Y5jhoY0pKzE',
    embedUrl: 'https://www.youtube.com/embed/Y5jhoY0pKzE',
    procedureId: 'B-011',
    track: 'Basic',
    population: 'Healthcare professional education; UK/Ireland context',
    status: 'editorial_review_required',
    note: 'Practical video tutorials for manual auscultatory BP measurement. Match cuff/device and patient preparation to local policy and IFU.'
  },
  
  
  {
    id: 'thatnursingprof-pain-assessment-b013',
    title: 'How to Conduct a Pain Assessment',
    publisher: 'That Nursing Prof',
    url: 'https://www.youtube.com/watch?v=Uo9zwOn-he8',
    procedureId: 'B-013',
    track: 'Basic',
    population: 'Adult role-played pain interview; nursing education',
    status: 'editorial_review_required',
    note: 'Practical patient-interview demonstration using PQRST. Review language access, cultural responsiveness, tool selection and local documentation; no analgesic prescribing is authorized.'
  },
  


  {
    id: 'leveluprn-capillary-glucose-b017',
    title: 'Capillary Blood Glucose Sample — Clinical Skills',
    publisher: 'Level Up RN',
    url: 'https://player.vimeo.com/video/675785182',
    embedUrl: 'https://player.vimeo.com/video/675785182',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'B-017',
    track: 'Basic',
    population: 'Nursing education; glucometer demonstration',
    status: 'editorial_review_required',
    note: 'Practical capillary glucose collection demonstration, updated September 2025. Review against the exact professional-use meter/strip IFU and facility POCT governance; not diabetes diagnostic guidance.'
  },
  {
    id: 'registerednurserern-capillary-glucose-b017',
    title: 'Fingerstick Blood Sugar Sample with Lancet Device',
    publisher: 'RegisteredNurseRN',
    url: 'https://www.youtube.com/watch?v=JPJ4l7QZ9eM',
    procedureId: 'B-017',
    track: 'Basic',
    population: 'Nursing education; older fingerstick demonstration',
    status: 'editorial_review_required',
    note: 'Practical lancet/fingerstick demonstration published 2015. Older and device-unspecified; review carefully against current professional-use meter IFU and POCT policy. Do not use as sole training source.'
  },
  {
    id: 'registerednurserern-capillary-refill-b018',
    title: 'Capillary Refill Time Test — Nursing Clinical Skills',
    publisher: 'RegisteredNurseRN',
    url: 'https://www.youtube.com/watch?v=EwaDSZRH1LE',
    procedureId: 'B-018',
    track: 'Basic',
    population: 'Adult nursing assessment demonstration',
    status: 'editorial_review_required',
    note: 'Practical capillary refill demonstration. The video describes different thresholds for different populations; no single numeric threshold is to be generalized. Match local adult assessment policy.'
  },
  {
    id: 'torontomu-capillary-refill-b018',
    title: 'Testing Capillary Refill — Peripheral Vascular Assessment',
    publisher: 'Toronto Metropolitan University',
    url: 'https://www.youtube.com/watch?v=N_N8Fkg5A1Y',
    embedUrl: 'https://www.youtube.com/embed/N_N8Fkg5A1Y',
    procedureId: 'B-018',
    track: 'Basic',
    population: 'Canadian nursing education OER',
    status: 'editorial_review_required',
    note: 'Practical video within a peripheral vascular assessment chapter; discusses contextual factors such as cold hands. Verify local assessment method and OER attribution/license before reuse.'
  },
  
  


  {
    id: 'nursing-uk-fluid-balance-chart-b020',
    title: 'Fluid Balance Charts — Adult Nursing',
    publisher: 'Nursing UK',
    url: 'https://www.youtube.com/watch?v=lfy-vyFCcJA',
    procedureId: 'B-020',
    procedureIds: ['B-020', 'B-023'],
    track: 'Basic',
    population: 'Adult nursing; UK charting context',
    status: 'editorial_review_required',
    note: 'Practical fluid-balance chart demonstration and worked examples. UK chart/abbreviations and thresholds must not be generalized; match target facility chart and policy.'
  },
  
  {
    id: 'englishmeded-parenteral-intake-b021',
    title: 'How US Nurses Track Intake and Output — IV Intake Segment',
    publisher: 'EnglishMedEd',
    url: 'https://www.youtube.com/watch?v=u25YSdMs4Gs',
    procedureId: 'B-021',
    track: 'Basic',
    population: 'US adult nursing documentation example',
    status: 'editorial_review_required',
    note: 'Bedside dialogue demonstrates recording IV infusion from a chart. US documentation context; verify exact local pump/EHR workflow and keep blood-product traceability separate.'
  },
  {
    id: 'leveluprn-fluid-balance-calculation-b023',
    title: 'Calculating Intake and Output — 24-hour Fluid Balance',
    publisher: 'Level Up RN',
    url: 'https://player.vimeo.com/video/853923167',
    embedUrl: 'https://player.vimeo.com/video/853923167',
    procedureId: 'B-023',
    track: 'Basic',
    population: 'Nursing education; worked calculation examples',
    status: 'editorial_review_required',
    note: 'Practical worked examples for 24-hour fluid balance. Chart categories, conversions and totals must match local policy; not a universal charting procedure.'
  },
  {
    id: 'geekymedics-urine-output-measurement-b022',
    title: 'Urine Output Measurement',
    publisher: 'Geeky Medics',
    url: 'https://www.youtube.com/watch?v=dlKHD-yY_tI',
    procedureId: 'B-022',
    track: 'Basic',
    population: 'Adult clinical skills/OSCE demonstration',
    status: 'editorial_review_required',
    note: 'Practical measurement and documentation demonstration. Review collection method, units and local escalation policy; do not import universal urine-output thresholds.'
  },
  {
    id: 'openrn-emptying-drainage-bag-b025',
    title: 'Emptying a Urinary Catheter Drainage Bag',
    publisher: 'WisTech Open / Chippewa Valley Technical College — Open RN',
    url: 'https://www.youtube.com/watch?v=V2Xq4GWcfow',
    procedureId: 'B-025',
    track: 'Basic',
    population: 'Instructor demonstration; nursing assistant OER',
    status: 'editorial_review_required',
    note: 'Practical demonstration; publisher description states CC BY 4.0. Verify the original license/attribution and match the full video to local receptacle, outlet disinfection, waste and documentation policy.'
  },


  
  {
    id: 'cuh-urine-collection-b026',
    title: 'Urine Specimen Collection — Laboratory-Specific Video',
    publisher: 'Cork University Hospital / HSE Ireland',
    url: 'https://www.youtube.com/watch?v=idv1Dw_wlik',
    procedureId: 'B-026',
    track: 'Basic',
    population: 'Adult MSU; Cork laboratory container system',
    status: 'editorial_review_required',
    note: 'Laboratory-linked Cork University Hospital/HSE demonstration candidate. Treat container, fill-line/minimum-volume and transport directions as Cork laboratory-specific; verify the recording against the current Cork handbook and do not transfer those instructions to another laboratory, container or assay. Review whether it demonstrates nurse-assisted collection or only patient collection before assigning a competency role.'
  },
  
  {
    id: 'nhs-midlands-stool-sample-animation-b027',
    title: 'How to Take a Stool Sample — Patient Explainer',
    publisher: 'NHS England Midlands IPC Collaborative',
    url: 'https://www.youtube.com/watch?v=xTFnvOeTshA',
    embedUrl: 'https://www.youtube.com/embed/xTFnvOeTshA',
    procedureId: 'B-027',
    track: 'Basic',
    population: 'Patient-facing animation for diarrhoea/stool collection',
    status: 'editorial_review_required',
    note: 'Supplementary patient explainer only; animation is not the required hands-on practical demonstration. Follow the requested assay and local laboratory kit.'
  },
  
  
  {
    id: 'dark-skin-assessment-b028',
    title: 'Skin Assessment and Documentation for Patients with Dark Skin Tone',
    publisher: 'Advancing Excellence Collaborative for Long Term Care',
    url: 'https://www.youtube.com/watch?v=vXZmqWXXwJw',
    procedureId: 'B-028',
    track: 'Basic',
    population: 'Adult skin assessment; dark skin tone focus',
    status: 'editorial_review_required',
    note: 'Companion resource sheet by Advancing Excellence links this video as a dark-skin-tone assessment/documentation reference and gives focused inspection, palpation, symptom and documentation prompts. Review the actual video independently for currency, clinical accuracy and completeness; US long-term-care context and any local charting instructions must not be generalized internationally.'
  },
  {
    id: 'sekoia-waterlow-risk-assessment-b029',
    title: 'Waterlow Pressure-Injury Risk Assessment — Video Demonstration',
    publisher: 'Sekoia Support & Universe',
    url: 'https://player.vimeo.com/video/703187047',
    embedUrl: 'https://player.vimeo.com/video/703187047',
    procedureId: 'B-029',
    track: 'Basic',
    population: 'UK Waterlow tool demonstration',
    status: 'editorial_review_required',
    note: 'Embedded Sekoia demonstration is specifically for the Waterlow tool and its own scoring/recording workflow. Suitable only where the facility has adopted the same current Waterlow version for the relevant adult population; not transferable to Braden, Norton or another instrument. The publisher page itself warns that scoring tools are simplistic and professional judgement remains essential.'
  },
  
  {
    id: 'homerton-moving-handling-practical-b030',
    title: 'Moving and Handling Patients — Teaching Aid Video',
    publisher: 'Homerton Healthcare NHS Foundation Trust',
    url: 'https://www.youtube.com/watch?v=TyAAjLhw1u0',
    embedUrl: 'https://www.youtube.com/embed/TyAAjLhw1u0',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-030',
    track: 'Basic',
    population: 'Adult patients requiring minimal to full assistance; NHS staff training',
    status: 'editorial_review_required',
    note: '2025 NHS teaching aid covers standing/sitting assistance, slide-sheet repositioning in bed, turning, sling selection and hoist use. Publisher says it supplements face-to-face training and requests contact for training use; verify full content, access and permission before embedding or reuse. Firecrawl confirmed the public embed endpoint (HTTP 200) and reviewed the English transcript on 2026-12-19. It supplements, not replaces, face-to-face training. Equipment, staffing, competency and permission for training use remain local; technical embedding does not grant reuse rights.'
  },
  {
    id: 'enfermagem-total-repositioning-b030',
    title: 'How to Safely and Easily Change an Adult Patient’s Position — Practical Lesson',
    publisher: 'Enfermagem Total',
    url: 'https://www.youtube.com/watch?v=RXsgPw3ZwAc',
    procedureId: 'B-030',
    track: 'Basic',
    population: 'Adult repositioning; practical nursing lesson',
    status: 'editorial_review_required',
    note: 'Adult practical demonstration candidate. Review each maneuver, patient ability, staff number, equipment, lines/devices and local safe-handling policy; do not treat a generic demonstration as authorization for a one-person turn or lift.'
  },
  {
    id: 'rnao-western-nsw-repositioning-b030',
    title: 'Pressure Injury Prevention — Repositioning',
    publisher: 'Western NSW Local Health District / RNAO resource',
    url: 'https://www.youtube.com/watch?v=mF1cVJJIS4Q',
    procedureId: 'B-030',
    track: 'Basic',
    population: 'Adult repositioning; Australian state health resource',
    status: 'editorial_review_required',
    note: 'Practical repositioning resource referenced in RNAO 2024 pressure injury guidance. Review the actual maneuver and patient context; match it to local handling equipment, staff competency and the individualized plan. RNAO guidance is not a substitute for local safe-handling rules.'
  },
  
  {
    id: 'wounds-africa-repositioning-b030',
    title: 'Pressure Injury Prevention — Adult Repositioning Techniques',
    publisher: 'Wounds Africa',
    url: 'https://player.vimeo.com/video/145610948',
    embedUrl: 'https://player.vimeo.com/video/145610948',
    procedureId: 'B-030',
    track: 'Basic',
    population: 'Adult side-turn demonstration; Africa-focused resource',
    status: 'editorial_review_required',
    note: 'Practical demonstration includes a single-caregiver side turn and automated aid in its own context. Do not generalize one-caregiver handling to patients with different weight, mobility, lines, instability or equipment needs; local risk assessment and safe-handling policy control.'
  },

  
  {
    id: 'registerednurserern-peripheral-iv-cannulation-a001',
    title: 'How to Start an IV — IV Catheter Insertion and Flush Technique',
    publisher: 'RegisteredNurseRN',
    url: 'https://www.youtube.com/watch?v=ue96cuS-lNs',
    procedureId: 'B-115',
    track: 'Basic',
    population: 'Adult nursing skill demonstration; US educational context',
    status: 'editorial_review_required',
    note: 'Practical hand-IV demonstration including preparation, site selection, insertion, extension tubing, dressing and securement. The creator notes that site-preparation technique has changed; compare the complete video with current local policy and exact device IFU. Do not copy flush technique without local authorization. Link-only pending rights review.'
  },
  
  {
    id: 'medone-bd-alaris-8110-syringe-pump-a010',
    title: 'BD Alaris 8110 Syringe Pump Module Basic Demo',
    publisher: 'Med One Group',
    url: 'https://www.youtube.com/watch?v=3SHjVvVj4Pk',
    procedureId: 'A-010',
    track: 'Advanced',
    population: 'BD Alaris 8110 device-specific equipment demonstration',
    status: 'editorial_review_required',
    note: 'Equipment-vendor demonstration covers the BD Alaris 8110 module, loading, basic programming and alarms. It is not a manufacturer IFU and cannot be generalized to other pumps or syringe drivers. Keep as a research lead only until the installed model, current manufacturer IFU, drug-library configuration and local biomedical/medication-safety training are matched. No medication settings or rates may be copied.'
  },
  {
    id: 'teleflex-arrow-ezio-clinical-vignettes-a013',
    title: 'Arrow EZ-IO Clinical Education — Adult Provider Vignette Series',
    publisher: 'Teleflex',
    url: 'https://www.youtube.com/watch?v=lgr1qDhd47A',
    embedUrl: 'https://www.youtube.com/embed/lgr1qDhd47A',
    procedureId: 'A-013',
    track: 'Advanced',
    population: 'Adult provider scenarios; Arrow EZ-IO device-specific',
    status: 'editorial_review_required',
    note: 'Manufacturer education page links practical adult-provider vignettes including preparation, proximal-humerus site identification/insertion and dressing application. Confirm the current video files and exact Arrow EZ-IO model/IFU, credentialing and local emergency pathway. Device-specific only; video must be paired with manikin practice and direct-observation competency. Verify permissions before reuse or embedding.'
  },


  // Advanced airway and ventilation batch: research leads only, not approved demonstrations.
  {
    id: 'nursing-laboratory-center-closed-ett-suction-a020',
    title: 'How to Use Closed Suction — Endotracheal Tube Demonstration',
    publisher: 'Nursing Laboratory Center Official',
    url: 'https://www.youtube.com/watch?v=FMxxjFEHVro',
    procedureId: 'A-020',
    track: 'Advanced',
    population: 'Adult ETT simulation demonstration; creator/institutional context requires verification',
    status: 'editorial_review_required',
    note: '2025 practical demonstration describes closed suction on an endotracheal tube. Review full content, presenter credentials, exact closed-suction catheter system and current AARC/facility policy. A 2025 content-analysis study found variable quality among online airway-suction training videos, so this is a low-confidence research lead only. No reuse rights established.'
  },
  {
    id: 'leveluprn-tracheostomy-care-a021',
    title: 'Tracheostomy Care and Suctioning — Clinical Nursing Skills',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=KW0eSGFfc4c',
    embedUrl: 'https://www.youtube.com/embed/KW0eSGFfc4c',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    sourcePageUrl: 'https://leveluprn.com/blogs/clinical-nursing-skills/18-tracheostomy-care-suctioning',
    procedureId: 'A-021',
    track: 'Advanced',
    population: 'Adult nursing education; US educational context',
    status: 'editorial_review_required',
    note: 'Practical video includes stoma/site care, inner-cannula care and associated suction demonstration. The resource page was updated September 2025. Review the complete video against the exact tracheostomy model, disposable/reusable inner-cannula design, local specialist plan and current policy. Do not transfer its suction segment to A-020 ETT suction. No reuse rights established.'
  },
  {
    id: 'leveluprn-tracheostomy-suction-a022',
    title: 'Tracheostomy Care and Suctioning — Tracheostomy Suction Segment',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=KW0eSGFfc4c',
    embedUrl: 'https://www.youtube.com/embed/KW0eSGFfc4c',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    sourcePageUrl: 'https://leveluprn.com/blogs/clinical-nursing-skills/18-tracheostomy-care-suctioning',
    procedureId: 'A-022',
    track: 'Advanced',
    population: 'Adult nursing education; US educational context',
    status: 'editorial_review_required',
    note: 'Same complete practical resource as the A-021 entry, specifically flagged for its tracheostomy suction segment. Review indication, device compatibility, monitoring and exact local suction protocol. It is not an ETT suction demonstration and must not be treated as a separate video asset or proof of competency. No reuse rights established.'
  },
  {
    id: 'ntsp-tracheostomy-tube-change-a023',
    title: 'Changing a Tracheostomy Tube (and Cleaning Stoma)',
    publisher: 'National Tracheostomy Safety Project',
    url: 'https://www.youtube.com/watch?v=uDQmMQ9oF_g',
    procedureId: 'A-023',
    track: 'Advanced',
    population: 'Adult tracheostomy; planned tube-change education',
    status: 'editorial_review_required',
    note: 'NTSP practical video demonstrates a planned tracheostomy tube change and stoma care. The publisher warns that unexpected changes and early changes after tracheostomy formation can be problematic. Not a first-change or emergency-change authorization. Match exact tube design, patient-specific rescue plan and local credentialing; no reuse rights established.'
  },
  {
    id: 'west-yorkshire-niv-cpap-setup-a024',
    title: 'How to Set Up a Non-Invasive Ventilation (NIV) Machine for CPAP',
    publisher: 'West Yorkshire Health and Care Partnership',
    url: 'https://www.youtube.com/watch?v=FzaEpd6MvIw',
    procedureId: 'A-024',
    track: 'Advanced',
    population: 'Nurse-led adult NIV equipment training; Nippy3/Nippy4/V60 examples',
    status: 'editorial_review_required',
    note: 'Nurse-led practical setup demonstration published in 2020 and naming specific NIV machines. It is a CPAP setup lead, not a universal NIV prescription or titration guide. Review against the exact local ventilator/interface IFUs, current respiratory policy, prescribed plan, alarm and escalation pathway. COVID-era context and reuse rights require review.'
  },


  // Advanced emergency and cardiac monitoring: research leads only, not approved demonstrations.
  {
    id: 'practical-anesthesia-zoll-r-series-defibrillation-a027',
    title: 'How to Operate a ZOLL R Series Defibrillator',
    publisher: 'Practical Anesthesia Techniques',
    url: 'https://www.youtube.com/watch?v=dRqu0tY3mZA',
    procedureId: 'A-027',
    track: 'Advanced',
    population: 'Adult device training; ZOLL R Series monitor/defibrillator',
    status: 'editorial_review_required',
    note: 'Practical RN-led, physician-peer-reviewed device demonstration includes a manual defibrillation segment. Device-specific only; verify current ZOLL R Series model/software, IFU, local policy and full segment before any learner use. Not a resuscitation algorithm or competency substitute. Link-only; no reuse rights assumed.'
  },
  
  
  
  
  {
    id: 'critical-rn-skills-cvp-monitoring-a032',
    title: 'Central Venous Pressure (CVP) Reading — Practical Demonstration',
    publisher: 'Critical RN Skills',
    url: 'https://www.youtube.com/watch?v=64crcEJKPN8',
    procedureId: 'A-032',
    track: 'Advanced',
    population: 'Critical-care educational demonstration; device and author credentials require review',
    status: 'editorial_review_required',
    note: '2025 practical video describes connecting a CVP line to a transducer/monitor, leveling, zeroing and waveform interpretation. Low-confidence independent-creator lead: verify presenter credentials, exact system, measurement conditions and current specialist policy. Explicitly reject single-value CVP as a stand-alone measure of volume status or fluid responsiveness. Link-only; no reuse rights assumed.'
  },


  // Advanced urinary, enteral-access and wound-device skills: source leads only.
  {
    id: 'geekymedics-female-catheterisation-a033',
    title: 'Female Catheterisation — Practical OSCE Demonstration',
    publisher: 'Geeky Medics',
    url: 'https://www.youtube.com/watch?v=fGCwMWod3BM',
    procedureId: 'B-122',
    track: 'Basic',
    population: 'Adult female urethral catheterisation simulation',
    status: 'editorial_review_required',
    note: 'Verified 2025 practical OSCE demonstration with equipment, preparation, insertion and completion chapters. Review sterile/aseptic technique, consent, anatomy, local scope and catheter kit IFUs; OSCE simulation is not supervised clinical competency or authority to perform.'
  },
  {
    id: 'registerednurserern-male-foley-a033',
    title: 'Male Foley Catheter Insertion Nursing Skill',
    publisher: 'RegisteredNurseRN',
    url: 'https://www.youtube.com/watch?v=5WSdQ0M_xQc',
    procedureId: 'B-122',
    track: 'Basic',
    population: 'Adult male urethral catheterisation; BARD kit demonstration',
    status: 'editorial_review_required',
    note: 'Practical demonstration published March 2024 using a BARD kit. Review exact kit/device instructions, anatomy, contraindication screening, asepsis and local scope. The publisher states facility protocols and equipment may vary; no reuse rights assumed.'
  },
  {
    id: 'leveluprn-female-catheter-insertion-removal-a033-a034',
    title: 'Indwelling Urinary Catheter Insertion and Removal (Female) — Insertion Segment',
    publisher: 'Level Up RN',
    url: 'https://player.vimeo.com/video/679374950',
    embedUrl: 'https://player.vimeo.com/video/679374950',
    procedureId: 'B-122',
    track: 'Basic',
    population: 'Adult female catheter insertion demonstration; removal segment is mapped separately under B-123',
    status: 'editorial_review_required',
    note: 'Clinical-skills video updated September 2025 includes insertion and a distinct removal segment. This mapping is for the insertion portion under B-122 only. The removal segment is mapped separately under B-123; do not treat the insertion portion as evidence for removal. Verify both segments, local policy, exact catheter IFU and permissions.'
  },
  
  {
    id: 'leveluprn-male-catheter-removal-a034',
    title: 'Male Indwelling Catheter Insertion — Includes Removal Segment',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=OsVL10klh8w',
    procedureId: 'B-123',
    track: 'Basic',
    population: 'Adult male catheter demonstration; removal segment requires separate review',
    status: 'editorial_review_required',
    note: 'A university resource list identifies this Level Up RN male catheter video as including catheter removal. The same video may be indexed under insertion; use only the independently reviewed removal segment for A-034. Confirm current source, exact device, local authorization and post-removal pathway.'
  },
  
  {
    id: 'nursing-school-explained-ng-insertion-a036',
    title: 'Nasogastric NG Tube Insertion — Practical Demonstration',
    publisher: 'Nursing School Explained',
    url: 'https://www.youtube.com/watch?v=o6OrguCbebE',
    procedureId: 'A-036',
    track: 'Advanced',
    population: 'Adult nursing education; manikin/patient applicability requires full review',
    status: 'editorial_review_required',
    note: '2021 educational video describes equipment and demonstrates NG insertion. Lower-confidence independent educational source; verify adult patient/model, presenter credentials, contraindications, device IFU and current local procedure. Do not use its verification advice as A-037 approval.'
  },
  
  
  {
    id: 'leveluprn-enteral-tube-feeding-a038',
    title: 'Enteral Tube Feeding — Pump and Open/Gravity System Demonstration',
    publisher: 'Level Up RN',
    url: 'https://player.vimeo.com/video/680204201',
    embedUrl: 'https://player.vimeo.com/video/680204201',
    procedureId: 'B-124',
    track: 'Basic',
    population: 'Adult nursing education; pump and gravity feeding demonstration',
    status: 'editorial_review_required',
    note: 'Practical pump and gravity feeding demonstration, updated September 2025. Separate nutrition feeding from medication administration; verify tube position/access, prescribed plan, formula and pump IFUs, local residual/flush/position policy and rights. No generic rates or volumes approved.'
  },
  {
    id: 'zorgwijs-peg-button-care-a039',
    title: 'PEG Tube Care and Balloon Check — PEG and Button Demonstration',
    publisher: 'Zorg-Wijs',
    url: 'https://www.youtube.com/watch?v=-Mj4pbWDBBI',
    embedUrl: 'https://www.youtube.com/embed/-Mj4pbWDBBI',
    procedureId: 'B-125',
    track: 'Basic',
    population: 'PEG and balloon-retained gastrostomy/button device training; professional education provider',
    status: 'editorial_review_required',
    note: 'National University Hospital Singapore PEG-site care demonstration. Covers insertion-site checks, early versus established tract care, dressing and escalation signs. It includes rotation advice for a specific early post-insertion context; do not generalize rotation or any manipulation beyond the exact device IFU and specialist plan. Verify captions and reconcile the video with local policy.'
  },
  
  


  {
    id: 'leveluprn-ng-tube-pH-placement-check-a037',
    title: 'NG Tube Insertion and Removal: Clinical Nursing Skills',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=ypFP_vW5cNg',
    procedureId: 'A-037',
    track: 'Advanced',
    population: 'Adult nursing education; broad insertion/removal demonstration',
    status: 'editorial_review_required',
    note: 'External research lead only. Video description includes gastric aspirate/pH checking within a broader insertion/removal demonstration. Published 2022; not a standalone current NG position-verification competency. Review full footage against each jurisdiction policy; do not adopt its pH threshold or technique universally. No embedding, rehosting or learner approval; rights clearance required.'
  },
  

  {
    id: 'ctmf-continuous-bladder-irrigation-a035',
    title: 'Continuous Bladder Irrigation (CBI)',
    publisher: 'CTMF Professional Development',
    url: 'https://www.youtube.com/watch?v=g75hcjAaAbk',
    procedureId: 'A-035',
    track: 'Advanced',
    population: 'Adult CBI context requires full verification',
    status: 'editorial_review_required',
    note: 'Published 2025-03-05. The publisher description says this demonstrates continuous bladder irrigation and troubleshooting. This is only a candidate for the CBI subsection of A-035; it does not cover or authorize intermittent irrigation/manual washout. Review exact catheter, solution, system, order-dependence, complications, local policy, captions and rights before any learner use. Link-only; not approved.'
  },

  {
    id: 'bmj-ventilator-care-bundle-video-a025',
    title: 'Care of a Patient on a Ventilator',
    publisher: 'BMJ Learning',
    url: 'https://www.youtube.com/watch?v=bV6MShlhO_s',
    procedureId: 'A-025',
    track: 'Advanced',
    population: 'Adult intensive-care patient; nurse-led ventilator care-bundle demonstration',
    status: 'editorial_review_required',
    note: 'BMJ describes an intensive-care nurse demonstrating a ventilator care bundle. Practical nursing-care lead, not a complete invasive-ventilation competency. Review the entire video for adult scope, current infection-prevention recommendations, oral care, positioning, sedation/delirium elements, device/circuit handling, omissions and local policy. Published 2021; link-only. No rehosting, embedding or learner approval until clinical, accessibility and rights review.'
  },
  {
    id: 'ana-ventilator-alarms-assessment-troubleshooting-a025',
    title: 'Ventilator Alarms',
    publisher: 'American Nurses Association; presented by an AACN critical-care clinical practice specialist',
    url: 'https://www.youtube.com/watch?v=7NUpHC88A1U',
    procedureId: 'A-025',
    track: 'Advanced',
    population: 'Adult critical-care nursing education; ventilated patient alarm scenarios',
    status: 'editorial_review_required',
    note: 'Fourteen-minute practical alarm-assessment resource covering apnea, high-pressure, low-pressure/low-minute-ventilation and suction-related troubleshooting. Review full video against current ventilator models, patient-first assessment, local RN/RT/provider responsibilities and escalation. Published 2021; alarm limits and ventilator settings must not be copied as universal values. Link-only; no reuse rights established.'
  },

  
  {
    id: 'practical-anesthesia-us-guided-iv-out-of-plane-a002',
    title: 'Ultrasound-Guided Intravenous Line Insertion — Out-of-Plane Bevel-Guided Technique',
    publisher: 'Practical Anesthesia Techniques; demonstration by Omar Hyder, MD',
    url: 'https://www.youtube.com/watch?v=45qO3CbobyI',
    procedureId: 'A-002',
    track: 'Advanced',
    population: 'Clinical ultrasound-guided IV demonstration; adult population and exact patient context require full verification',
    status: 'editorial_review_required',
    note: 'Practical demonstration of out-of-plane bevel-guided peripheral IV insertion with continuous needle visualization. Publisher identifies a GE Logiq ultrasound and a specific 18G x 2.5-inch Introcan Safety catheter. Device/technique-specific physician demonstration; do not generalize its catheter, probe, needle angle or approach to other systems or imply nurse authorization. Review full video, adult applicability, sterile setup, tip-tracking, local scope, IFUs, captions and rights. Link-only, not approved.'
  },

  {
    id: 'hssc-needle-stick-injury-prevention-disposal-b004',
    title: 'Needle Stick Injury — Prevention, Immediate Management & Safety Practices',
    publisher: 'Healthcare Sector Skill Council — Advanced Technology Centre (HSSC–ATC)',
    url: 'https://www.youtube.com/watch?v=7I6-G_aakRI',
    procedureId: 'B-004',
    track: 'Basic',
    population: 'Healthcare workers; clinical training demonstration. Adult learner audience; patient/population applicability requires review.',
    status: 'editorial_review_required',
    note: 'Publisher description explicitly identifies a clinical skills demonstration covering safe handling and disposal of needles, needlestick prevention, immediate actions after injury and infection-control precautions. Published 2026-09-02. Full footage, language/captions, actual demonstration quality, device types, container instructions and clinical accuracy have not yet been independently reviewed. India training context; do not transfer local waste colour/fill rules or exposure pathway internationally. External link only; rights, accessibility and reuse/embedding permissions unverified.'
  },

  {
    id: 'openrn-accessing-implantable-port-a004',
    title: 'Nursing Skills Demonstrations: Accessing an Implantable Port',
    publisher: 'WisTech Open / Open RN — Chippewa Valley Technical College',
    url: 'https://www.youtube.com/watch?v=BGOTSPZdFdE',
    procedureId: 'A-004',
    track: 'Advanced',
    population: 'Nursing skills instructor demonstration; intended adult nursing context, confirm complete video scope before use',
    status: 'editorial_review_required',
    note: 'Publisher identifies an instructor demonstration of the Open RN Advanced Skills procedure and states CC BY 4.0 licensing, with attribution to Chippewa Valley Technical College (2023-01-05). Strong practical nursing demonstration candidate. Full footage still requires review for sterile technique, non-coring needle and port-model scope, site antisepsis, blood return/patency assessment, flushing/locking, dressing, de-access, complications and alignment with current local policy/IFUs. CC BY 4.0 is stated for the video; verify attribution, any third-party elements, exact license notice and permitted adaptations before use. External link only pending clinical/accessibility review.'
  },

  {
    id: 'vygon-picc-midline-dressing-flushing-a005',
    title: 'PICC and Midline Dressing and Flushing',
    publisher: 'Vygon UK Ltd',
    url: 'https://vimeo.com/410970240',
    procedureId: 'A-005',
    track: 'Advanced',
    population: 'Healthcare professional training; PICC and midline populations are both named. Adult-only scope must be verified in the complete video.',
    status: 'editorial_review_required',
    note: 'Vygon UK describes this as a clinician-facing demonstration of PICC and midline dressing and flushing. Direct practical fit for the dressing/maintenance subsection, but it combines two device classes and does not establish that every step applies to all PICCs. Confirm exact catheter/connector/securement products, aseptic technique, hub disinfection, dressing products, flushing/locking, adult scope, captions, full video and local policy. Manufacturer material is product-specific; no universal parameters or cross-device authorization implied. External link only; reuse/embedding rights unverified.'
  },

  {
    id: 'simplenursing-arterial-lines-setup-waveform-a006',
    title: 'Arterial Lines (A-Line) for Nursing Students: Step-by-Step Setup, Waveform Interpretation, & Safety',
    publisher: 'SimpleNursing',
    url: 'https://www.youtube.com/watch?v=E0vnD33rDwg',
    procedureId: 'A-006',
    track: 'Advanced',
    population: 'Nursing education for adult critical-care context; confirm all examples and scope in complete video',
    status: 'editorial_review_required',
    note: 'Published 2026-03-11. Publisher description includes practical setup, transducer leveling/zeroing, waveform interpretation, dynamic response/square-wave testing, damping, troubleshooting, distal perfusion checks, dressing care, alarms and explicit no-medication use via arterial line. Strong topical fit, but complete footage and clinical claims have not been independently reviewed. Numerical pressure-bag values, monitoring intervals, alarm limits, troubleshooting actions and removal guidance are local/device-specific and must not be adopted universally. Link-only; rights, captions and accessibility review outstanding.'
  },
  {
    id: 'nurse-skills-arterial-line-setup-ge-carescape-a006',
    title: 'Arterial Line Setup',
    publisher: 'Nurse Skills',
    url: 'https://www.youtube.com/watch?v=HEfLDVpRIlw',
    procedureId: 'A-006',
    track: 'Advanced',
    population: 'Nursing skills demonstration using GE CARESCAPE B850 monitor; adult applicability to be verified',
    status: 'editorial_review_required',
    note: 'Published 2017-04-27. Publisher description identifies practical supplies, pressure-transducer setup, leveling and zeroing on a GE CARESCAPE B850 monitor. Useful as a narrow hands-on equipment setup candidate only; it is old and model-specific and does not cover the complete assessment/monitoring competency. Confirm current monitor/IFU, transducer set compatibility, video accuracy, adult scope, captions and rights. Do not generalize its interface steps to other monitors.'
  },

  {
    id: 'nnuh-clinical-skills-arterial-blood-gas-a007',
    title: 'Clinical Skills — Arterial Blood Gas (ABG)',
    publisher: 'Norfolk and Norwich University Hospitals NHS Foundation Trust — Postgraduate Medical Education',
    url: 'https://player.vimeo.com/video/417746506',
    embedUrl: 'https://player.vimeo.com/video/417746506',
    procedureId: 'A-007',
    track: 'Advanced',
    population: 'Clinical skills training; intended professional learner population and adult-only scope require confirmation',
    status: 'editorial_review_required',
    note: 'NHS Trust training page lists a 5:40 practical ABG skills video. Direct video is hosted on Vimeo (player ID 417743104). The public page does not describe the exact sampling route or full contents; review the entire video before deciding whether it covers direct arterial puncture, sampling from an existing arterial line, or both. Verify current local policy, adult scope, captions and rights. Direct player URL; verified from publisher page.'
  },
  
  

  
  

  {
    id: 'lecturio-clean-catch-urine-b026',
    title: 'How to Collect a Clean Catch Urine Sample',
    publisher: 'Lecturio Nursing',
    url: 'https://www.youtube.com/watch?v=oFChXnQqZek',
    embedUrl: 'https://www.youtube.com/embed/oFChXnQqZek',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-026',
    track: 'Basic',
    population: 'Adult patient self-collection education; male and female clean-catch guidance',
    status: 'editorial_review_required',
    note: 'Public 3:51 nursing education video by Lecturio Nursing, published 2022-09-06. Demonstrates patient instructions and clean-catch collection to reduce skin-flora contamination. Use only as a patient-teaching adjunct; it is not a nurse-performed or dependent-patient collection competency. Confirm local laboratory container, cleansing instructions, specimen labeling and transport requirements. Technical embed endpoint checked 2026-12-19; no rehosting rights inferred.'
  },
  {
    id: 'thatnursingprof-oral-medication-b051',
    title: 'Medication Administration PO (Oral) — Skills Demonstration',
    publisher: 'That nursing prof',
    url: 'https://www.youtube.com/watch?v=8WEjKytxNxg',
    embedUrl: 'https://www.youtube.com/embed/8WEjKytxNxg',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-051',
    track: 'Basic',
    population: 'Adult oral medication administration simulation',
    status: 'editorial_review_required',
    note: 'Public 4:13 practical demonstration, published 2020-12-18. Shows medication-record checks, patient identification, allergy questioning, explanation and oral administration. The demonstrated 3-check/5-rights terminology and workflow are not universal; compare every step with current Ghana/facility medication policy and the exact medicine formulation. Technical embed endpoint checked 2026-12-19; no rehosting rights inferred.'
  },
  {
    id: 'registerednurserern-venipuncture-b057',
    title: 'How to Draw Blood for Labs — Nursing Venipuncture Demonstration',
    publisher: 'RegisteredNurseRN',
    url: 'https://www.youtube.com/watch?v=ajGLoKddJSY',
    embedUrl: 'https://www.youtube.com/embed/ajGLoKddJSY',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-057',
    track: 'Basic',
    population: 'Adult nursing venipuncture and routine laboratory blood collection',
    status: 'editorial_review_required',
    note: 'Public 16:58 hands-on nursing demonstration, published 2026-04-07. Covers order verification, patient identification, assessment of allergies and site suitability, equipment, venipuncture, tube collection, sharps safety and dressing. Tube order, tube types, collection device and specimen handling must follow the receiving laboratory and local policy. Technical embed endpoint checked 2026-12-19; no rehosting rights inferred.'
  },

  {
    id: 'nveta-measuring-urine-output-b025',
    title: 'Measuring Urinary Output from a Foley Drainage Bag',
    publisher: 'NVETA CNA NETWORK',
    url: 'https://www.youtube.com/watch?v=KIEaFMNsVC4',
    embedUrl: 'https://www.youtube.com/embed/KIEaFMNsVC4',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-025',
    track: 'Basic',
    population: 'Nursing assistant and nursing learners; adult urinary drainage bag output measurement',
    status: 'editorial_review_required',
    note: 'Public 2:55 hands-on demonstration uploaded 2012-10-26. Transcript demonstrates PPE, graduated-container measurement, avoiding contact between outlet and container, reading volume at eye level and recording output. Older demonstration; review all handling, container placement, outlet disinfection and waste steps against current local catheter-care policy and exact drainage-bag instructions. Do not copy outdated or unsafe positioning from the video. Firecrawl confirmed the public embed endpoint returned HTTP 200 on 2026-12-19. Technical embedding does not grant reuse rights or establish clinical approval.'
  },
  {
    id: 'harrogate-nhs-nasal-cannula-oxygen-b044',
    title: 'Oxygen Therapy: Setting Up a Patient on a Nasal Cannula',
    publisher: 'Harrogate and District NHS Foundation Trust',
    url: 'https://www.youtube.com/watch?v=jl0M17N3Vuo',
    embedUrl: 'https://www.youtube.com/embed/jl0M17N3Vuo',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-044',
    track: 'Basic',
    population: 'Adult oxygen therapy; NHS respiratory clinical demonstration',
    status: 'editorial_review_required',
    note: 'Public 3:01 demonstration uploaded 2023-01-24 by an NHS respiratory advanced clinical practitioner. Shows a patient being changed from Venturi oxygen to nasal cannula, including the clinical context for maintaining oxygen during eating and drinking. Use only the relevant setup/transition segment; follow the current prescription, target saturation range, device instructions and local oxygen policy. Firecrawl confirmed the public embed endpoint returned HTTP 200 on 2026-12-19. Technical embedding does not grant reuse rights or establish clinical approval.'
  },
  {
    id: 'stlcc-small-volume-nebulizer-b067',
    title: 'Small Volume Nebulizer Administration Demonstration',
    publisher: 'STLCC Respiratory Program',
    url: 'https://www.youtube.com/watch?v=ntuRxx9wY0c',
    embedUrl: 'https://www.youtube.com/embed/ntuRxx9wY0c',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-067',
    track: 'Basic',
    population: 'Adult simulated-patient small-volume nebulizer administration',
    status: 'editorial_review_required',
    note: 'Public 10:14 hands-on respiratory-care demonstration uploaded 2020-10-20. Transcript includes patient identification, explanation, positioning, baseline checks, preparation of an albuterol treatment, mask application and administration. Medication, dose, driving gas and flow are specific to the demonstration and must not be copied; use the exact prescription and nebulizer IFU. Firecrawl confirmed the public embed endpoint returned HTTP 200 on 2026-12-19. Technical embedding does not grant reuse rights or establish clinical approval.'
  },

  {
    id: 'ntsp-tracheostomy-dressing-ties-a021',
    title: 'Tracheostomy dressing and ties change',
    publisher: 'National Tracheostomy Safety Project',
    sourcePageUrl: 'https://tracheostomy.org.uk/resources/videos',
    url: 'https://www.youtube.com/watch?v=rXW2MPSxFrU',
    embedUrl: 'https://www.youtube.com/embed/rXW2MPSxFrU',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'A-021',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'NTSP tracheostomy dressing and securing-ties demonstration. Check the exact tube/tie system, patient-specific plan and local competency requirements before clinical use.'
  },
  {
    id: 'leveluprn-intermittent-catheter-female-b120',
    title: 'Straight Catheter Insertion on Female — Clinical Nursing Skills',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=UcNH7ub6iOQ',
    procedureId: 'B-120',
    track: 'Basic',
    population: 'Adult nursing skills demonstration; female anatomy',
    status: 'editorial_review_required',
    note: 'Direct practical demonstration of intermittent/straight urinary catheter insertion and removal in a patient with female anatomy. Review full technique against current local catheter policy, selected catheter system, infection-prevention requirements and patient-specific risks. External link only; rights and captions not cleared.'
  },
  {
    id: 'leveluprn-intermittent-catheter-male-b120',
    title: 'Straight Catheter Insertion on Male — Clinical Nursing Skills',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=NBEsPkoDgZk',
    procedureId: 'B-120',
    track: 'Basic',
    population: 'Adult nursing skills demonstration; male anatomy',
    status: 'editorial_review_required',
    note: 'Direct practical demonstration of intermittent/straight urinary catheter insertion and removal in a patient with male anatomy. Review full technique against current local catheter policy, selected catheter system, infection-prevention requirements and patient-specific risks. External link only; rights and captions not cleared.'
  },
  {
    id: 'leveluprn-ng-tube-removal-a056',
    title: 'NG Tube Insertion and Removal — Clinical Nursing Skills',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=ypFP_vW5cNg',
    procedureId: 'A-056',
    track: 'Advanced',
    population: 'Adult nursing skills demonstration',
    status: 'editorial_review_required',
    note: 'Video includes a dedicated removal segment beginning at approximately 7:03 as well as insertion and pH-placement content. Use only the removal segment for this procedure; the insertion/placement portions are supplementary to A-036/A-037. Review against current local policy and tube IFU. External link only; rights and captions not cleared.'
  },
  {
    id: 'leveluprn-iv-piggyback-a011',
    title: 'IV Piggyback (Secondary) — Clinical Nursing Skills',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=WEsGT370Iv0',
    procedureId: 'A-011',
    track: 'Advanced',
    population: 'Nursing clinical-skills demonstration; specific infusion device and medication compatibility require local verification',
    status: 'editorial_review_required',
    note: 'Practical secondary-line setup demonstration including spiking, priming, connection to an infusion pump and programming sequence. This is not a universal medication-administration protocol. Verify compatibility, exact medication instructions, pump model, independent checks and local policy before learner use. External link only; rights and captions not cleared.'
  },
  {
    id: 'lecturio-chest-tube-assessment-a041',
    title: 'How to Assess and Manage a Chest Tube for Nurses',
    publisher: 'Lecturio Nursing',
    url: 'https://www.youtube.com/watch?v=gegJV4_vtO0',
    procedureId: 'A-041',
    track: 'Advanced',
    population: 'Adult nursing education; wet and dry suction chest drainage systems',
    status: 'editorial_review_required',
    note: 'Focused nursing demonstration of wet/dry suction systems, drainage chamber assessment, insertion-site dressing and air-leak assessment. Review the complete video against the exact drainage device IFU and local chest-drain policy; it does not replace supervised competency or cover every emergency. External link only; rights and captions not cleared.'
  },
  {
    id: 'registerednurserern-priming-iv-tubing-b121',
    title: 'How to Prime IV Tubing and Spike an IV Bag',
    publisher: 'RegisteredNurseRN',
    url: 'https://www.youtube.com/watch?v=4ntqS_R1r70',
    procedureId: 'B-121',
    track: 'Basic',
    population: 'Nursing skills demonstration; IV administration-set preparation',
    status: 'editorial_review_required',
    note: 'Referenced in the Nursing Skills IV Therapy Management chapter as a demonstration of priming IV tubing and spiking an IV bag. Review the complete video against the exact administration-set IFU, local aseptic technique, air-removal requirements and facility policy. External link only; rights and captions not cleared.'
  }


  ,
  {
    id: 'leveluprn-bed-bath-basic-b031',
    title: 'Bed Baths, Bed Making and Oral Care — Fundamentals',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=cSolGdIQyQc',
    procedureId: 'B-031',
    track: 'Basic',
    population: 'Adult nursing fundamentals; bed bath and oral-care segments',
    status: 'editorial_review_required',
    note: 'Practical fundamentals video with a bed-bath segment from 0:26 and oral-care segment from 2:02. Use the relevant segment only; review against patient-specific mobility, skin, infection-prevention and oral-care needs. External link only; rights and captions not cleared.'
  },
  {
    id: 'leveluprn-oral-care-basic-b032',
    title: 'Bed Baths, Bed Making and Oral Care — Fundamentals',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=cSolGdIQyQc',
    procedureId: 'B-032',
    track: 'Basic',
    population: 'Adult nursing fundamentals; oral and denture care segment',
    status: 'editorial_review_required',
    note: 'Practical oral-care segment begins at approximately 2:02, followed by denture care. Review for conscious and dependent patients and supplement with a dedicated unconscious-patient oral-care demonstration where required. External link only; rights and captions not cleared.'
  },
  {
    id: 'registerednurserern-perineal-care-b033',
    title: 'Perineal Care and Foley Catheter Care (Female)',
    publisher: 'RegisteredNurseRN',
    url: 'https://www.youtube.com/watch?v=--gKQCFWs9Q',
    procedureId: 'B-033',
    track: 'Basic',
    population: 'Adult female patient; perineal and indwelling-catheter care',
    status: 'editorial_review_required',
    note: 'Practical demonstration of female perineal hygiene and catheter care. Review the complete sequence against local infection-prevention and catheter-care policy; the creator notes that facility sequences and supplies vary. External link only; rights and captions not cleared.'
  },
  {
    id: 'leveluprn-wound-drain-suture-irrigation-b061',
    title: 'Wound Care and Diabetic Foot Care — Clinical Nursing Skills',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=A6kbT4BCNAk',
    procedureId: 'B-061',
    track: 'Basic',
    population: 'Adult nursing education; wound drainage and Jackson-Pratt drain-care segment',
    status: 'editorial_review_required',
    note: 'The video includes wound-care and drain-care segments; the drain segment begins at approximately 4:40 and demonstrates a Jackson-Pratt drain. It is not a complete guide to every surgical drain or removal. Match the exact drain device IFU and local policy. External link only; rights and captions not cleared.'
  },
  {
    id: 'leveluprn-suture-staple-removal-b062',
    title: 'Wound Care and Diabetic Foot Care — Suture and Staple Removal',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=A6kbT4BCNAk',
    procedureId: 'B-062',
    track: 'Basic',
    population: 'Adult nursing education; suture and staple removal segment',
    status: 'editorial_review_required',
    note: 'The video includes a focused suture/staple removal segment beginning at approximately 3:10. Confirm wound healing, removal authorization, exact device and local protocol; do not generalize timing or removal pattern. External link only; rights and captions not cleared.'
  },
  {
    id: 'leveluprn-wound-culture-b095',
    title: 'Wound Care and Diabetic Foot Care — Wound Culture Segment',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=A6kbT4BCNAk',
    procedureId: 'B-095',
    track: 'Basic',
    population: 'Adult nursing education; wound culture segment',
    status: 'editorial_review_required',
    note: 'The video includes a wound-culture segment beginning at approximately 0:21. Review specimen type, wound preparation, collection technique and laboratory requirements against current local microbiology guidance. External link only; rights and captions not cleared.'
  },
  {
    id: 'leveluprn-wound-irrigation-b111',
    title: 'Wound Care and Diabetic Foot Care — Wound Irrigation Segment',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=A6kbT4BCNAk',
    procedureId: 'B-111',
    track: 'Basic',
    population: 'Adult nursing education; wound irrigation segment',
    status: 'editorial_review_required',
    note: 'The video includes a wound-irrigation segment beginning at approximately 0:56. Review solution choice, pressure, volume, wound type, protective equipment and local policy; this short segment is not a universal irrigation protocol. External link only; rights and captions not cleared.'
  },
  {
    id: 'openrn-peripheral-iv-removal-b059',
    title: 'Removing an IV — Nursing Clinical Skills',
    publisher: 'Chippewa Valley Technical College / Open RN',
    url: 'https://www.youtube.com/watch?v=-FOvDjZkIv4',
    procedureId: 'B-059',
    track: 'Basic',
    population: 'Nursing clinical-skills demonstration; peripheral IV removal',
    status: 'editorial_review_required',
    note: 'Cited by the Open RN Nursing Skills IV-therapy chapter as an instructor demonstration of peripheral IV removal and identified there as CC BY 4.0. Review the complete demonstration and current local policy, including post-removal bleeding control, catheter integrity and documentation. Verify attribution and licence conditions before any reuse beyond linking.'
  }


  ,
  {
    id: 'zorgwijs-suprapubic-catheter-care-b126',
    title: 'Suprapubic Catheter Care — Urological Nursing',
    publisher: 'Zorg-Wijs',
    url: null,
    procedureId: 'B-126',
    track: 'Basic',
    population: 'Professional nursing education; suprapubic catheter site and device care',
    status: 'editorial_review_required',
    note: 'No verified video is currently assigned. The previously linked demonstration included catheter rotation and balloon checks that are not appropriate as universal routine suprapubic site/device care. Keep the procedure without a video until a suitable routine-care demonstration is verified.'
  },
  {
    id: 'uab-condom-catheter-application-b127',
    title: 'Male Condom Catheter Application Demonstration',
    publisher: 'University of Alabama at Birmingham Spinal Cord Injury Model System',
    url: 'https://www.uab.edu/medicine/sci/?catid=17&id=55&view=article',
    embedUrl: 'https://www.youtube.com/embed/VzlNeIvSW08',
    procedureId: 'B-127',
    track: 'Basic',
    population: 'Adult male external urinary catheter application; spinal cord injury model-system education',
    status: 'editorial_review_required',
    note: 'Official UAB Spinal Cord Injury Model System page embeds this practical application demonstration. Review fit, skin assessment, securement and drainage against the selected product IFU and local policy. External player link; reuse rights not inferred.'
  },
  {
    id: 'cna-antiembolism-stocking-application-b128',
    title: 'How to Apply Anti-Embolism Stockings',
    publisher: 'CNA Classes',
    url: 'https://www.youtube.com/watch?v=pIplpW2UC4Y',
    embedUrl: 'https://www.youtube.com/embed/pIplpW2UC4Y',
    procedureId: 'B-128',
    track: 'Basic',
    population: 'Nursing assistant skill demonstration; anti-embolism stocking application',
    status: 'editorial_review_required',
    note: 'Recent NMC OSCE-focused nursing demonstration covering measurement, application and safety considerations. Use only as a practical visual aid; confirm prescription, contraindication screening, limb assessment, exact stocking IFU and local VTE policy independently.'
  },
  {
    id: 'chippewa-valley-rom-hip-knee-b129',
    title: 'Range of Motion Exercises for the Hip and Knee',
    publisher: 'Chippewa Valley Technical College / Open RN',
    url: 'https://www.youtube.com/watch?v=ynmFa68Rv7w',
    procedureId: 'B-129',
    track: 'Basic',
    population: 'Nursing skills demonstration; hip and knee range-of-motion exercises',
    status: 'editorial_review_required',
    note: 'Referenced in the Open RN Nursing Skills chapter on mobility as a demonstration of hip and knee range-of-motion exercises. Review the prescribed movement limits and patient-specific restrictions before use. External link only; source reference identifies CC BY 4.0, verify attribution conditions before reuse.'
  },
  {
    id: 'tx-cna-rom-shoulder-b129',
    title: 'Passive Range of Motion Exercises to One Shoulder',
    publisher: 'TX CNA Skills',
    url: 'https://www.youtube.com/watch?v=YiM0_Va9AMM',
    procedureId: 'B-129',
    track: 'Basic',
    population: 'Nursing assistant skills demonstration; shoulder passive range-of-motion exercises',
    status: 'editorial_review_required',
    note: 'Step-by-step shoulder passive range-of-motion demonstration. Use only when consistent with the individualized rehabilitation plan and restrictions; stop for pain or resistance. External link only; rights and captions not cleared.'
  }


  ,
  {
    id: 'tru-oropharyngeal-suctioning-a057',
    title: 'Performing Oropharyngeal Suctioning',
    publisher: 'Thompson Rivers University — Open Learning',
    url: 'https://www.youtube.com/watch?v=SwoLb3z25fc',
    procedureId: 'A-057',
    track: 'Advanced',
    population: 'Adult nursing skills demonstration; oropharyngeal suctioning',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Referenced by the Registered Nurses’ Association of Ontario and the Thompson Rivers University Clinical Procedures for Safer Patient Care resources. Review the full demonstration against current local airway policy, suction equipment IFU, patient risk and competency requirements. External link only; verify attribution and licence before reuse.'
  },
  {
    id: 'weberstate-cvad-blood-draw-a058',
    title: 'How To Central Line Blood Draw',
    publisher: 'Weber State University',
    url: 'https://www.youtube.com/watch?v=Qf-4OuXltfU',
    procedureId: 'A-058',
    track: 'Advanced',
    population: 'Nursing education; blood sampling from a central venous access device',
    status: 'editorial_review_required',
    note: 'University nursing-program demonstration of blood sampling from a central line. Review the full method against the exact CVAD, connector, laboratory requirements and local sampling protocol; discard and flush volumes must not be generalized. External link only; rights and captions not cleared.'
  },
  {
    id: 'midyorkspicc-removal-a059',
    title: 'Removal of a PICC Line',
    publisher: 'Mid Yorkshire Hospitals NHS Trust — Medical Education & Simulation Hub',
    url: 'https://www.youtube.com/watch?v=gakXznKrQVE',
    procedureId: 'A-059',
    track: 'Advanced',
    population: 'PICC removal skills demonstration by an NHS hospital education team',
    status: 'editorial_review_required',
    note: 'Part of a four-video PICC-care series jointly created by Interventional Radiology, Fluoroscopy, Cardiology and the Medical Education & Simulation Hub. Confirm the current PICC and securement-device IFU, operator competency, bleeding risk and local air-embolism prevention pathway before learner use. External link only; rights and captions not cleared.'
  },
  {
    id: 'tru-wound-irrigation-packing-a060',
    title: 'Wound Irrigation and Wound Packing',
    publisher: 'Thompson Rivers University — Open Learning',
    url: 'https://barabus.tru.ca/nursing/wound_irrigation_packing.html',
    procedureId: 'A-060',
    track: 'Advanced',
    population: 'Adult wound-care education; irrigation and cavity packing',
    status: 'editorial_review_required',
    rightsStatus: 'external_video_player_page_cc_by_4_0_book',
    note: 'Dedicated video page linked from the openly licensed Clinical Procedures for Safer Patient Care textbook (CC BY 4.0 except where otherwise noted). The page is not a direct YouTube URL; open in the in-app browser if the embedded player is not supported. Review the exact wound plan, packing product, irrigation method and local policy. Do not treat the page licence as a blanket licence for the embedded video.'
  }


  ,
  {
    id: 'leveluprn-canes-walkers-crutches-b039',
    title: 'Canes, Walkers, and Crutches — Fundamentals of Nursing',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=WZ4eujiQ5To',
    procedureId: 'B-039',
    track: 'Basic',
    population: 'Adult nursing education; mobility aid selection and teaching',
    status: 'editorial_review_required',
    note: 'Practical overview of canes, walkers and crutches with demonstration segments. Use only after the patient has an individualized mobility assessment and device plan; confirm fit, weight-bearing status and physiotherapy instructions. External link only; rights and captions not cleared.'
  },
  {
    id: 'leveluprn-walker-use-b040',
    title: 'Canes, Walkers, and Crutches — Walker Demonstration',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=WZ4eujiQ5To',
    procedureId: 'B-040',
    track: 'Basic',
    population: 'Adult nursing education; walker use segment',
    status: 'editorial_review_required',
    note: 'Walker segment begins at approximately 1:40. Confirm prescribed device, fit, patient strength/balance and weight-bearing restrictions before use. External link only; rights and captions not cleared.'
  },
  {
    id: 'leveluprn-crutch-use-b041',
    title: 'Canes, Walkers, and Crutches — Crutch Demonstration',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=WZ4eujiQ5To',
    procedureId: 'B-041',
    track: 'Basic',
    population: 'Adult nursing education; crutch use and gait segments',
    status: 'editorial_review_required',
    note: 'Crutch-use segment begins at approximately 2:34 and gait/stairs segments follow. Confirm prescribed weight-bearing status, device fit and patient competency; do not use as a substitute for physiotherapy assessment. External link only; rights and captions not cleared.'
  },
  {
    id: 'leveluprn-pressure-injury-prevention-b064',
    title: 'Pressure Injuries — Risk Factors, Prevention, and Staging',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=UHfZL5W9FEc',
    procedureId: 'B-064',
    track: 'Basic',
    population: 'Adult nursing education; pressure injury prevention and skin care',
    status: 'editorial_review_required',
    note: 'Video includes pressure-injury prevention, pressure redistribution, heel elevation and staging. Use as a supplementary prevention resource; apply individual risk assessment, repositioning plan and local wound-care policy. External link only; rights and captions not cleared.'
  },
  {
    id: 'leveluprn-subcutaneous-injection-b055',
    title: 'Intradermal, Subcutaneous, and Intramuscular Injections — Clinical Nursing Skills',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=mHeETNVXeoY',
    procedureId: 'B-055',
    track: 'Basic',
    population: 'Nursing education; subcutaneous injection segment',
    status: 'editorial_review_required',
    note: 'Video covers intradermal, subcutaneous and intramuscular injection techniques. Use only the subcutaneous segment for this procedure and follow the medication-specific prescription, device instructions, site selection and local medication policy. External link only; rights and captions not cleared.'
  },
  {
    id: 'leveluprn-bedmaking-unoccupied-b083',
    title: 'Bed Baths, Bed Making, Oral and Denture Care — Fundamentals',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=cSolGdIQyQc',
    procedureId: 'B-083',
    track: 'Basic',
    population: 'Adult nursing fundamentals; bed-making segment',
    status: 'editorial_review_required',
    note: 'Bed-making segment begins at approximately 1:32. Review against local bed-making and infection-prevention procedures; the short segment may not show every variation. External link only; rights and captions not cleared.'
  },
  {
    id: 'leveluprn-bedmaking-occupied-b084',
    title: 'Bed Baths, Bed Making, Oral and Denture Care — Fundamentals',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=cSolGdIQyQc',
    procedureId: 'B-084',
    track: 'Basic',
    population: 'Adult nursing fundamentals; bed-making segment',
    status: 'editorial_review_required',
    note: 'Bed-making segment begins at approximately 1:32. Use as an overview only and confirm the specific occupied-bed sequence, patient safety and local policy. External link only; rights and captions not cleared.'
  }

,
{
    id: 'leveluprn-peripheral-iv-cannulation-a001',
    title: 'Peripheral IV Insertion (Venipuncture) — Clinical Nursing Skills',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=ZLImaClqezE',
    embedUrl: 'https://www.youtube.com/embed/ZLImaClqezE',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-115',
    track: 'Basic',
    population: 'Adult nursing education; US educational context',
    status: 'editorial_review_required',
    note: 'Practical demonstration with preparation, site assessment, insertion, dressing and securement. Review the full video against current local ANTT policy and exact catheter/extension-set IFUs. YouTube availability does not grant rehosting or embedding rights; link-only pending rights review.'
  },
{
    id: 'clarius-ultrasound-guided-iv-placement-a002',
    title: 'Ultrasound-Guided IV Placement',
    publisher: 'Clarius Classroom; demonstration by Dr. Tatiana Havryliuk',
    url: 'https://clarius.com/classroom/ultrasound-guided-iv-placement/',
    procedureId: 'A-002',
    track: 'Advanced',
    population: 'Clinical demonstration; adult patient population not explicitly confirmed and requires editorial verification',
    status: 'editorial_review_required',
    note: 'The page provides a full transcript of a practical out-of-plane ultrasound-guided IV demonstration: vein selection, compressibility/pulsatility assessment, trajectory, sterile probe cover/gel, needle-tip visualization, catheter advancement and securement/flush discussion. Demonstrator is an emergency physician, not a nurse; this does not establish nurse scope or competency. Manufacturer-hosted educational content; verify complete video, exact device/consumable IFUs, adult context, local credentialing, captions and reuse/embedding rights. Link-only, not approved.'
  },
{
    id: 'jove-cvad-dressing-change-a003',
    title: 'Central Venous Access Device Dressing Change',
    publisher: 'JoVE Science Education — University of Utah College of Nursing contributors',
    url: 'https://www.jove.com/v/10311/central-venous-access-device-dressing-change',
    procedureId: 'A-003',
    track: 'Advanced',
    population: 'Adult nursing education; US institutional context',
    status: 'editorial_review_required',
    note: 'Detailed hands-on CVAD dressing-change demonstration (11:56). Full video requires a JoVE subscription. The depicted products, antiseptic, securement and dressing workflow must be checked against the actual catheter, product IFUs and facility policy; no universal sequence is approved. Confirm institutional access and commercial/linking rights before use.'
  },
{
    id: 'siemens-arterial-puncture-blood-gas-a007',
    title: 'Blood Gas: Sample Collection and Proper Handling — Arterial Puncture',
    publisher: 'Siemens Healthineers Academy',
    url: 'https://academy.siemens-healthineers.com/_/en-us/general-laboratory-blood-gas-sample-collection-and-proper-handling-arterial-puncture/',
    procedureId: 'A-007',
    track: 'Advanced',
    population: 'Clinical blood-gas sampling education; includes radial arterial puncture and patient specimen handling',
    status: 'editorial_review_required',
    note: 'Manufacturer Academy instructional video with a practical transcript describing identity check, modified Allen assessment, radial artery identification, site preparation, arterial puncture, safety needle disposal, sample mixing/labeling and transport. Product and analyzer context are Siemens-specific. Transcript contains numerical technique/sample-handling recommendations and antiseptic cautions; do not copy these into Nursepro without current laboratory guidance, exact syringe IFU and local policy. Siemens states reproduction/distribution requires express written authority; external link only, no embed/rehost.'
  },
{
    id: 'siemens-arterial-line-blood-gas-sample-a007',
    title: 'Blood Gas: Sample Collection and Proper Handling — Arterial Line From the Radial Artery Using a Syringe',
    publisher: 'Siemens Healthineers Academy',
    url: 'https://academy.siemens-healthineers.com/_/en-us/general-laboratory-blood-gas-sample-collection-and-proper-handling-arterial-line-from-the-radial-artery-using-a-syringe/',
    procedureId: 'A-007',
    track: 'Advanced',
    population: 'Clinical blood-gas sampling education; sample collection through an existing radial arterial line',
    status: 'editorial_review_required',
    note: 'Manufacturer Academy instructional video and transcript for collecting/handling an ABG specimen from an existing arterial line, including waste-volume concept, sample port handling, sample mixing/labeling and analyzer workflow. Do not generalize waste volume, timing, anticoagulant, mixing or analyzer steps; exact arterial circuit, syringe IFU, laboratory method and local policy govern. Siemens states reproduction/distribution requires express written authority; external link only, no embed/rehost.'
  },
{
    id: 'nnuh-clinical-skills-blood-cultures-a008',
    title: 'Clinical Skills — Blood Cultures',
    publisher: 'Norfolk and Norwich University Hospitals NHS Foundation Trust — Postgraduate Medical Education',
    url: 'https://pgme.nnuh.nhs.uk/training/useful-skills-videos/',
    procedureId: 'A-008',
    track: 'Advanced',
    population: 'Clinical skills training; adult-only scope and collection method require full-video verification',
    status: 'editorial_review_required',
    note: 'NHS Trust PGME page lists an 8:06 clinical skills video on blood culture collection hosted on Vimeo (player ID 417744467). Strong practical skills candidate, but the public page does not specify the exact collection method, blood-culture bottle system, adult population, technique or current policy. Watch full video and confirm aseptic steps, bottle preparation, site antisepsis, collection route, volume, labeling and transport. External link only; rights and accessibility unverified.'
  },
{
    id: 'uct-african-health-oer-blood-culture-a008',
    title: 'African Health OER Network: Blood Culture Procedure',
    publisher: 'University of Cape Town — Clinical Skills Laboratory',
    url: 'https://open.umich.edu/find/open-educational-resources/global-health/african-health-oer-network-blood-culture-procedure',
    procedureId: 'A-008',
    track: 'Advanced',
    population: 'Medical-student clinical skills demonstration; adult population and collection route require verification',
    status: 'editorial_review_required',
    note: 'Published 2012. The University of Michigan OER page describes a practical blood culture procedure video created by the University of Cape Town Clinical Skills Laboratory, emphasizing sterile gloving, aseptic technique and procedural steps to reduce compromised samples. Valuable African educational context, but dated and not a current nursing protocol. Review complete footage, device/bottle system, patient population, asepsis, contamination prevention, sample volume and local laboratory rules. Page-level CC BY 4.0 statement does not establish that the externally linked third-party video itself is licensed for reuse; link-only pending explicit rights verification.'
  },
{
    id: 'uct-oer-bvm-a016',
    title: 'Procedures in Emergency Medicine: Bag-Valve-Mask Ventilation',
    publisher: 'University of Cape Town — Division of Emergency Medicine',
    url: 'https://open.uct.ac.za/items/9e85c34f-7452-431d-9957-f662d6787d1b',
    procedureId: 'A-016',
    track: 'Advanced',
    population: 'Adult emergency medicine simulation; South African academic resource',
    status: 'editorial_review_required',
    note: 'Simulated practical BVM demonstration created by Cape Town Emergency Medicine consultants/registrars. OpenUCT lists CC BY-NC-SA 4.0; non-commercial terms may not permit Nursepro commercial reuse. Link externally unless separate permission is obtained; review 2013 content for current guideline/device match.'
  },
{
    id: 'dvids-bvm-apneic-adult-a016',
    title: 'BVM of an Apneic Adult Patient',
    publisher: 'Defense Visual Information Distribution Service / Medical Education Training Campus',
    url: 'https://www.dvidshub.net/video/543532/bvm-apneic-adult-patient',
    procedureId: 'A-016',
    track: 'Advanced',
    population: 'Adult manikin simulation; US military training context',
    status: 'editorial_review_required',
    note: 'Short practical adult-manikin demonstration combining airway opening, suction, OPA and BVM ventilation. DVIDS labels the work public domain subject to item-specific restrictions; verify notice and current clinical equivalence before reuse.'
  },
{
    id: 'intersurgical-igel-training-a017',
    title: 'i-gel Training and Guidance',
    publisher: 'Intersurgical',
    url: 'https://www.intersurgical.com/products/airway-management/i-gel-supraglottic-airway',
    procedureId: 'A-017',
    track: 'Advanced',
    population: 'Device-specific adult i-gel training; manufacturer resource',
    status: 'editorial_review_required',
    note: 'Manufacturer product page provides an i-gel training video and adult device information. It applies to the i-gel design only; verify current IFU, local authorization and exact video content. Manufacturer rights/embedding permission not established.'
  },
{
    id:'litfl-supraglottic-airway-demonstration-a017',
    title:'Airway — Laryngeal Mask / Supraglottic Airway',
    publisher:'Life in the Fast Lane (LITFL)',
    url:'https://litfl.com/airway-laryngeal-mask/',
    procedureId:'A-017', track:'Advanced',
    population:'Adult emergency airway skills; covers i-gel and Supreme LMA insertion techniques',
    status:'editorial_review_required',
    note:'Practical emergency airway demonstration and written procedure covering i-gel and Supreme LMA. Review each device segment separately against the current manufacturer IFU and local airway algorithm; confirm captions, clinical currency and rights before learner use. External link only.'
  },
{
    id: 'stryker-lifepak15-synchronized-cardioversion-a028',
    title: 'LIFEPAK 15 — Synchronized Cardioversion Training Video',
    publisher: 'Stryker Emergency Care Learning Center',
    url: 'https://ec.stryker-learning.com/resources/lifepak-15-synchronized-cardioversion',
    procedureId: 'A-028',
    track: 'Advanced',
    population: 'LIFEPAK 15 device-specific training',
    status: 'editorial_review_required',
    note: 'Manufacturer learning-center practical video for synchronized cardioversion on LIFEPAK 15. Match exact installed device/software, current IFU, sedation governance and facility cardioversion policy. Does not authorize independent indication, energy or sedation decisions. Confirm access and reuse terms.'
  },
{
    id: 'stryker-lifepak15-pacing-a029',
    title: 'LIFEPAK 15 Monitor/Defibrillator — Noninvasive Pacing Training',
    publisher: 'Stryker',
    url: 'https://www.stryker.com/us/en/training-and-education/medical-and-surgical-equipment--/emergency-care/emergency-care/lifepak-15-training.html',
    procedureId: 'A-029',
    track: 'Advanced',
    population: 'LIFEPAK 15 device-specific noninvasive pacing training',
    status: 'editorial_review_required',
    note: 'Manufacturer training page lists a practical noninvasive pacing module. Review the exact module and installed device IFU; local policy governs initiation, adjustment, capture confirmation, analgesia/sedation and escalation. Not transvenous or implanted pacing training; confirm reuse rights.'
  },
{
    id: 'stryker-lifepak15-ecg-monitoring-a030',
    title: 'LIFEPAK 15 — Monitoring the ECG',
    publisher: 'Stryker',
    url: 'https://www.stryker.com/us/en/training-and-education/medical-and-surgical-equipment--/emergency-care/emergency-care/lifepak-15-training.html',
    procedureId: 'A-030',
    track: 'Advanced',
    population: 'LIFEPAK 15 device-specific ECG monitoring',
    status: 'editorial_review_required',
    note: 'Manufacturer course lists an ECG monitoring practical video. Limit use to monitor setup, signal acquisition and device workflow; clinical rhythm interpretation, alarm limits and response remain separately governed. Check current model/software and local telemetry policy. Confirm reuse rights.'
  },
{
    id: 'stryker-lifepak15-invasive-pressure-a031',
    title: 'LIFEPAK 15 — Monitoring Invasive Pressure',
    publisher: 'Stryker',
    url: 'https://www.stryker.com/us/en/training-and-education/medical-and-surgical-equipment--/emergency-care/emergency-care/lifepak-15-training.html',
    procedureId: 'A-031',
    track: 'Advanced',
    population: 'LIFEPAK 15 invasive pressure monitoring module',
    status: 'editorial_review_required',
    note: 'Manufacturer course lists a short invasive-pressure monitoring module. This is monitor-side training only; it does not establish arterial-line setup, transducer leveling/zeroing, waveform validation or nursing authorization. Match exact transducer/monitor IFUs and facility arterial-line policy; confirm reuse rights.'
  },
{
    id: 'leveluprn-female-catheter-removal-a034',
    title: 'Indwelling Urinary Catheter Removal (Female) — Practical Video Segment',
    publisher: 'Level Up RN',
    url: 'https://leveluprn.com/blogs/clinical-nursing-skills/12-female-indwelling-urinary-catheter-insertion',
    procedureId: 'B-123',
    track: 'Basic',
    population: 'Adult female catheter removal segment; insertion is mapped separately under A-033',
    status: 'editorial_review_required',
    note: 'The source video includes a distinct catheter-removal segment. This separate mapping is for A-034 only; review the complete removal segment against the exact catheter IFU and local post-removal pathway. Do not infer that the insertion portion teaches removal. External link only; rights and full footage remain to be checked.'
  },
{
    id: 'chss-ng-position-confirmation-safety-video-a037',
    title: 'Nasogastric tube misplacement: continuing risk of death and severe harm',
    publisher: 'NHS Improvement / CHSS eLearning',
    url: 'https://www.chsselearning.org.uk/advancing-modules/feeding-hydration-and-nutrition-following-stroke/case-2-bill/confirmation-of-position-of-ng-tube/',
    procedureId: 'A-037',
    track: 'Advanced',
    population: 'Adult stroke-care learning context; full video suitability unverified',
    status: 'editorial_review_required',
    note: 'External safety-learning resource linked from a stroke-care eLearning module. Useful for the confirmation safety gate and misplacement risk, but not yet verified as a hands-on demonstration. Review the full video and underlying NHS alert; do not treat legacy pH wording as universal. Link-only pending clinical and rights review.'
  },
{
    id: 'smith-nephew-renasys-edge-npwt-a040',
    title: 'RENASYS EDGE — Foam and Gauze Dressing Application Videos',
    publisher: 'Smith+Nephew',
    url: 'https://www.smith-nephew.com/en/health-care-professionals/products/advanced-wound-management/renasys-edge-negative-pressure-wound-therapy-system',
    procedureId: 'A-040',
    track: 'Advanced',
    population: 'RENASYS EDGE device-specific adult NPWT system and dressing training',
    status: 'editorial_review_required',
    note: 'Manufacturer page provides separate practical foam and gauze dressing application videos plus system operation resources. Exact RENASYS model, dressing, wound eligibility, prescribed settings and IFU must match. Not transferable to other NPWT systems; confirm access and reuse rights.'
  },
{
    id: 'dbth-renasys-gauze-application-a040',
    title: 'RENASYS Gauze Dressing Application — NHS Practical Guide and Video',
    publisher: 'Doncaster and Bassetlaw Teaching Hospitals NHS Foundation Trust',
    url: 'https://www.dbth.nhs.uk/wp-content/uploads/2024/08/RENASYS-Application-Guide-GAUZE-2024-2027.pdf',
    procedureId: 'A-040',
    track: 'Advanced',
    population: 'RENASYS gauze dressing; NHS device-specific guide',
    status: 'editorial_review_required',
    note: '2024–2027 NHS application guide includes an accompanying practical video link. Review the full linked demonstration and exact RENASYS model/consumables; prescribed therapy settings and wound-specific suitability remain specialist decisions. The guide includes escalation cautions that must be checked against current local policy.'
  },
{ id:"a041-chest-drain-management-video", title:"Managing a chest tube system", publisher:"Chippewa Valley Technical College / Open RN", url:"https://youtu.be/dDMzp3yOGjo", procedureId:"A-041", track:"Advanced", population:"Adult nursing learners; exact applicability requires clinical review", status:"editorial_review_required", note:"Adult chest-drain system demonstration; compare exact drainage device and local protocol. External link only. Full footage, clinical currency, accessibility, exact product/device applicability and reuse rights must be checked before use. A video does not confer competence or authorization." },
{ id:"a042-hypodermoclysis-video", title:"How to Perform a Hypodermoclysis", publisher:"Enfermagem Protagonista", url:"https://www.youtube.com/watch?v=VVXDQzPAQNc", procedureId:"A-042", track:"Advanced", population:"Adult nursing learners; exact applicability requires clinical review", status:"editorial_review_required", note:"Practical subcutaneous infusion demonstration; language, solution, device and jurisdiction require review. External link only. Full footage, clinical currency, accessibility, exact product/device applicability and reuse rights must be checked before use. A video does not confer competence or authorization." },
{ id:"a043-ng-decompression-video", title:"Clinical Skills — NG Tube Insertion and Removal", publisher:"Level Up RN", url:"https://leveluprn.com/blogs/clinical-nursing-skills/10-ng-tube-insertion-removal", procedureId:"A-043", track:"Advanced", population:"Adult nursing learners; exact applicability requires clinical review", status:"editorial_review_required", note:"Includes connecting and disconnecting suction; position confirmation and decompression management require separate local review. External link only. Full footage, clinical currency, accessibility, exact product/device applicability and reuse rights must be checked before use. A video does not confer competence or authorization." },
{ id:"a044-restraint-care-video", title:"Fall Prevention and Restraints", publisher:"Level Up RN", url:"https://leveluprn.com/blogs/fundamentals-of-nursing/skills-11-fall-prevention-restraints", procedureId:"A-044", track:"Advanced", population:"Adult nursing learners; exact applicability requires clinical review", status:"editorial_review_required", note:"Includes restraint alternatives, order requirements and nursing care; not a standalone authorization or application competency. External link only. Full footage, clinical currency, accessibility, exact product/device applicability and reuse rights must be checked before use. A video does not confer competence or authorization." },
{
    id: 'who-handwashing-demonstration-b001',
    title: 'WHO: How to handwash? With soap and water',
    publisher: 'World Health Organization',
    url: 'https://www.who.int/europe/multi-media/item/who-how-to-handwash-with-soap-and-water',
    procedureId: 'B-001',
    track: 'Basic',
    population: 'General demonstration; healthcare adaptation requires review',
    status: 'editorial_review_required',
    note: 'Official WHO practical handwashing demonstration. Review the full video against the approved healthcare hand-hygiene method; it covers soap-and-water technique and does not replace handrub technique or the healthcare 5 Moments.'
  },
{
    id: 'dvids-ppe-donning-doffing-simulation-b002-b003',
    title: 'The proper donning and doffing of PPE',
    publisher: 'Defense Visual Information Distribution Service (DVIDS)',
    url: 'https://www.dvidshub.net/video/743796/proper-doffing-ppe',
    procedureId: 'B-002',
    procedureIds: ['B-002', 'B-003'],
    track: 'Basic',
    population: 'Simulated healthcare setting; COVID-19 response context',
    status: 'editorial_review_required',
    note: 'Demonstration by a physician assistant and clinician in a simulated healthcare setting. DVIDS labels the work public domain, but the exact rights notice, PPE ensemble, 2020 response sequence and current local equivalence still require review before reuse or approval.'
  },
{
    id: 'uab-vital-signs-b010',
    title: 'Vital Signs Assessment — UAB School of Nursing',
    publisher: 'University of Alabama at Birmingham School of Nursing',
    url: 'https://www.uab.edu/nursing/home/health-network/basic-nursing-care',
    procedureId: 'B-010',
    track: 'Basic',
    population: 'Pre-licensure nursing education; US context',
    status: 'editorial_review_required',
    note: 'Faculty demonstration includes pulse and respiratory rate assessment and BP equipment. Review exact segment, adult applicability and local observation policy.'
  },
{
    id: 'nottingham-manual-bp-video-b011',
    title: 'Manual Blood Pressure Overview',
    publisher: 'University of Nottingham School of Nursing',
    url: 'https://www.nottingham.ac.uk/nursing/practice/clinicalskills/resources/procedures/bloodpressure/index.php',
    procedureId: 'B-011',
    track: 'Basic',
    population: 'Nursing clinical-skills education; UK university resource',
    status: 'editorial_review_required',
    note: 'University resource links to a manual BP demonstration. Confirm current technique, cuff selection and local measurement standard.'
  },
{
    id: 'who-pulse-oximeter-setup-b012',
    title: 'WHO Respiratory Care Expert Panel — Pulse Oximeter Setup',
    publisher: 'World Health Organization',
    url: 'https://www.who.int/publications/m/item/who-respiratory-care-expert-panel',
    procedureId: 'B-012',
    track: 'Basic',
    population: 'Healthcare providers; fingertip, handheld and tabletop devices',
    status: 'editorial_review_required',
    note: 'WHO training resource includes a practical setup/function-check demonstration. Verify the exact released video and device version; pulse oximeter readings require clinical context and awareness of accuracy limitations.'
  },
{
    id: 'glasgow-coma-scale-assessment-b014',
    title: 'The Glasgow Structured Approach to Assessment of the GCS',
    publisher: 'Glasgow Coma Scale',
    url: 'https://www.glasgowcomascale.org/',
    procedureId: 'B-014',
    track: 'Basic',
    population: 'Adult neurological assessment education',
    status: 'editorial_review_required',
    note: 'Official structured GCS assessment video and recording guidance. GCS is not the only consciousness tool; local pathway may require AVPU/ACVPU or another chart. Video completion does not prove competency.'
  },
{ id: 'b015-pivc-flushing-video', title: 'IV Flush: How to Flush an IV Line (Cannula, Catheter) Saline Lock Nursing Skill', publisher: 'RegisteredNurseRN', url: 'https://www.youtube.com/watch?v=6qe9DIA9bjM', procedureId: 'B-015', track: 'Basic', population: 'Adult peripheral IV maintenance education', status: 'editorial_review_required', note: 'Practical peripheral IV flush demonstration. The video includes a particular saline flush approach and example volume; do not copy numeric parameters, connector sequence or frequency without the exact catheter IFU and local policy. External link only.' },
{ id: 'b016-pivc-dressing-change-video', title: 'IV Site Dressing Changes — Clinical Procedures for Safer Patient Care', publisher: 'BCcampus / Thompson Rivers University', url: 'https://opentextbc.ca/clinicalprocedures/chapter/8-10-iv-site-dressing-changes/', procedureId: 'B-016', track: 'Basic', population: 'Nursing learners; peripheral IV dressing demonstration', status: 'editorial_review_required', note: 'Open nursing procedure page with an embedded peripheral IV dressing-change video and checklist. Reconcile dressing products, aseptic technique and securement with current local policy and the exact device IFU. External link only.' },
{
    id: 'medbridge-peripheral-edema-b019',
    title: 'Lower Extremity Peripheral Edema Assessment',
    publisher: 'Medbridge',
    url: 'https://www.medbridge.com/educate/courses/lower-extremity-peripheral-edema-assessment-amanda-fay',
    procedureId: 'B-019',
    track: 'Basic',
    population: 'Clinical staff; lower-extremity assessment',
    status: 'editorial_review_required',
    note: 'Subscription course includes a practical video demonstration and RN/PhD review. Confirm access and reuse licence; select the local edema grading/documentation framework.'
  },
{
    id: 'geekymedics-peripheral-edema-b019',
    title: 'Cardiovascular Examination — Peripheral Oedema Assessment',
    publisher: 'Geeky Medics',
    url: 'https://ndl.iitkgp.ac.in/ch_document/geeky_medics/geeky_medics/rqdqv2m60ec',
    procedureId: 'B-019',
    track: 'Basic',
    population: 'Adult OSCE cardiovascular assessment',
    status: 'editorial_review_required',
    note: 'Practical video includes peripheral oedema assessment within a broader cardiovascular examination. Review the full segment and do not generalize one grading scale or use it as diagnostic instruction.'
  },
{
    id: 'osmosis-intake-output-b020',
    title: 'Monitoring Fluid Intake and Output',
    publisher: 'Osmosis',
    url: 'https://www.osmosis.org/learn/GIGU%3A_Monitoring_fluid_intake_and_output',
    procedureId: 'B-020',
    track: 'Basic',
    population: 'Nursing assistant/clinical skills education',
    status: 'editorial_review_required',
    note: 'Practical I&O monitoring teaching. Review chart categories, units, patient role and local policy; subscription and reuse rights apply.'
  },
{
    id: 'osmosis-indwelling-catheter-care',
    title: 'Urinary catheters and routine indwelling catheter care',
    publisher: 'Osmosis',
    url: 'https://www.osmosis.org/learn/Urinary_catheters_and_routine_indwelling_catheter_care%3A_Clinical_skills_notes',
    procedureId: 'B-024',
    track: 'Basic',
    population: 'Adult content requires full verification',
    status: 'editorial_review_required',
    note: 'The resource includes practical catheter care and drainage-bag emptying, but its written instructions include placing the graduate on the floor and a fixed end-of-shift emptying frequency. These details must not be copied into Nursepro; independently verify the complete video against current IPC guidance, closed-system principles, local policy and the exact device IFU. Candidate only; no approval or reuse rights assumed.'
  },
{
    id: 'rcgp-target-msu-adult-b026',
    title: 'How to Collect a Midstream Urine Sample — Adult Male/Female Guidance',
    publisher: 'Royal College of General Practitioners / UKHSA TARGET',
    url: 'https://elearning.rcgp.org.uk/mod/book/tool/print/index.php?id=12647',
    procedureId: 'B-026',
    track: 'Basic',
    population: 'Older children and adults; patient-facing male/female variants',
    status: 'editorial_review_required',
    note: 'Current July 2026 patient-facing male/female MSU video and leaflet variants for older children and adults with a male or female urinary system; developed with clinicians and patients under UKHSA TARGET/RCGP. Appropriate for supporting patient explanation and self-collection only. Not a nurse-performed or dependent-adult assistance competency; UK guidance and UTI scope must be localized.'
  },
{
    id: 'osmosis-stool-specimen-b027',
    title: 'Collecting a Stool Specimen — Nursing Assistant Training',
    publisher: 'Osmosis',
    url: 'https://www.osmosis.org/video/Gastrointestinal%3A_Collecting_a_stool_specimen_%28for_nursing_assistant_training%29',
    procedureId: 'B-027',
    track: 'Basic',
    population: 'Nursing assistant training; specimen collection',
    status: 'editorial_review_required',
    note: 'Practical specimen-collection demonstration aimed at nursing assistants, not established as an RN competency or universal method. Full review must verify the requested assay, adult inpatient setting, collection receptacle, avoidance of urine/toilet-water contamination, correct kit/preservative, PPE, labeling and receiving-laboratory instructions. Subscription and reuse rights apply; candidate only.'
  },
{
    id: 'anhi-diverse-skin-tone-assessment-b028',
    title: 'Skin in the Game — Hands-on Skin/Tissue Assessment Across Diverse Skin Tones',
    publisher: 'American Nurses Health Institute',
    url: 'https://www.anhi.org/education/course-catalog/course/F4895912B6D647199590C0A6FAAF106D',
    procedureId: 'B-028',
    track: 'Basic',
    population: 'Adult clinical staff; diverse skin tones',
    status: 'editorial_review_required',
    note: 'Best-fit current hands-on candidate: ANHI lists Kathleen Vollman, RN, and a 21 May 2026 demonstration covering systematic skin/tissue assessment across diverse skin tones using visual inspection, palpation and emerging technologies. Public page confirms objectives, not the complete recording; verify full lesson, adult bedside technique, access/subscription, territorial availability, captioning and commercial embedding/reuse rights before any learner use.'
  },
{
    id: 'sage-skin-assessment-b028',
    title: 'Fundamental Skin Assessment — Clinical Skills Video',
    publisher: 'SAGE Student Resources',
    url: 'https://study.sagepub.com/rowberry/student-resources/videos/chapter-6-hygiene-and-skin-integrity/video-62',
    procedureId: 'B-028',
    track: 'Basic',
    population: 'Nursing student clinical skills',
    status: 'editorial_review_required',
    note: 'SAGE identifies this as a fundamental nursing-student skin assessment and high-risk anatomical-area demonstration. Useful as a general inspection sequence only; public description does not establish comprehensive diverse-skin-tone assessment, tactile technique, device/fold coverage or current adult inpatient applicability. Supplement, do not use as the sole B-028 practical.'
  },
{
    id: 'ahrq-pressure-injury-risk-assessment-b029',
    title: 'Best Practices in Pressure Injury Prevention — Skin and Risk Assessment',
    publisher: 'Agency for Healthcare Research and Quality',
    url: 'https://www.ahrq.gov/patient-safety/settings/hospital/resource/pressureinjury/workshop/guide3.html',
    procedureId: 'B-029',
    track: 'Basic',
    population: 'US hospital pressure-injury prevention program',
    status: 'editorial_review_required',
    note: 'AHRQ US hospital implementation module combines skin assessment, risk-factor assessment, videos, case study and individualized care planning. It explicitly tells instructors to replace Braden/Norton teaching with the tool adopted by the hospital. Strong implementation/training companion, but its example scales, thresholds, timing and US hospital workflow are not universal or a substitute for current local policy.'
  },
{
    id: 'ttsh-bed-mobility-b030',
    title: 'Bed Mobility — One- and Two-Person Practical Demonstrations',
    publisher: 'Tan Tock Seng Hospital, Singapore',
    url: 'https://www.nhghealth.com.sg/find-care/HealthLibrary/ttsh-hl-bed-mobility',
    procedureId: 'B-030',
    track: 'Basic',
    population: 'Adult bed mobility and slide-sheet demonstrations',
    status: 'editorial_review_required',
    note: '2026 Singapore hospital resource covers one- and two-person bed mobility, slide sheets and positioning. Strong practical candidate for equipment-aware technique review; staffing, competency, patient weight/condition and equipment authorization remain facility-specific.'
  },
{ id: 'wistech-full-bed-bath-b031', title: 'Full Bed Bath — Nursing Assistant Skills Demonstration', publisher: 'WisTech Open / Chippewa Valley Technical College / Open RN', url: 'https://www.youtube.com/watch?v=j5GYMOvjjtk', procedureId: 'B-031', track: 'Basic', population: 'Adult full bed bath; nursing assistant educational demonstration', status: 'editorial_review_required', note: 'Instructor demonstration accompanying the Open RN nursing assistant OER. Published 2023-01-14 and explicitly licensed CC BY 4.0 with attribution. Useful full-bed-bath practical candidate; verify the complete recording against registered-nurse scope, local IPC, patient-specific assessment and product/linen policy before use.' },
{ id: 'wistech-modified-bed-bath-b031', title: 'Modified Bed Bath — Nursing Assistant Skills Demonstration', publisher: 'WisTech Open / Lakeshore College', url: 'https://www.youtube.com/watch?v=2R4uOPdMnrc', procedureId: 'B-031', track: 'Basic', population: 'Adult modified bed bath; educational skills demonstration', status: 'editorial_review_required', note: '2026 practical demonstration. Hosting channel states Lakeshore College owns copyright and shared with permission; confirm permission for intended distribution, adult relevance and local bath policy.' },
{ id: 'wistech-openrn-oral-care-b032', title: 'Oral Care — Nursing Skills Demonstration', publisher: 'WisTech Open / Chippewa Valley Technical College — Open RN', url: 'https://www.youtube.com/watch?v=SQEjgHODEz0',
    embedUrl: 'https://www.youtube.com/embed/SQEjgHODEz0',
    embedVerified: true,
    embedCheckedAt: '2026-12-19', procedureId: 'B-032', track: 'Basic', population: 'Nursing learners; broad oral-care demonstration; dependent/unconscious and ventilated pathways require separate review', status: 'editorial_review_required', note: 'Published 2023-01-14. Publisher description identifies this as an instructor demonstration and explicitly states CC BY 4.0 reuse with attribution: Chippewa Valley Technical College. (2022, December). Oral Care. [Video]. YouTube. Licensed CC BY 4.0. Strong broad practical resource candidate, but verify the complete recording for adult scope, denture handling, aspiration precautions, current products, captions and any steps that need local adaptation. It does not replace a separate unconscious/aspiration-risk or ventilated-patient demonstration.' },
{ id: 'sweta-unconscious-mouth-care-b032', title: 'Mouth Care for Unconscious Patient — Oral Care Demonstration', publisher: 'Sweta Parikh Nursing Academy', url: 'https://www.youtube.com/watch?v=0kvwliMiEWQ', procedureId: 'B-032', track: 'Basic', population: 'Nursing learners; unconscious-patient mouth-care demonstration', status: 'editorial_review_required', note: 'Published 2024-02-18. The public listing identifies this as a practical demonstration specifically for mouth care of an unconscious patient. Review the complete video for safe side-lying positioning, controlled product use, suction method, airway protection, equipment and current practice. Copyright/reuse permission is not established; link-only until permission and clinical review are confirmed.' },
{ id: 'umanitoba-dependent-mouthcare-series-b032', title: 'Mouth Care Demonstration Videos for Dependent Adults', publisher: 'University of Manitoba — Centre for Community Oral Health', url: 'https://www.umanitoba.ca/dentistry/community-and-partners/centre-community-oral-health', procedureId: 'B-032', track: 'Basic', population: 'Caregivers and nursing learners supporting dependent adults', status: 'editorial_review_required', note: 'The University’s caregiver-training collection includes bedside demonstrations for positioning the patient and caregiver, brushing another person’s teeth, mouth rests and denture/oral-care techniques. The University states the video clips are available for use with formal recognition of origin and authors. Review each exact clip, authorship/attribution requirements, adult ward relevance, captions and the intended reuse method before embedding or redistribution.' },
{ id: 'harmon-mouthcare-partial-bath-b031-b032', title: 'Mouth Care and Partial Bath — Staff Orientation Video Library', publisher: 'Harmon Home Healthcare', url: 'https://www.harmonhomehealthcare.com/orientation-training', procedureId: 'B-032', track: 'Basic', population: 'Care staff orientation; mouth care and partial bath videos', status: 'editorial_review_required', note: 'Index page lists mouthcare and partial bath clips; obtain and review each exact video, verify adult applicability, aspiration safeguards and reuse rights before use.' },
{ id: 'wistech-openrn-perineal-female-b033', title: 'Perineal Care — Female', publisher: 'WisTech Open / Chippewa Valley Technical College — Open RN', url: 'https://www.youtube.com/watch?v=6Xu2Sgk1y80', procedureId: 'B-033', track: 'Basic', population: 'Nursing learners; external perineal care for patients with vulval anatomy', status: 'editorial_review_required', note: 'Instructor demonstration published 2023-01-14. Public description explicitly states CC BY 4.0 reuse with attribution: Chippewa Valley Technical College. (2022, December). Perineal Care - Female. [Video]. YouTube. Licensed CC BY 4.0. Strong anatomy-specific practical candidate; verify full technique, dignity, consent, cross-contamination prevention, local products and adult RN-scope fit. Does not teach catheter insertion or internal vaginal cleansing.' },
{ id: 'wistech-openrn-perineal-male-b033', title: 'Perineal Care — Male', publisher: 'WisTech Open / Chippewa Valley Technical College — Open RN', url: 'https://www.youtube.com/watch?v=n3Ed36YSz9w', procedureId: 'B-033', track: 'Basic', population: 'Nursing learners; external perineal care for patients with penile/scrotal anatomy', status: 'editorial_review_required', note: 'Instructor demonstration published 2023-01-14. Public description explicitly states CC BY 4.0 reuse with attribution: Chippewa Valley Technical College. (2022, December). Perineal Care - Male. [Video]. YouTube. Licensed CC BY 4.0. Strong anatomy-specific practical candidate; verify full technique, consent, gentle foreskin handling and immediate replacement, cross-contamination prevention, local products and adult RN-scope fit.' },
{ id: 'cal-ace-perineal-care-female-b033', title: 'Perineal Care for Female — Skills Demonstration', publisher: 'CAL ACE Nursing', url: 'https://vimeo.com/1103841618', procedureId: 'B-033', track: 'Basic', population: 'Female perineal hygiene; practical skills checklist demonstration', status: 'editorial_review_required', note: 'Practical female-specific demonstration. Review dignity, anatomy, consent, contamination prevention, inclusive care and local product/IPC policy; no reuse rights assumed.' },
{ id: 'leveluprn-sterile-dressing-change-b035', title: 'Clinical Skills — Sterile Wound Dressing Change', publisher: 'Level Up RN', url: 'https://leveluprn.com/blogs/clinical-nursing-skills/7-sterile-wound-dressing-change',
    embedUrl: 'https://www.youtube.com/embed/0vRFW2bsKpM',
    embedVerified: true,
    embedCheckedAt: '2026-12-19', procedureId: 'B-035', track: 'Basic', population: 'Nursing student practical demonstration; adult applicability and wound type require reviewer confirmation', status: 'editorial_review_required', note: 'Updated 2025-09-12; chaptered demonstration covers preparation, old dressing removal, wound assessment, sterile field/gloving, cleansing, drying and covering. It also demonstrates packing at 6:28; packing/cavity care is explicitly outside B-035 and that segment must be excluded. Review full video against the exact locally approved simple-wound scope, aseptic approach, cleansing product and dressing IFU. External link only; no reuse/embedding rights assumed.' },
{ id: 'sage-anttt-dressing-pack-b034-b035', title: 'Aseptic Non-Touch Technique — Opening a Simple Dressing Pack', publisher: 'SAGE Student Resources', url: 'https://study.sagepub.com/rowberry/student-resources/videos/chapter-11-preventing-and-managing-infection/video-113', procedureId: 'B-035', track: 'Basic', population: 'Nursing student ANTT demonstration; simple dressing-pack opening', status: 'editorial_review_required', note: 'Step-by-step ANTT pack-opening demonstration. It is not a complete wound assessment or dressing-change competency video; local ANTT standard governs.' },
{ id: 'ttsh-bed-mobility-b037', title: 'Bed Mobility — One- and Two-Person Assistance and Slide Sheets', publisher: 'Tan Tock Seng Hospital, Singapore', url: 'https://www.nhghealth.com.sg/find-care/HealthLibrary/ttsh-hl-bed-mobility', procedureId: 'B-037', track: 'Basic', population: 'Adult bed mobility; one/two-person assistance and slide-sheet videos', status: 'editorial_review_required', note: 'Current practical video set updated 2026. Review exact local equipment, staffing and patient risk; no blanket one-person authorization.' },
{ id: 'wistech-bed-chair-gaitbelt-b038', title: 'Transfer From Bed to Chair With a Gait Belt', publisher: 'WisTech Open / Chippewa Valley Technical College', url: 'https://www.youtube.com/watch?v=pyoHSHef90c', procedureId: 'B-038', track: 'Basic', population: 'Adult bed-to-chair transfer; instructor demonstration', status: 'editorial_review_required', note: 'Open RN/WisTech instructor demonstration, CC BY 4.0 as stated by publisher. Attribute correctly; gait-belt use, patient selection and staffing must match local policy.' },
{ id: 'qualitycare-walker-ambulation-b039', title: 'STNA/CNA Skill Demo: Ambulation with a Walker Using a Gait Belt', publisher: 'Quality Care Academy and Staffing', url: 'https://www.youtube.com/watch?v=qaSs_GLWH5Y', procedureId: 'B-039', track: 'Basic', population: 'RN-led practical demonstration of assisted walker ambulation using a gait belt', status: 'editorial_review_required', note: 'RN instructor demonstration. Review the entire recording for patient selection, belt contraindications, device fit and safe ambulation technique. A single gait-belt demonstration is not a universal technique; reuse rights are not established.' },
{ id: 'martlets-mobility-aid-b039', title: 'Mobility Aid and Sit-to-Stand — Rehabilitation Video Library', publisher: 'Martlets Rehabilitation Team', url: 'https://hub.martlets.org.uk/support-from-our-rehabilitation-team/', procedureId: 'B-039', track: 'Basic', population: 'Rehabilitation team demonstrations for sit-to-stand and mobility aids', status: 'editorial_review_required', note: 'Subtitled rehabilitation videos; patient/carer material is supplementary and not a substitute for supervised nursing competency. Review the exact clip and device technique before learner release; reuse rights must be confirmed.' },
{ id: 'southtees-walking-frame-b040', title: 'How to Use a Walking Frame or Wheeled Walking Frame', publisher: 'South Tees Hospitals NHS Foundation Trust', url: 'https://www.southtees.nhs.uk/resources/how-to-use-a-walking-frame-or-wheeled-walking-frame/', procedureId: 'B-040', track: 'Basic', population: 'Walking frame and wheeled frame use; physiotherapy patient instruction', status: 'editorial_review_required', note: 'Practical written/video resource page. Check embedded media and exact frame model; frame fitting and gait sequence must follow local physiotherapy plan.' },
{ id: 'openrn-crutches-gait-b041', title: 'How to Use Crutches — Gait Patterns and Stairs', publisher: 'RegisteredNurseRN', url: 'https://www.youtube.com/watch?v=ElZkPye4WtA', procedureId: 'B-041', track: 'Basic', population: 'Crutch gait patterns, fit and stairs; nursing education demonstration', status: 'editorial_review_required', note: '2019 demonstration covers several gait patterns. Must be selected only after prescribed weight-bearing status and exact gait pattern are confirmed; not universal patient advice. Reuse rights are not established.' },
{ id: 'nhs-crutches-video-b041', title: 'How to Use Crutches — Walking, Stairs and Transfers', publisher: 'Torbay and South Devon NHS Foundation Trust', url: 'https://www.torbayandsouthdevon.nhs.uk/services/physiotherapy/support-videos/how-to-use-crutches/', procedureId: 'B-041', track: 'Basic', population: 'Crutch walking, stairs and sit-to-stand patient videos', status: 'editorial_review_required', note: 'NHS physiotherapy video set. Use only the exact prescribed weight-bearing pattern and local transfer instructions. Review the exact clip, patient population and reuse terms before learner release.' },
{ id: 'cec-post-fall-management-adult-b042', title: 'Post Fall Management', publisher: 'Clinical Excellence Commission, NSW Health', url: 'https://www.youtube.com/watch?v=oD6Z1t-ZUzg', procedureId: 'B-042', track: 'Basic', population: 'Adult inpatient post-fall response and management; includes post-fall huddles', status: 'editorial_review_required', note: 'Official Clinical Excellence Commission educational video. Review in full against current local post-fall pathway, especially movement decisions, observation schedules and escalation. Candidate only; reuse rights and accessibility need confirmation.' },
{ id: 'ahrq-fall-tips-care-planning-b043', title: 'Patient-Centered Fall Prevention Care Planning: AHRQ Toolkit for Preventing Falls in Hospitals', publisher: 'AHRQ Patient Safety / Fall TIPS', url: 'https://www.youtube.com/watch?v=Y8Ax51afTK4', procedureId: 'B-043', track: 'Basic', population: 'Adult inpatient patient-centered falls-prevention care planning', status: 'editorial_review_required', note: 'AHRQ webinar explains tailoring interventions and engaging patients/families. It is not a bedside demonstration; review against current local assessment tools, workflow and privacy requirements. Candidate only; reuse rights and accessibility require confirmation.' },
{ id: 'doctor-aliya-oxygen-therapy-b044-b045', title: 'Oxygen Therapy — Nasal Cannula and Simple Mask Setup', publisher: 'DOCTOR ALIYA', url: 'https://www.youtube.com/watch?v=fQBuETHDGBU', procedureId: 'B-044', track: 'Basic', population: 'Adult oxygen device setup, cannula and simple face mask demonstration', status: 'editorial_review_required', note: 'Published November 2026 by an independent educator. Candidate only; review the nasal-cannula segment separately from the simple-mask segment, check every setting against local prescription and exact device IFU, and exclude any unsupported technique. No rights clearance assumed.' },
{ id: 'doctor-aliya-simple-mask-oxygen-b045', title: 'Oxygen Therapy — Simple Face Mask Setup', publisher: 'DOCTOR ALIYA', url: 'https://www.youtube.com/watch?v=fQBuETHDGBU', procedureId: 'B-045', track: 'Basic', population: 'Adult standard simple face-mask oxygen setup demonstration', status: 'editorial_review_required', note: 'Published November 2026 by an independent educator. Candidate only; review the simple-mask segment separately from the nasal-cannula segment, verify the exact mask minimum operating flow and all settings against local prescription and device IFU, and exclude unsupported techniques. No rights clearance assumed.' },
{ id: 'euforea-peak-flow-b048', title: 'How to Measure Your Peak Flow Correctly', publisher: 'EUFOREA', url: 'https://www.euforea.org/news/how-to-measure-your-peak-flow-correctly-step-by-step-guide/', procedureId: 'B-048', track: 'Basic', population: 'Healthcare professional demonstrates adult peak-flow meter technique', status: 'editorial_review_required', note: 'Practical demonstration with device preparation, measurement and recording. Confirm local meter and action plan; no universal threshold.' },
{ id: 'wistech-12lead-ecg-b049', title: 'Obtaining a 12-Lead ECG — Instructor Demonstration', publisher: 'WisTech Open / Chippewa Valley Technical College', url: 'https://www.youtube.com/watch?v=Ud6nr-hxA80', embedUrl: 'https://www.youtube.com/embed/Ud6nr-hxA80', embedVerified: true, embedCheckedAt: '2026-12-19', procedureId: 'B-049', track: 'Basic', population: 'Adult 12-lead ECG acquisition and electrode placement', status: 'editorial_review_required', note: 'Public 7:11 instructor demonstration by WisTech Open/Open RN, published 2023-01-13, with a descriptive transcript. The publisher states CC BY 4.0; attribute as required. Acquisition only; verify placement and machine workflow against current facility standards. Technical embed endpoint checked 2026-12-19.' },
{ id: 'leveluprn-12lead-electrode-b049', title: 'Applying Electrodes for a 12-Lead EKG', publisher: 'Level Up RN', url: 'https://leveluprn.com/blogs/clinical-nursing-skills/19-applying-electrodes-for-a-12-lead-ekg', procedureId: 'B-049', track: 'Basic', population: 'Nursing skill video for 12-lead electrode placement', status: 'editorial_review_required', note: 'Updated September 2025; practical placement demonstration. Review local placement reference and avoid using it to teach interpretation.' },
{ id: 'foamfrat-12lead-ecg-b049', title: 'How to Acquire a Clean 12-Lead ECG', publisher: 'FOAMfrat', url: 'https://www.youtube.com/watch?v=nUFijcs6oU0', procedureId: 'B-049', track: 'Basic', population: '12-lead electrode placement and artifact reduction', status: 'editorial_review_required', note: '2026 placement tutorial for EMS/clinical learners. Validate limb/precordial placement against facility standard; no reuse rights assumed.' },
{ id: 'cdc-npin-sputum-collection-b050', title: 'Collecting Your Sputum Sample', publisher: 'County of San Diego Health and Human Services Agency / CDC NPIN', url: 'https://npin.cdc.gov/publication/collecting-your-sputum-sample-video', procedureId: 'B-050', track: 'Basic', population: 'Patient-facing sputum collection guidance for TB specimen', status: 'editorial_review_required', note: '2018 patient instruction video. Supplement only; match current TB assay, local lab requirements and respiratory isolation policy.' },
{ id: 'registerednurserern-medication-administration-b051', title: 'Medication Administration — Oral Medication Skills Demonstration', publisher: 'RegisteredNurseRN', url: 'https://www.youtube.com/watch?v=jy4IUSt2XEE', procedureId: 'B-051', track: 'Basic', population: 'Adult nursing medication administration including oral liquid medications', status: 'editorial_review_required', note: '2026 compilation with oral liquid section. Review the exact segment and local medication policy; not a substitute for product information.' },
{ id: 'registerednurserern-topical-medication-b052', title: 'Medication Administration — Topical Ointment and Patch Examples', publisher: 'RegisteredNurseRN', url: 'https://www.youtube.com/watch?v=jy4IUSt2XEE', procedureId: 'B-052', track: 'Basic', population: 'Nursing demonstration includes topical ointment and transdermal patch examples', status: 'editorial_review_required', note: '2026 compilation. Topical and transdermal routes are distinct; use only a clinically reviewed relevant segment and product-specific instructions.' },
{ id: 'registerednurserern-eye-drops-b053', title: 'Eye Drop Administration — Nursing Skills Demonstration', publisher: 'RegisteredNurseRN', url: 'https://www.youtube.com/watch?v=jy4IUSt2XEE', procedureId: 'B-053', track: 'Basic', population: 'Adult eye-drop preparation and administration segment', status: 'editorial_review_required', note: '2026 compilation includes eye-drop demonstration. Verify product-specific technique, adult context and local policy.' },
{ id: 'leveluprn-injections-b055-b056', title: 'Subcutaneous and Intramuscular Injections — Clinical Nursing Skills', publisher: 'Level Up RN', url: 'https://www.medicalvideos.com/watch/intradermal-subcutaneous-and-intramuscular-injections-clinical-nursing-skills-leveluprn_CC9QOy7nhHhlc2J.html',
    embedUrl: 'https://www.youtube.com/embed/mHeETNVXeoY',
    embedVerified: true,
    embedCheckedAt: '2026-12-19', procedureId: 'B-055', track: 'Basic', population: 'Nursing student SC injection demonstration', status: 'editorial_review_required', note: 'Video mirror of Level Up RN tutorial. Prefer original publisher source where available; confirm reuse rights and product-specific technique.' },
{ id: 'doctor-education-im-injection-b056', title: 'Intramuscular Injection Demonstration — Nursing Practical Skill', publisher: 'Doctor Education Life', url: 'https://www.youtube.com/watch?v=E0B0D11QqG0', procedureId: 'B-056', track: 'Basic', population: 'Adult IM injection educational demonstration', status: 'editorial_review_required', note: '2026 independent practical video. Clinical review required for site, device, product and local injection policy; no reuse rights assumed.' },
{ id: 'cec-adult-venepuncture-b057', title: 'Adult Venepuncture — Competency Learning and Video Demonstration', publisher: 'Northern Ireland Clinical Education Centre', url: 'https://ceceducation.hscni.net/Course/Details/3615', procedureId: 'B-057', track: 'Basic', population: 'Adult venepuncture course with video demonstration and supervised practice', status: 'editorial_review_required', note: 'Adult professional course requires subsequent supervised practice. Verify current access, local competency framework and laboratory requirements.' },
{ id: 'openrn-piv-removal-b059', title: 'Peripheral IV Removal — Clinical Nursing Skills Reference', publisher: 'Open RN / NCBI Bookshelf', url: 'https://www.ncbi.nlm.nih.gov/sites/books/NBK594499/', procedureId: 'B-059', track: 'Basic', population: 'Peripheral IV removal checklist with referenced instructor demonstration', status: 'editorial_review_required', note: 'Use only after confirming the exact linked video and current local ANTT/removal policy. Reference text is not automatically an approved local procedure.' },
{ id: 'rcuk-adult-bls-cpr-animation-b060', title: 'Adult CPR and AED animation — 2025 Resuscitation Guidelines', publisher: 'Resuscitation Council UK', url: 'https://www.resus.org.uk/about-us/news-and-events/rcuk-launches-new-cpr-animation-make-lifesaving-skills-more', procedureId: 'B-060', track: 'Basic', population: 'Adult BLS/AED learning resource', status: 'editorial_review_required', note: 'Official RCUK animation announcement and video resource aligned to the 2025 Resuscitation Guidelines. Confirm the linked animation remains accessible and matches the guideline edition adopted by the local facility. External link only.' }
,
{
    id: 'royal-marsden-catheter-care',
    title: 'Catheter care patient information and videos',
    publisher: 'The Royal Marsden NHS Foundation Trust',
    url: 'https://patientinfolibrary.royalmarsden.nhs.uk/catheter-care',
    procedureId: 'urinary-catheter',
    track: 'Basic',
    population: 'Patient-facing resource; learner suitability not established',
    status: 'editorial_review_required',
    note: 'The collection includes different catheter-related topics. Screen each item individually; exclude suprapubic catheter changes and ureteric-stent procedures from routine adult catheter maintenance.'
  },
{
    id: 'aha-2025-bls-provider-practice-videos-b060',
    title: 'BLS Provider Course Videos: Digital & Streaming (2025 Guidelines)',
    publisher: 'American Heart Association',
    url: 'https://shopcpr.heart.org/bls-digital-video',
    procedureId: 'B-060',
    track: 'Basic',
    population: 'Healthcare professionals; instructor-led in-hospital or out-of-hospital track',
    status: 'editorial_review_required',
    note: 'Official AHA instructor course video resource uses Practice-While-Watching skills modeling and supports adult healthcare-provider BLS, CPR and AED skills. Instructor/course access is restricted and commercial reuse/learner playback rights are not established. Confirm 2025 edition, selected in-hospital track, exact content, captions, access and rights; link-only, not approved.'
  },
{ id:"b061-surgical-drain-care-video", title:"Wound Care and Diabetic Foot Care — drain-care segment", publisher:"Level Up RN", url:"https://www.youtube.com/watch?v=A6kbT4BCNAk", procedureId:"B-061", track:"Basic", population:"Adult nursing learners; exact applicability requires clinical review", status:"editorial_review_required", note:"Includes surgical drain care and Jackson-Pratt drain segment; verify exact reservoir model and local technique. External link only. Full footage, clinical currency, accessibility, exact product/device applicability and reuse rights must be checked before use. A video does not confer competence or authorization." },
{ id:"b062-suture-staple-removal-video", title:"Wound Care and Diabetic Foot Care — suture and staple removal segment", publisher:"Level Up RN", url:"https://www.youtube.com/watch?v=A6kbT4BCNAk", procedureId:"B-062", track:"Basic", population:"Adult nursing learners; exact applicability requires clinical review", status:"editorial_review_required", note:"Includes suture/staple removal segment; authorization and wound-closure assessment must be locally reviewed. External link only. Full footage, clinical currency, accessibility, exact product/device applicability and reuse rights must be checked before use. A video does not confer competence or authorization." },
{ id:"b063-surgical-skin-preparation-video", title:"Preoperative surgical site skin preparation", publisher:"World Health Organization", url:"https://www.youtube.com/watch?v=9E1t7AHW3i8", procedureId:"B-063", track:"Basic", population:"Adult nursing learners; exact applicability requires clinical review", status:"editorial_review_required", note:"WHO surgical skin-preparation training video; review current antiseptic and product instructions. External link only. Full footage, clinical currency, accessibility, exact product/device applicability and reuse rights must be checked before use. A video does not confer competence or authorization." },
{ id:"b064-pressure-area-care-video", title:"Pressure Injury Prevention — Repositioning", publisher:"Western NSW Local Health District", url:"https://www.youtube.com/watch?v=mF1cVJJIS4Q", procedureId:"B-064", track:"Basic", population:"Adult nursing learners; exact applicability requires clinical review", status:"editorial_review_required", note:"Practical repositioning demonstration; adapt frequency and equipment to individualized plan. External link only. Full footage, clinical currency, accessibility, exact product/device applicability and reuse rights must be checked before use. A video does not confer competence or authorization." },
{ id:"b065-iv-fluid-monitoring-video", title:"Clinical Skills Repository — Intravenous Infusion", publisher:"Sheffield Hallam University Clinical Skills Repository", url:"https://sites.google.com/my.shu.ac.uk/clinicalskillsrepository/intravenous-infusion", procedureId:"B-065", track:"Basic", population:"Adult nursing learners; exact applicability requires clinical review", status:"editorial_review_required", note:"Shows infusion setup and pump examples; exact local pump model and prescribed rates must govern. External link only. Full footage, clinical currency, accessibility, exact product/device applicability and reuse rights must be checked before use. A video does not confer competence or authorization." },
{ id:"b066-cast-traction-care-video", title:"Med-Surg — Immobilization Devices", publisher:"Level Up RN", url:"https://leveluprn.com/blogs/medical-surgical-nursing/musculoskeletal-8-immobilization-devices", procedureId:"B-066", track:"Basic", population:"Adult nursing learners; exact applicability requires clinical review", status:"editorial_review_required", note:"Covers cast and traction nursing care; use adult-specific review and local orthopaedic plan. External link only. Full footage, clinical currency, accessibility, exact product/device applicability and reuse rights must be checked before use. A video does not confer competence or authorization." }
];

videoResourceCandidates.push(
  {
    id: 'wgtc-bedpan-b015',
    title: 'CNA Skill: Assist with Use of Bedpan',
    publisher: 'West Georgia Technical College Certified Nurse Aide',
    url: 'https://www.youtube.com/watch?v=e5Db0TJf5bQ',
    procedureId: 'B-015',
    track: 'Basic',
    population: 'Nursing-assistant practical demonstration of adult bedpan assistance',
    status: 'editorial_review_required',
    note: 'Public listing identifies a stepwise bedpan skills demonstration. Full footage, current adult ward/RN applicability, patient-handling safety, infection-prevention alignment, captions and reuse/embedding rights must be reviewed before any learner-facing use. No reuse permission is inferred.'
  },
  {
    id: 'openrn-urinal-b016',
    title: 'Assisting With a Urinal',
    publisher: 'Chippewa Valley Technical College / Open RN',
    url: 'https://www.youtube.com/watch?v=bLtm0TLEAFk',
    procedureId: 'B-016',
    track: 'Basic',
    population: 'Adult bedside urinal assistance; nursing-assistant educational demonstration',
    status: 'editorial_review_required',
    note: 'Open RN instructor demonstration published 2023-01-14; publisher description states CC BY 4.0 and provides attribution. Review the full video for adult ward/RN applicability, anatomy/device inclusivity, output measurement, captions and local policy before use; retain attribution and verify all third-party elements.'
  }
);

 
videoResourceCandidates.push(
  {
    id: 'west-london-nhs-bvm-demonstration-a016',
    title: 'Airway Management and Bag-Valve-Mask (BVM) Ventilation',
    publisher: 'West London NHS Trust',
    url: 'https://www.youtube.com/watch?v=de65nl3xMKQ',
    procedureId: 'A-016', track: 'Advanced',
    population: 'Healthcare staff; adult airway and BVM demonstration; exact patient/manikin context requires full review',
    status: 'editorial_review_required',
    note: 'Published 2026-08-04. Public description identifies a practical healthcare-staff training video covering airway opening, jaw thrust, suction and BVM seal/ventilation; chapter list identifies BVM technique at 02:23. Strong practical candidate from an NHS provider. Full footage, adult applicability, one- versus two-person method, ventilation context (pulse versus cardiac arrest), device setup, oxygen/filter configuration, rate/volume, complications, captions and reuse rights require clinical review. External link only.'
  },
  
  {
    id: 'registerednurserern-hand-hygiene-b001',
    title: 'Hand Hygiene for Healthcare Workers — Soap and Water Technique',
    publisher: 'RegisteredNurseRN',
    url: 'https://www.youtube.com/watch?v=G5-Rp-6FMCQ',
    embedUrl: 'https://www.youtube.com/embed/G5-Rp-6FMCQ',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-001',
    track: 'Basic',
    population: 'Nursing learners; practical skills demonstration; adult applicability requires local review',
    status: 'editorial_review_required',
    note: 'Demonstrates hand washing with soap and water. It does not replace alcohol-based hand-rub technique where indicated; follow current facility hand-hygiene policy and the WHO moments/sequence adopted locally. Review the full video and captions before using it as a competency resource.'
  },
  {
    id: 'registerednurserern-ppe-donning-doffing-b002',
    title: 'PPE Training Video: Donning and Doffing PPE Nursing Skill',
    publisher: 'RegisteredNurseRN',
    url: 'https://www.youtube.com/watch?v=iwvnA_b9Q8Y',
    embedUrl: 'https://www.youtube.com/embed/iwvnA_b9Q8Y',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-002',
    track: 'Basic',
    population: 'Nursing learners; practical skills demonstration; adult applicability requires local review',
    status: 'editorial_review_required',
    note: 'Practical demonstration of one PPE donning sequence and related hand hygiene. PPE selection and sequence depend on the task, transmission precautions and facility policy; do not treat this as a universal ensemble or sequence. Review against the local PPE matrix.'
  },
  {
    id: 'registerednurserern-ppe-donning-doffing-b003',
    title: 'PPE Training Video: Donning and Doffing PPE Nursing Skill',
    publisher: 'RegisteredNurseRN',
    url: 'https://www.youtube.com/watch?v=iwvnA_b9Q8Y',
    embedUrl: 'https://www.youtube.com/embed/iwvnA_b9Q8Y',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-003',
    track: 'Basic',
    population: 'Nursing learners; practical skills demonstration; adult applicability requires local review',
    status: 'editorial_review_required',
    note: 'Practical demonstration of one PPE removal sequence and related hand hygiene. Doffing sequence, clean/contaminated zones and observer requirements are facility- and ensemble-specific; follow the current local protocol.'
  },
  {
    id: 'registerednurserern-vital-signs-b008',
    title: 'Vital Signs Nursing: Respiratory Rate, Pulse, Blood Pressure, Temperature, Pain, Oxygen',
    publisher: 'RegisteredNurseRN',
    url: 'https://www.youtube.com/watch?v=gUWJ-6nL5-8',
    embedUrl: 'https://www.youtube.com/embed/gUWJ-6nL5-8',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-008',
    track: 'Basic',
    population: 'Nursing learners; practical skills demonstration; adult applicability requires local review',
    status: 'editorial_review_required',
    note: 'Broad practical vital-signs demonstration includes temperature measurement. Use only the relevant segment and the exact thermometer/device instructions; route, site and measurement method are device- and patient-specific.'
  },
  {
    id: 'registerednurserern-vital-signs-b009',
    title: 'Vital Signs Nursing: Respiratory Rate, Pulse, Blood Pressure, Temperature, Pain, Oxygen',
    publisher: 'RegisteredNurseRN',
    url: 'https://www.youtube.com/watch?v=gUWJ-6nL5-8',
    embedUrl: 'https://www.youtube.com/embed/gUWJ-6nL5-8',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-009',
    track: 'Basic',
    population: 'Nursing learners; practical skills demonstration; adult applicability requires local review',
    status: 'editorial_review_required',
    note: 'Broad practical vital-signs demonstration includes pulse assessment. Use only the relevant segment; pulse site, duration, rhythm assessment and escalation must follow local clinical standards.'
  },
  {
    id: 'registerednurserern-respiratory-rate-b010',
    title: 'Vital Signs Nursing: Respiratory Rate, Pulse, Blood Pressure, Temperature, Pain, Oxygen',
    publisher: 'RegisteredNurseRN',
    url: 'https://www.youtube.com/watch?v=gUWJ-6nL5-8',
    embedUrl: 'https://www.youtube.com/embed/gUWJ-6nL5-8',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-010',
    track: 'Basic',
    population: 'Nursing learners; practical skills demonstration; adult applicability requires local review',
    status: 'editorial_review_required',
    note: 'Broad practical vital-signs demonstration includes respiratory-rate assessment. Review the respiratory-rate segment for unobtrusive counting, rate, rhythm, depth and work of breathing; follow local observation and escalation policy.'
  },
  {
    id: 'registerednurserern-vital-signs-b012',
    title: 'Vital Signs Nursing: Respiratory Rate, Pulse, Blood Pressure, Temperature, Pain, Oxygen',
    publisher: 'RegisteredNurseRN',
    url: 'https://www.youtube.com/watch?v=gUWJ-6nL5-8',
    embedUrl: 'https://www.youtube.com/embed/gUWJ-6nL5-8',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-012',
    track: 'Basic',
    population: 'Nursing learners; practical skills demonstration; adult applicability requires local review',
    status: 'editorial_review_required',
    note: 'Broad practical vital-signs demonstration includes pulse-oximetry assessment. Use the relevant segment only; device limitations, perfusion, signal quality and oxygen-therapy context require local guidance.'
  },
  {
    id: 'registerednurserern-manual-bp-b011',
    title: 'How to Check Blood Pressure Manually',
    publisher: 'RegisteredNurseRN',
    url: 'https://www.youtube.com/watch?v=UGOoeqSo_ws',
    embedUrl: 'https://www.youtube.com/embed/UGOoeqSo_ws',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-011',
    track: 'Basic',
    population: 'Nursing learners; practical skills demonstration; adult applicability requires local review',
    status: 'editorial_review_required',
    note: 'Hands-on manual blood-pressure measurement demonstration. Confirm cuff sizing, positioning, device validation, patient preparation and recording against the current facility measurement standard; do not use the video as a source of treatment thresholds.'
  },
  {
    id: 'wistech-openrn-catheter-care-b024',
    title: 'Catheter Care — Nursing Skills Demonstration',
    publisher: 'WisTech Open / Chippewa Valley Technical College — Open RN',
    url: 'https://www.youtube.com/watch?v=pIM5rRt9s-w',
    embedUrl: 'https://www.youtube.com/embed/pIM5rRt9s-w',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-024',
    track: 'Basic',
    population: 'Nursing learners; practical skills demonstration; adult applicability requires local review',
    status: 'editorial_review_required',
    note: 'Instructor demonstration of routine catheter care. Review closed-system maintenance, meatal hygiene, securement, bag position, emptying and local CAUTI-prevention policy; do not generalize insertion, irrigation or troubleshooting techniques from this resource.'
  },
  {
    id: 'registerednurserern-im-injection-b056',
    title: 'Intradermal, Subcutaneous, and Intramuscular Injections — Clinical Nursing Skills',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=mHeETNVXeoY',
    embedUrl: 'https://www.youtube.com/embed/mHeETNVXeoY',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-056',
    track: 'Basic',
    population: 'Nursing learners; practical skills demonstration; adult applicability requires local review',
    status: 'editorial_review_required',
    note: 'Combined injection-skills demonstration includes intramuscular injection. Use only the IM segment and verify site selection, needle/device, volume, product instructions and local medication policy; do not generalize the technique to vaccines, depot medicines or specialist preparations.'
  },
  {
    id: 'openrn-ng-insertion-a036',
    title: 'Nursing Skills Demonstrations: Inserting a Nasogastric Tube',
    publisher: 'WisTech Open / Chippewa Valley Technical College — Open RN',
    url: 'https://www.youtube.com/watch?v=_QA5lpxdbBQ',
    embedUrl: 'https://www.youtube.com/embed/_QA5lpxdbBQ',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'A-036',
    track: 'Advanced',
    population: 'Nursing learners; practical skills demonstration; adult applicability requires local review',
    status: 'editorial_review_required',
    note: 'Instructor demonstration of adult nasogastric tube insertion. Review the complete video against current local scope, contraindications, insertion method and mandatory placement-verification policy. Never use auscultation/air insufflation alone to confirm tube position; follow the locally approved confirmation pathway.'
  },
  { id: 'acm-academy-pefr-osce-b048', title: 'OSCE Training — Peak Expiratory Flow Rate (PEFR)', publisher: 'ACM Academy Newcastle UK', url: 'https://www.youtube.com/watch?v=g7ksMVCH6x8', embedUrl: 'https://www.youtube.com/embed/g7ksMVCH6x8', embedVerified: true, embedCheckedAt: '2026-12-19', procedureId: 'B-048', track: 'Basic', population: 'Adult nursing OSCE demonstration; simulated adult patient', status: 'editorial_review_required', note: 'Published 2024-06-16; 9:31. Firecrawl confirmed the public embed endpoint (HTTP 200) and reviewed the English transcript on 2026-12-19. The nurse-led OSCE demonstration includes patient identity/consent, hand hygiene, explanation, three peak-flow attempts and documentation. Review exact meter instructions, repeat method and local action-plan pathway; do not copy thresholds or universal reference values. Technical embedding does not grant reuse rights or establish clinical approval.' },
  { id: 'american-lung-association-peak-flow-b048', title: 'How to Use a Peak Flow Meter', publisher: 'American Lung Association', url: 'https://www.youtube.com/watch?v=6NBeSbiqeOo', embedUrl: 'https://www.youtube.com/embed/6NBeSbiqeOo', embedVerified: true, embedCheckedAt: '2026-12-19', procedureId: 'B-048', track: 'Basic', population: 'Patient-facing adult peak-flow meter technique; supplementary patient teaching only', status: 'editorial_review_required', note: 'Published 2022-10-04; 1:31. Firecrawl confirmed the public embed endpoint (HTTP 200) and reviewed the English transcript on 2026-12-19. Clear patient-facing device technique and recording demonstration; use only as a supplementary teach-back aid, not as a complete nurse-performed assessment competency. Follow the exact meter IFU and individualized action plan; no universal thresholds. Technical embedding does not grant reuse rights.' },
);

videoResourceCandidates.push(
  {
    id: 'miris-sputum-specimen-b050',
    title: 'Intermediate Nursing Skills: Collecting a Sputum Specimen',
    publisher: 'MIRIS MedEd',
    url: 'https://www.youtube.com/watch?v=-89duOApoZo',
    embedUrl: 'https://www.youtube.com/embed/-89duOApoZo',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-050',
    track: 'Basic',
    population: 'Adult sputum specimen collection; nursing intermediate skills demonstration',
    status: 'editorial_review_required',
    note: 'Public 4:16 hands-on nursing skills demonstration uploaded 2026-11-28. Transcript covers patient preparation, positioning, deep-cough specimen collection, avoiding saliva contamination, labelling and transport. Confirm local laboratory container, volume, timing, infection-control precautions and transport requirements; TB/isolation precautions are patient- and jurisdiction-specific. Firecrawl confirmed the public embed endpoint returned HTTP 200 on 2026-12-19. Technical embedding does not grant reuse rights or establish clinical approval.'
  },
  {
    id: 'nursingcom-colostomy-pouch-change-b068',
    title: 'Stoma Care: Changing a Colostomy Bag Step by Step',
    publisher: 'NURSING.com',
    url: 'https://www.youtube.com/watch?v=_K4phsNsy5U',
    embedUrl: 'https://www.youtube.com/embed/_K4phsNsy5U',
    embedVerified: true,
    embedCheckedAt: '2026-12-19',
    procedureId: 'B-068',
    track: 'Basic',
    population: 'Adult colostomy pouch change and stoma assessment; nursing skills demonstration',
    status: 'editorial_review_required',
    note: 'Public 3:22 hands-on nursing skills demonstration uploaded 2021-10-27. Video sections include stoma assessment, cleaning, inspection, measuring/cutting the barrier, applying/sealing the pouch and documentation. The video demonstrates a colostomy system only; do not generalize to ileostomy or urostomy. Its stated change interval is not universal: follow the patient-specific plan and exact pouch-system instructions. Firecrawl confirmed the public embed endpoint returned HTTP 200 on 2026-12-19. Technical embedding does not grant reuse rights or establish clinical approval.'
  }
);



// External video links imported from the user's Component Task RGN procedure library.
videoResourceCandidates.push(...[
  {
    "id": "component-task-rgn-001",
    "title": "IMMEDIATE POST OPERATIVE CARE OF A PATIENT — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=2WT8z8KsHJo",
    "embedVerified": false,
    "procedureId": "B-069",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-010",
    "title": "Documentation and Recording of Patient Care — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=-taPZmUCbbs",
    "embedVerified": false,
    "procedureId": "B-070",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-011",
    "title": "EDUCATING A PATIENT ON MEDICATION PRIOR TO DISCHARGE — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=QU7vFB7IGdk",
    "embedVerified": false,
    "procedureId": "B-071",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-012",
    "title": "EXPLANATION OF PROCEDURE TO PATIENT/CLIENT AND FAMILY — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=eNIbpEAVk4g",
    "embedVerified": false,
    "procedureId": "B-072",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-021",
    "title": "PRE-OPERATIVE PREPARATION OF A PATIENT — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=oKFokcxPuwI",
    "embedVerified": false,
    "procedureId": "B-075",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-022",
    "title": "TEPID SPONGING — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=qZN4_9gRecc",
    "embedVerified": false,
    "procedureId": "B-076",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-027",
    "title": "TRANSFER-OUT (TRANS-OUT) — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://vimeo.com/691787237",
    "embedVerified": false,
    "procedureId": "B-079",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-028",
    "title": "CARE OF THE HANDS AND FEET — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=QUGwjC1ZxIA",
    "embedVerified": false,
    "procedureId": "B-080",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-030",
    "title": "EDUCATION ON CONDITION AND ITS MANAGEMENT — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=Lh0vnRTA6OI",
    "embedVerified": false,
    "procedureId": "B-081",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-031",
    "title": "ADMISSION OF A PATIENT — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=s-LBEmMBUvU",
    "embedVerified": false,
    "procedureId": "B-082",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-032",
    "title": "SIMPLE UNOCCUPIED BED — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=K0c9fSd46JA",
    "embedVerified": false,
    "procedureId": "B-083",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-033",
    "title": "SIMPLE OCCUPIED BED — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=AN9pvC499P4",
    "embedVerified": false,
    "procedureId": "B-084",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-034",
    "title": "ADMISSION BED — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=A-gC3C7uf_s",
    "embedVerified": false,
    "procedureId": "B-085",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-035",
    "title": "CARDIAC BED — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=AdkoFiFrz7o",
    "embedVerified": false,
    "procedureId": "B-086",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-036",
    "title": "OPERATION BED — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=jtXvhgaV08M",
    "embedVerified": false,
    "procedureId": "B-087",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-043",
    "title": "ADMINISTRATION OF INTRAVENOUS MEDICATION (AMPOULE/VIAL RECONSTITUTION) — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=JIYagnD_kk8",
    "embedVerified": false,
    "procedureId": "A-045",
    "track": "Advanced",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-047",
    "title": "ADMINISTRATION OF INTRADERMAL MEDICATION — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=DECJaBf2PtE",
    "embedVerified": false,
    "procedureId": "B-089",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-051",
    "title": "ADMINISTRATION OF RECTAL MEDICATION — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=hLDyZ4QW9Fo",
    "embedVerified": false,
    "procedureId": "B-090",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-053",
    "title": "ADMINISTRATION OF VAGINAL MEDICATION — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=8Ci0rv5dLR4",
    "embedVerified": false,
    "procedureId": "B-091",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-056",
    "title": "COLLECTING A URINE SPECIMEN FROM A RETENTION CATHETER — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=48M_CwJE7Z0",
    "embedVerified": false,
    "procedureId": "B-092",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-057",
    "title": "COLLECTION OF 24-HOURS OF URINE — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=HjF-9n0FOrw",
    "embedVerified": false,
    "procedureId": "B-093",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-059",
    "title": "DRESSING OF COMPLICATED WOUND (WITH ASSISTANT) — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=yfcti9Rjtfg",
    "embedVerified": false,
    "procedureId": "B-094",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-060",
    "title": "TAKING A WOUND SWAB — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=yfcti9Rjtfg",
    "embedVerified": false,
    "procedureId": "B-095",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-062",
    "title": "PROCESSING INSTRUMENTS AFTER USE — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=kaFyqMJUtks",
    "embedVerified": false,
    "procedureId": "B-096",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-070",
    "title": "INSTILLATION OF NASAL DROPS — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=ghUzhaAMv0o",
    "embedVerified": false,
    "procedureId": "B-098",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-073",
    "title": "REMOVAL OF DRAINAGE TUBE — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=KMi_PB2Ywkg",
    "embedVerified": false,
    "procedureId": "B-099",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-074",
    "title": "PARENTERAL NUTRITION (PN) — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=NoKybw2Crak",
    "embedVerified": false,
    "procedureId": "A-046",
    "track": "Advanced",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-078",
    "title": "Preparation and nursing care before, during and after lumbar puncture — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=NVAGiTtOZFg",
    "embedVerified": false,
    "procedureId": "A-047",
    "track": "Advanced",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  },
  {
    "id": "component-task-rgn-004",
    "title": "Changing bottom bed linen with a patient in bed — RGN practical demonstration",
    "publisher": "Component Task RGN procedure library",
    "url": "https://www.youtube.com/watch?v=_ccfMLFNedQ",
    "embedVerified": false,
    "procedureId": "B-100",
    "track": "Basic",
    "population": "RGN nursing procedure demonstration",
    "status": "editorial_review_required",
    "note": "Imported from the user's Component Task RGN procedure library. Verify the skill match and currency before clinical use."
  }
]);

 
// Vimeo resources added for an in-app embedding trial at the user's request.
// Use Vimeo's official player only: do not download, copy, or re-host the videos.
// embedAttempt enables the player trial but deliberately does NOT claim technical
// verification, a reuse licence, clinical approval, or permission to bypass owner settings.
videoResourceCandidates.push(...[
  {
    id: 'vimeo-catheter-care-b024',
    title: 'Perineal and Indwelling Urinary Catheter Care',
    publisher: 'Vimeo video publisher',
    url: 'https://vimeo.com/802759372',
    embedUrl: 'https://player.vimeo.com/video/802759372',
    embedAttempt: true,
    procedureId: 'B-024',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'platform_embed_only_no_rehosting',
    note: 'Added for an in-app Vimeo player trial. The owner may restrict embedding or playback by domain/account. Use only the official Vimeo player; do not download, copy or re-host. Embedding does not establish a licence to reproduce the video, clinical approval, or permission to bypass owner settings. Check the publisher attribution and video availability in Nursepro.'
  },
  {
    id: 'vimeo-wound-assessment-b034',
    title: 'Fundamentals of Wound Care',
    publisher: 'Vimeo video publisher',
    url: 'https://vimeo.com/1105532873',
    embedUrl: 'https://player.vimeo.com/video/1105532873',
    embedAttempt: true,
    procedureId: 'B-034',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'platform_embed_only_no_rehosting',
    note: 'Added for an in-app Vimeo player trial. The owner may restrict embedding or playback by domain/account. Use only the official Vimeo player; do not download, copy or re-host. Embedding does not establish a licence to reproduce the video, clinical approval, or permission to bypass owner settings. Check the publisher attribution and video availability in Nursepro.'
  },
  {
    id: 'vimeo-iv-cannulation-a001',
    title: 'IV Catheter Insertion',
    publisher: 'Vimeo video publisher',
    url: 'https://vimeo.com/10504779',
    embedUrl: 'https://player.vimeo.com/video/10504779',
    embedAttempt: true,
    procedureId: 'B-115',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'platform_embed_only_no_rehosting',
    note: 'Added for an in-app Vimeo player trial. The owner may restrict embedding or playback by domain/account. Use only the official Vimeo player; do not download, copy or re-host. Embedding does not establish a licence to reproduce the video, clinical approval, or permission to bypass owner settings. Check the publisher attribution and video availability in Nursepro.'
  },
  {
    id: 'vimeo-arterial-line-setup-a006',
    title: 'Preparing Arterial Line Tubing',
    publisher: 'Nova Scotia Health',
    url: 'https://vimeo.com/179453235',
    embedUrl: 'https://player.vimeo.com/video/179453235',
    embedAttempt: true,
    procedureId: 'A-006',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'platform_embed_only_no_rehosting',
    note: 'Added for an in-app Vimeo player trial. The owner may restrict embedding or playback by domain/account. Use only the official Vimeo player; do not download, copy or re-host. This is a focused setup resource, not a complete arterial-line nursing-management guide. Embedding does not establish a reuse licence or clinical approval.'
  },
  {
    id: 'vimeo-arterial-line-zeroing-a006',
    title: 'Arterial Line Zeroing and Calibration',
    publisher: 'Nova Scotia Health',
    url: 'https://vimeo.com/179453692',
    embedUrl: 'https://player.vimeo.com/video/179453692',
    embedAttempt: true,
    procedureId: 'A-006',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'platform_embed_only_no_rehosting',
    note: 'Added for an in-app Vimeo player trial. The owner may restrict embedding or playback by domain/account. Use only the official Vimeo player; do not download, copy or re-host. This is a focused zeroing/calibration resource, not a complete arterial-line nursing-management guide. Embedding does not establish a reuse licence or clinical approval.'
  },
  {
    id: 'vimeo-tracheostomy-care-a021',
    title: 'Basic Tracheostomy Site and Tube Care',
    publisher: 'Spaulding Rehabilitation Hospital',
    url: 'https://vimeo.com/89713197',
    embedUrl: 'https://player.vimeo.com/video/89713197',
    embedAttempt: true,
    procedureId: 'A-021',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'platform_embed_only_no_rehosting',
    note: 'Added for an in-app Vimeo player trial. The owner may restrict embedding or playback by domain/account. Use only the official Vimeo player; do not download, copy or re-host. Confirm the full video scope, patient population, suctioning content, local protocol and publisher attribution. Embedding does not establish a reuse licence or clinical approval.'
  },
  {
    id: 'vimeo-male-foley-insertion-a033',
    title: 'Male Foley Catheter Insertion',
    publisher: 'Vimeo video publisher',
    url: 'https://vimeo.com/1030158966',
    embedUrl: 'https://player.vimeo.com/video/1030158966',
    embedAttempt: true,
    procedureId: 'B-122',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'platform_embed_only_no_rehosting',
    note: 'Added for an in-app Vimeo player trial. The owner may restrict embedding or playback by domain/account. Use only the official Vimeo player; do not download, copy or re-host. Confirm the demonstration, patient/simulation context, aseptic technique, indications and local scope. Embedding does not establish a reuse licence or clinical approval.'
  },
  {
    id: 'vimeo-chest-drain-bottle-setup-a041',
    title: 'Rocket Medical Chest Drain Bottle Setup',
    publisher: 'Rocket Medical',
    url: 'https://vimeo.com/651932513',
    embedUrl: 'https://player.vimeo.com/video/651932513',
    embedAttempt: true,
    procedureId: 'A-041',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'platform_embed_only_no_rehosting',
    note: 'Added for an in-app Vimeo player trial. The owner may restrict embedding or playback by domain/account. Use only the official Vimeo player; do not download, copy or re-host. This is a manufacturer-specific bottle setup demonstration, not a complete chest-drain nursing-management guide. Follow the exact device instructions and local protocol. Embedding does not establish a reuse licence or clinical approval.'
  },

  {
    id: 'vimeo-aseptic-urinary-catheter-insertion-a033',
    title: 'Aseptic Techniques: Insertion of Urinary Catheter',
    publisher: 'NHS Education for Scotland (NES)',
    url: 'https://vimeo.com/434716317',
    embedUrl: 'https://player.vimeo.com/video/434716317',
    embedAttempt: true,
    procedureId: 'B-122',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'platform_embed_only_no_rehosting',
    note: 'NES demonstration of aseptic urinary catheter insertion. Vimeo metadata reports public viewing and public embedding; no reuse licence is declared. Use the official Vimeo player only; do not download, copy or re-host. Review the complete demonstration for adult patient context, catheter type, anatomy, aseptic field, local scope and policy before treating it as a learning reference.'
  },
  {
    id: 'vimeo-iv-cannula-antt-a001',
    title: 'Insertion of an IV Cannula: Aseptic Non-Touch Technique',
    publisher: 'Videos Improving Care',
    url: 'https://vimeo.com/188140164',
    embedUrl: 'https://player.vimeo.com/video/188140164',
    embedAttempt: true,
    procedureId: 'B-115',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'platform_embed_only_no_rehosting',
    note: 'Two-scenario demonstration contrasting ANTT breaches with a correct IV cannulation technique. Vimeo metadata reports public embedding and a BY-NC-ND licence; do not modify, adapt, download or re-host. Use the official Vimeo player only. Review the complete second scenario, patient context, device, local ANTT policy and clinical currency before use.'
  },
  {
    id: 'vimeo-iv-push-training-a011',
    title: 'IV Push Method Training Video',
    publisher: 'Amerita',
    url: 'https://vimeo.com/727180396',
    embedUrl: 'https://player.vimeo.com/video/727180396',
    embedAttempt: true,
    procedureId: 'A-011',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'platform_embed_only_no_rehosting',
    note: 'Focused home-infusion patient/caregiver demonstration of IV push using a prefilled medication syringe, not a complete hospital nursing IV medication-administration competency. Vimeo metadata reports public embedding; no reuse licence is declared. Use the official player only. Do not transfer its drug handling, timing, flush sequence or product-specific steps into general practice without checking the exact medication, device IFU and local policy.'
  },
  {
    id: 'vimeo-12-lead-ecg-placement-b049',
    title: '12-Lead ECG Placement Demonstration',
    publisher: 'Lucas Grull',
    url: 'https://vimeo.com/266672946',
    embedUrl: 'https://player.vimeo.com/video/266672946',
    embedAttempt: true,
    procedureId: 'B-049',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'platform_embed_only_no_rehosting',
    note: 'Short practical 12-lead electrode-placement demonstration. Vimeo metadata reports public viewing and embedding, but no reuse licence or captions are declared. Use the official Vimeo player only. Review electrode landmarks, patient positioning, skin preparation, privacy, artefact checks and local ECG acquisition standards before use.'
  },
  {
    id: 'vimeo-fukuda-12-lead-ecg-b049',
    title: 'How to Perform a 12-Lead ECG on Fukuda DS-8007',
    publisher: 'Fukuda Denshi USA',
    url: 'https://vimeo.com/659744891',
    embedUrl: 'https://player.vimeo.com/video/659744891',
    embedAttempt: true,
    procedureId: 'B-049',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'platform_embed_only_no_rehosting',
    note: 'Manufacturer demonstration for the Fukuda DS-8007 ECG system. Vimeo metadata reports public embedding and a CC BY licence; retain attribution and do not imply endorsement. The controls and workflow are model-specific, so use only as a supplementary example and follow the exact ECG machine IFU used at the facility.'
  },
  {
    id: 'vimeo-gentac-transparent-wound-dressing-b035',
    title: 'Gentac Transparent Wound Dressing Application',
    publisher: 'Medline',
    url: 'https://vimeo.com/479968118',
    embedUrl: 'https://player.vimeo.com/video/479968118',
    embedAttempt: true,
    procedureId: 'B-035',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'platform_embed_only_no_rehosting',
    note: 'Medline product-specific demonstration for transparent film dressing on partial/full-thickness wounds with minimal drainage and skin tears. Captions are available. This is not a complete general wound dressing procedure; follow the exact dressing IFU, wound assessment and local policy. Vimeo metadata reports public embedding but no reuse licence. Use the official player only.'
  },
]);

 
// External-only video leads found during the December 2026 procedure catalogue audit.
// These links open at their original publisher; they are not copied, re-hosted or
// represented as clinically approved. Use the publisher's current instructions and
// local policy when reviewing any demonstration.
videoResourceCandidates.push(...[
  {
    id: 'stanford-abi-b101',
    title: 'Ankle Brachial Index (ABI) Test: How to Perform',
    publisher: 'Stanford Medicine 25',
    url: 'https://www.youtube.com/watch?v=KnJDrmfIXGw',
    embedUrl: 'https://www.youtube.com/embed/KnJDrmfIXGw',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'B-101',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Bedside ABI demonstration using a handheld Doppler and blood pressure cuff. Open the original Stanford Medicine 25 video; clinical use requires local assessment standards.'
  },
  {
    id: 'doctor-odonovan-ear-washout-b103',
    title: 'How to Perform an Ear Washout (Irrigation)',
    publisher: 'Doctor O’Donovan',
    url: 'https://www.youtube.com/watch?v=4NDW8lLYFpQ',
    embedUrl: 'https://www.youtube.com/embed/4NDW8lLYFpQ',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'B-103',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'ENT skills demonstration. Review contraindications, patient selection and local ear-irrigation policy before practice.'
  },
  {
    id: 'leveluprn-enema-b104',
    title: 'Enema Administration: Clinical Nursing Skills',
    publisher: 'Level Up RN',
    sourcePageUrl: 'https://leveluprn.com/blogs/clinical-nursing-skills/16-enema-administration',
    url: 'https://www.youtube.com/watch?v=8w-3h50E17Q',
    embedUrl: 'https://www.youtube.com/embed/8w-3h50E17Q',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'B-104',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Publisher page contains the enema administration video and supporting explanation. Access and playback may depend on publisher availability.'
  },
  {
    id: 'singhealth-mdi-b106',
    title: 'Metered Dose Inhaler Administration',
    publisher: 'SingHealth / Singapore National Asthma Programme',
    url: 'https://www.youtube.com/watch?v=0lJUu0Wn7Ak',
    embedUrl: 'https://www.youtube.com/embed/0lJUu0Wn7Ak',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'B-106',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Patient education video from the Singapore National Asthma Programme. Use the correct device instructions and patient-specific teaching plan.'
  },
  {
    id: 'ucsd-nasal-rinse-b107',
    title: 'Saline Nasal Rinse How To',
    publisher: 'UC San Diego Health',
    url: 'https://www.youtube.com/watch?v=dpPAfbPjjc0',
    embedUrl: 'https://www.youtube.com/embed/dpPAfbPjjc0',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'B-107',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Nurse practitioner-led patient education demonstration of saline nasal irrigation. Confirm appropriate solution preparation and safe-water guidance.'
  },
  
  
  
  {
    id: 'registerednurserern-ztrack-b113',
    title: 'Intramuscular Injection in Deltoid Muscle with Z-Track Technique',
    publisher: 'RegisteredNurseRN',
    url: 'https://www.youtube.com/watch?v=DBHnd3N-5Ns',
    embedUrl: 'https://www.youtube.com/embed/DBHnd3N-5Ns',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'B-113',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Practical Z-track intramuscular injection demonstration. Verify medication-specific instructions and current injection policy.'
  }
]);

videoResourceCandidates.push(...[
  {
    id: 'appskep-pressure-dressing-b109',
    title: 'Nursing Practice Video: Pressure Dressing Application',
    publisher: 'APPSKEP',
    url: 'https://www.youtube.com/watch?v=3IZbIs48FcU',
    embedVerified: false,
    procedureId: 'B-109',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Practical pressure-dressing demonstration. Check wound type, bleeding control priorities and local emergency wound-care protocol.'
  },
  
  {
    id: 'nursing-com-thoracentesis-a051',
    title: 'Nursing Care Plan: Thoracentesis Procedure',
    publisher: 'NURSING.com',
    url: 'https://player.vimeo.com/video/656354837?h=067f8dde68',
    embedUrl: 'https://player.vimeo.com/video/656354837?h=067f8dde68',
    embedVerified: false,
    procedureId: 'A-051',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Thoracentesis lesson page includes a procedure video preview and nursing care context. Full access may require an account; this is not a substitute for supervised procedural training.'
  },
  {
    id: 'vumc-paracentesis-a052',
    title: 'Paracentesis Procedure Video Guide',
    publisher: 'Vanderbilt University Medical Center',
    url: 'https://www.youtube.com/watch?v=pQSsb9705LE&t=160s',
    embedVerified: false,
    procedureId: 'A-052',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'VUMC Procedure Service video referenced by its residency handbook. The linked material demonstrates the procedure; nursing preparation, monitoring and post-procedure care remain governed by local policy.'
  },
  {
    id: 'ebmt-bone-marrow-aspiration-a053',
    title: 'How to Bone Marrow Aspirate and Trephine',
    publisher: 'European Society for Blood and Marrow Transplantation Nurses Group',
    url: 'https://www.youtube.com/watch?v=9VH9MqGXSSw',
    embedUrl: 'https://www.youtube.com/embed/9VH9MqGXSSw',
    embedVerified: false,
    procedureId: 'A-053',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Expert-led practical video page covering bone marrow aspiration and trephine biopsy, including patient preparation, pain management, sample handling and post-procedure care.'
  },
  {
    id: 'chest-tube-insertion-a054',
    title: 'Chest Tube Insertion Demonstration',
    publisher: 'Nursing skills laboratory teaching resource',
    url: 'https://youtu.be/ctLwNIeWWnI',
    embedVerified: false,
    procedureId: 'A-054',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'External chest-tube insertion teaching video referenced by a nursing skills laboratory manual. Use as a supplementary visual only; insertion is performed by an appropriately credentialed clinician.'
  }
]);


// Direct video matches recovered for procedure resources removed in the external-page audit.
// External destinations are actual YouTube/Vimeo players, direct MP4 assets, or a dedicated
// RCUK video lesson player page; no generic publisher information pages are linked.
videoResourceCandidates.push(...[
  {
    id: 'rcuk-casdemo-adult-als-a026',
    title: 'Cardiac Arrest Simulation Demonstration (CASDemo)',
    publisher: 'Resuscitation Council UK',
    url: 'https://lms.resus.org.uk/modules/m25-v2-als-algorithm/10346/m25/t15/content/m25_t15_005.htm',
    procedureId: 'A-026',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Dedicated video-player lesson page, not a general information page. It presents an adult ALS cardiac-arrest manikin simulation covering ABCDE assessment, arrest recognition, safe defibrillation, teamwork and leadership. The player is hosted by Resuscitation Council UK and could not be extracted as a direct YouTube/Vimeo URL, so this is an external-player fallback only. Content is from 2011 and must be checked against current resuscitation guidance before use.'
  },
  {
    id: 'intersurgical-igel-training-a017-direct',
    title: 'i-gel Supraglottic Airway: Training and Guidance',
    publisher: 'Intersurgical',
    url: 'https://www.youtube.com/watch?v=Z0962B8axAY',
    embedUrl: 'https://www.youtube.com/embed/Z0962B8axAY',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'A-017',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Direct official Intersurgical YouTube video demonstrating the i-gel supraglottic airway and device features. Device-specific training only; verify current manufacturer IFU, sizing, insertion technique, contraindications and local airway authorization.'
  },
  {
    id: 'glasgow-gcs-assessment-vimeo-b014',
    title: 'Glasgow Coma Scale: A Structured Approach to Assessment',
    publisher: 'Glasgow Coma Scale / Edinburgh Film Company',
    url: 'https://player.vimeo.com/video/103033497',
    embedUrl: 'https://player.vimeo.com/video/103033497',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'B-014',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Direct Vimeo player for the official Glasgow Coma Scale structured assessment video. Review the complete three-component assessment, stimulation sequence and documentation approach; report eye, verbal and motor components separately in line with current GCS guidance.'
  },
  {
    id: 'leveluprn-cvc-dressing-change-a003',
    title: 'Central Venous Catheter Dressing Change — Clinical Nursing Skills',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=XX7hhKuGS34',
    embedUrl: 'https://www.youtube.com/embed/XX7hhKuGS34',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'A-003',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Direct Level Up RN video showing CVC dressing preparation, removal, hand hygiene, sterile gloving, site antisepsis and dressing application. Review antiseptic contact/drying time, CHG patch use, dressing products, hub care and local central-line bundle before clinical use.'
  },
  {
    id: 'smith-nephew-renasys-foam-a040',
    title: 'RENASYS TOUCH: Negative Pressure Wound Therapy Foam Dressing Application',
    publisher: 'Smith+Nephew',
    url: 'https://www.youtube.com/watch?v=HSbaN0HkbQI',
    embedUrl: 'https://www.youtube.com/embed/HSbaN0HkbQI',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'A-040',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Direct Smith+Nephew manufacturer video showing RENASYS TOUCH foam dressing kit application and connection to the pump. Device-specific; follow current IFU, wound assessment, prescribed settings and local NPWT policy.'
  },
  {
    id: 'smith-nephew-renasys-gauze-a040',
    title: 'RENASYS TOUCH: Negative Pressure Wound Therapy Gauze Dressing Application',
    publisher: 'Smith+Nephew',
    url: 'https://www.youtube.com/watch?v=q6i3_gJpfmE',
    embedUrl: 'https://www.youtube.com/embed/q6i3_gJpfmE',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'A-040',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Direct Smith+Nephew manufacturer video showing RENASYS TOUCH gauze dressing kit application and pump connection. Device-specific; follow current IFU, wound assessment, prescribed settings and local NPWT policy.'
  },
  {
    id: 'geekymedics-blood-culture-a008',
    title: 'Blood Culture Collection — OSCE Guide',
    publisher: 'Geeky Medics',
    url: 'https://www.youtube.com/watch?v=SHx_P08m3_Y',
    embedUrl: 'https://www.youtube.com/embed/SHx_P08m3_Y',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'A-008',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Direct Geeky Medics video demonstrating blood culture collection, including preparation, site selection/cleaning, venepuncture, aerobic/anaerobic bottles and completion. Verify local bottle system, antiseptic, blood volume, order of draw and contamination-prevention policy.'
  },
  {
    id: 'fortis-fall-prevention-education-b043',
    title: 'Patient Fall Prevention Education',
    publisher: 'Fortis Hospital, Bannerghatta Road',
    url: 'https://www.youtube.com/watch?v=MFyZ_T-z6G4',
    embedUrl: 'https://www.youtube.com/embed/MFyZ_T-z6G4',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'B-043',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Direct Fortis Hospital patient-education video covering call-bell access, asking for assistance, footwear, lighting, grab bars and wet-floor awareness. This is a supplementary patient-education resource only; it is not a complete nursing falls-risk assessment, individualized intervention, documentation or reassessment demonstration.'
  },
  {
    id: 'stryker-lifepak15-cardioversion-a028-direct',
    title: 'LIFEPAK 15 — Synchronized Cardioversion',
    publisher: 'Stryker Emergency Care',
    url: 'https://www.stryker.com/content/dam/stryker/ems/videos/training-and-tutorials-products/lifepak-15-synchronized-cardioversion.mp4',
    procedureId: 'A-028',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Direct MP4 video hosted by Stryker\'s official site. Demonstrates synchronized cardioversion on the LIFEPAK 15 monitor/defibrillator. Device-specific training; follow current manufacturer instructions, clinical indications, team safety checks and local ACLS protocol. Opens in the external media player if the in-app player cannot handle the MP4.'
  },
  {
    id: 'stryker-lifepak15-pacing-a029-direct',
    title: 'LIFEPAK 15 — Noninvasive Pacing',
    publisher: 'Stryker Emergency Care',
    url: 'https://www.stryker.com/content/dam/stryker/ems/videos/training-and-tutorials-products/lifenet-15-noninvasive-pacing.mp4',
    procedureId: 'A-029',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Direct MP4 video hosted by Stryker\'s official site. Demonstrates noninvasive pacing on the LIFEPAK 15 monitor/defibrillator. Device-specific training; follow current manufacturer instructions, indications, capture confirmation, monitoring and local protocol. Opens in the external media player if the in-app player cannot handle the MP4.'
  },
  {
    id: 'stryker-lifepak15-ecg-a030-direct',
    title: 'LIFEPAK 15 — Monitoring the ECG',
    publisher: 'Stryker Emergency Care',
    url: 'https://www.stryker.com/content/dam/stryker/ems/videos/training-and-tutorials-products/lifepak-15-monitoring-the-ecg.mp4',
    procedureId: 'A-030',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Direct MP4 video hosted by Stryker\'s official site. Demonstrates ECG monitoring using the LIFEPAK 15. Device-specific; follow current manufacturer instructions and local ECG monitoring policy. Opens in the external media player if the in-app player cannot handle the MP4.'
  },
  {
    id: 'stryker-lifepak15-invasive-pressure-a031-direct',
    title: 'LIFEPAK 15 — Monitoring Invasive Pressure',
    publisher: 'Stryker Emergency Care',
    url: 'https://www.stryker.com/content/dam/stryker/ems/videos/training-and-tutorials-products/lifepak-15-monitoring-invasive-pressure.mp4',
    procedureId: 'A-031',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Direct MP4 video hosted by Stryker\'s official site. Demonstrates invasive pressure monitoring using the LIFEPAK 15. Device-specific; follow current manufacturer instructions, transducer setup/zeroing and local invasive pressure monitoring policy. Opens in the external media player if the in-app player cannot handle the MP4.'
  },
  {
    id: 'leveluprn-pitting-edema-b019',
    title: 'Pitting Edema: Assessment and Grading',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=4AIX7KTT4sE',
    embedUrl: 'https://www.youtube.com/embed/4AIX7KTT4sE',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'B-019',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Direct Level Up RN nursing assessment video explaining how to assess and document pitting edema, including the 1+ to 4+ grading scale. This is a short focused teaching clip, not a complete lower-limb vascular assessment; use the facility\'s documentation standard.'
  }
]);


// Direct YouTube resources found for discharge and practical component-task procedures.
videoResourceCandidates.push(...[
  {
    id: 'nursing-hospital-discharge-b074',
    title: 'Hospital Admission and Discharge Procedure: Nursing Responsibilities',
    publisher: 'SUBODH: Infinite Education',
    url: 'https://www.youtube.com/watch?v=pHyvzxyhoKo',
    embedUrl: 'https://www.youtube.com/embed/pHyvzxyhoKo',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'B-074',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Direct YouTube nursing-foundation lesson covering discharge types, nurse responsibilities, discharge procedure and documentation. It is a teaching lecture rather than a bedside role-play; compare details with current facility discharge policy and local Ghanaian workflow.'
  },
  {
    id: 'hanmak-patient-discharge-hmis-b074',
    title: 'How to Discharge a Patient: Seamless Transition',
    publisher: 'Hanmak Technologies',
    url: 'https://www.youtube.com/watch?v=W8PzNWedJj8',
    embedUrl: 'https://www.youtube.com/embed/W8PzNWedJj8',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'B-074',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Direct YouTube walkthrough of patient discharge documentation in the MedicentreV3 hospital information system, including discharge instructions, follow-up, medications and discharge summary. Software-specific supplementary demonstration, not a substitute for bedside nursing discharge steps.'
  },
  {
    id: 'pragueicu-cvc-sterile-trolley-b101',
    title: 'Scrub Up and Setting Up a Sterile Trolley for CVC Insertion',
    publisher: 'Michal Pazderník / Prague ICU',
    url: 'https://www.youtube.com/watch?v=Ib5CPcjr62I',
    embedUrl: 'https://www.youtube.com/embed/Ib5CPcjr62I',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'B-116',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Direct YouTube video specifically demonstrating scrub-up and sterile trolley setup for CVC insertion. Nursing role is preparation and assistance only unless separately credentialed; check the current local central-line bundle and exact catheter IFU.'
  },
  {
    id: 'kinetec-skin-traction-thomas-splint-a048',
    title: 'Applying Skin Traction for Thomas Splint',
    publisher: 'Kinetec Official with Oxford University Hospitals NHS Foundation Trust educator',
    url: 'https://www.youtube.com/watch?v=MkmH07CY_5c',
    embedUrl: 'https://www.youtube.com/embed/MkmH07CY_5c',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'A-055',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Direct Kinetec YouTube demonstration of skin traction application for a Thomas splint, presented with an Oxford University Hospitals educator. Application is restricted to staff trained and authorized for the device; follow the prescribed traction plan, IFU and neurovascular monitoring policy.'
  },
  {
    id: 'kinetec-thomas-splint-skin-traction-a048',
    title: 'Kinetec Thomas Splint and Skin Traction Application',
    publisher: 'Kinetec Official with Oxford University Hospitals NHS Foundation Trust educator',
    url: 'https://www.youtube.com/watch?v=7BEZTVqUBe0',
    embedUrl: 'https://www.youtube.com/embed/7BEZTVqUBe0',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'A-055',
    track: 'Advanced',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Direct Kinetec YouTube demonstration covering Thomas splint sizing/assembly and skin traction application. Device-specific teaching; use only with the prescribed plan and trained/authorized staff. Reassess distal neurovascular status and skin according to local protocol.'
  },
  {
    id: 'sam-medical-splinting-b102',
    title: 'SAM Splint Training: Arm Splint Demonstration',
    publisher: 'SAM Medical',
    url: 'https://www.youtube.com/watch?v=DPjiuDalBEI',
    embedUrl: 'https://www.youtube.com/embed/DPjiuDalBEI',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'B-117',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Direct video linked from SAM Medical\'s official splint-training page. Demonstrates SAM splint use; device-specific and not a universal plaster/backslab technique. Follow the SAM IFU, injury pathway and pre/post neurovascular checks.'
  },
  {
    id: 'bappi-mondol-dressing-trolley-b103',
    title: 'What\'s in a Surgery Ward Dressing Trolley? Dressing Trolley Items',
    publisher: 'Bappi Mondol',
    url: 'https://www.youtube.com/watch?v=g3bFmHDEVAk',
    embedUrl: 'https://www.youtube.com/embed/g3bFmHDEVAk',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'B-118',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Direct YouTube demonstration of dressing trolley contents and their purpose, including sterile/non-sterile supplies and preparation. Check all items against the prescribed wound plan and local infection-prevention policy.'
  },
  {
    id: 'leveluprn-intradermal-injection-b089',
    title: 'Intradermal, Subcutaneous, and Intramuscular Injections: Clinical Nursing Skills',
    publisher: 'Level Up RN',
    url: 'https://www.youtube.com/watch?v=mHeETNVXeoY',
    embedUrl: 'https://www.youtube.com/embed/mHeETNVXeoY',
    embedVerified: true,
    embedCheckedAt: '2026-12-21',
    procedureId: 'B-089',
    track: 'Basic',
    status: 'editorial_review_required',
    rightsStatus: 'external_link_only',
    note: 'Direct Level Up RN video demonstrating intradermal, subcutaneous and intramuscular injection techniques. For B-089, use only the intradermal section; medication, indication, dose, site, needle and local immunization/TB policy must be checked independently.'
  }
]);


// Defensive cleanup: sparse entries are not valid video candidates and can break consumers that inspect .id.
for (let index = videoResourceCandidates.length - 1; index >= 0; index -= 1) {
  if (!videoResourceCandidates[index]) videoResourceCandidates.splice(index, 1);
}
