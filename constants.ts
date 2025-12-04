import { PatientRecord, ABCData, THIData, CSIData, ASRSData } from './types';

// Helper to create initial ABC state (q1 to q57)
const initialABC: ABCData = {};
for (let i = 1; i <= 57; i++) {
  initialABC[`q${i}`] = false;
}

// Helper to create initial THI state (q1 to q25)
const initialTHI: THIData = {};
for (let i = 1; i <= 25; i++) {
  initialTHI[`q${i}`] = '0';
}

// Helper to create initial CSI state
const initialCSI: CSIData = {
  partA: {},
  partB: {}
};
for (let i = 1; i <= 25; i++) {
  initialCSI.partA[`q${i}`] = '0';
}
for (let i = 1; i <= 10; i++) {
  initialCSI.partB[`d${i}`] = { checked: false, year: '' };
}

// Helper to create initial ASRS state (q1 to q18)
const initialASRS: ASRSData = {};
for (let i = 1; i <= 18; i++) {
  initialASRS[`q${i}`] = '0';
}

export const INITIAL_RECORD: PatientRecord = {
  patientData: {
    name: '',
    age: '',
    sex: '',
    profession: '',
    contact: '',
    address: '',
    date: new Date().toISOString().split('T')[0],
    guardian: '',
  },
  anamnesis: {
    mainComplaint: '',
    hda: {
      onset: '',
      intensity: '',
      location: '',
      triggers: '',
      aggravating: '',
      relieving: '',
      associatedSymptoms: '',
      impact: '',
    },
    familyHistory: {
      hereditary: '',
      neurological: '',
      psychiatric: '',
      generalConditions: '',
      dementia: '',
    },
    lifestyle: {
      diet: '',
      exercise: '',
      sleepRoutine: '',
      alcohol: '',
      smoking: '',
      drugs: '',
      screenTime: '',
      workRoutine: '',
    },
    emotionalState: {
      mood: '',
      stress: '',
      anxiety: '',
      depression: '',
      trauma: '',
      social: '',
      familySupport: '',
    },
    cognitiveState: {
      memory: '',
      attention: '',
      organization: '',
      clarity: '',
      brainFog: '',
      decisionMaking: '',
    },
    sleep: {
      quality: '',
      hours: '',
      difficulty: false,
      awakenings: '',
      daytimeDrowsiness: false,
    },
  },
  pathologies: {
    diagnosis: '',
    clinicalFindings: '',
    hpp: {
      previousDiseases: { has: false, details: '' },
      chronicDiseases: { has: false, details: '' },
      hospitalizations: { has: false, details: '' },
      surgeries: { has: false, details: '' },
      accidents: { has: false, details: '' },
      allergies: { has: false, details: '' },
      currentMedications: { has: false, details: '' },
      implants: { has: false, details: '' },
    },
  },
  scales: {
    sleepScale: '',
    psqi: {
      q1: '', q2: '', q3: '', q4: '',
      q5a: '0', q5b: '0', q5c: '0', q5d: '0', q5e: '0',
      q5f: '0', q5g: '0', q5h: '0', q5i: '0', q5j: '0',
      q6: '0', q7: '0', q8: '0', q9: '0'
    },
    hamilton: {
      q1: '0', q2: '0', q3: '0', q4: '0', q5: '0',
      q6: '0', q7: '0', q8: '0', q9: '0', q10: '0',
      q11: '0', q12: '0', q13: '0', q14: '0'
    },
    hamiltonDepression: {
      q1: '0', q2: '0', q3: '0', q4: '0', q5: '0',
      q6: '0', q7: '0', q8: '0', q9: '0', q10: '0',
      q11: '0', q12: '0', q13: '0', q14: '0', q15: '0',
      q16: '0', q17: '0', q18: '0', q19: '0', q20: '0',
      q21: '0'
    },
    abc: initialABC,
    cdr: {
      memory: '0',
      orientation: '0',
      judgment: '0',
      community: '0',
      homeHobbies: '0',
      personalCare: '0'
    },
    thi: initialTHI,
    csi: initialCSI,
    asrs: initialASRS,
  },
  contraindications: {
    tdcs_tacs: {
      metalImplantsHead: false,
      auditoryProsthesis: false,
      epilepsy: false,
      recentTrauma: false,
      scalpWounds: false,
      pacemaker: false,
      brainTumors: false,
    },
    tvns: {
      arrhythmia: false,
      pacemaker: false,
      epilepsy: false,
      earInfection: false,
    },
    binaural: {
      auditoryHypersensitivity: false,
      dizziness: false,
      photosensitiveEpilepsy: false,
    },
    biofeedback: {
      severeArrhythmia: false,
      pacemaker: false,
    },
    neurofeedback: {
      uncontrolledEpilepsy: false,
      severePsychiatric: false,
    },
  },
  protocol: {
    techniques: [],
    objectives: '',
    parameters: {
      montage: '',
      intensity: '',
      duration: '',
      frequency: '',
    },
    schedule: {
      weekly: '',
      total: '',
    },
    notes: '',
  },
  evolutions: [],
  clinicalImpression: '',
};

export const TECHNIQUE_OPTIONS = [
  'tDCS',
  'tACS',
  'tVNS',
  'Binaural Beats',
  'Biofeedback VFC',
  'Neurofeedback',
];