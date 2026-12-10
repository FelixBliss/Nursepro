export const procedures = [
  { id:'hand-hygiene', title:'Hand hygiene', category:'Infection prevention', level:'Basic', duration:'3 min read', summary:'A structured learning resource for routine hand hygiene practice.', icon:'hand', status:'In clinical review' },
  { id:'vital-signs', title:'Vital signs assessment', category:'Patient assessment', level:'Basic', duration:'6 min read', summary:'An overview of the equipment and workflow used when assessing vital signs.', icon:'activity', status:'In clinical review' },
  { id:'wound-dressing', title:'Wound dressing', category:'Wound care', level:'Basic', duration:'8 min read', summary:'A learning pathway covering preparation, aseptic principles and documentation.', icon:'bandage', status:'In clinical review' },
  { id:'iv-cannulation', title:'Peripheral IV cannulation', category:'Vascular access', level:'Advanced', duration:'10 min read', summary:'A structured overview of peripheral vascular access learning.', icon:'syringe', status:'In clinical review' },
  { id:'urinary-catheter', title:'Urinary catheterisation', category:'Elimination care', level:'Advanced', duration:'9 min read', summary:'A learning resource for safe, appropriate catheterisation practice.', icon:'clipboard', status:'In clinical review' },
  { id:'im-injection', title:'Intramuscular injection', category:'Medication procedures', level:'Basic', duration:'7 min read', summary:'A procedure learning pathway with source and review metadata.', icon:'syringe', status:'In clinical review' },
  { id:'oxygen-therapy', title:'Oxygen therapy setup', category:'Respiratory care', level:'Advanced', duration:'8 min read', summary:'A practical learning resource for oxygen delivery equipment and monitoring.', icon:'activity', status:'In clinical review' },
  { id:'ecg', title:'12-lead ECG acquisition', category:'Cardiac assessment', level:'Advanced', duration:'8 min read', summary:'An overview of ECG preparation, acquisition and quality checks.', icon:'heart', status:'In clinical review' }
];

export const videoCollections = {
  Basic: [
    { id:'v-hand-hygiene', title:'Hand hygiene fundamentals', category:'Infection prevention', length:'Video resource', status:'Video source pending verification', description:'A verified teaching video will appear here once the publisher, rights and clinical relevance have been checked.', procedureId:'hand-hygiene' },
    { id:'v-vitals', title:'Vital signs assessment', category:'Patient assessment', length:'Video resource', status:'Video source pending verification', description:'This lesson slot is ready for an approved video resource.', procedureId:'vital-signs' },
    { id:'v-wound', title:'Wound dressing principles', category:'Wound care', length:'Video resource', status:'Video source pending verification', description:'A reviewed video will be connected to the matching procedure.', procedureId:'wound-dressing' }
  ],
  Advanced: [
    { id:'v-iv', title:'Peripheral IV cannulation', category:'Vascular access', length:'Video resource', status:'Video source pending verification', description:'This lesson slot is ready for an approved advanced video.', procedureId:'iv-cannulation' },
    { id:'v-ecg', title:'12-lead ECG acquisition', category:'Cardiac assessment', length:'Video resource', status:'Video source pending verification', description:'A verified video resource will be linked here.', procedureId:'ecg' }
  ]
};