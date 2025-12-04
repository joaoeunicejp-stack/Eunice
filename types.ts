export interface PatientData {
  name: string;
  age: string;
  sex: string;
  profession: string;
  contact: string;
  address: string;
  date: string;
  guardian: string;
}

export interface Anamnesis {
  mainComplaint: string; // Queixa principal
  
  // História da Doença Atual (HDA) - Retornou para Anamnese
  hda: {
    onset: string;
    intensity: string;
    location: string;
    triggers: string;
    aggravating: string;
    relieving: string;
    associatedSymptoms: string;
    impact: string;
  };

  // História Familiar
  familyHistory: {
    hereditary: string;
    neurological: string;
    psychiatric: string;
    generalConditions: string;
    dementia: string;
  };

  // Hábitos de Vida
  lifestyle: {
    diet: string;
    exercise: string;
    sleepRoutine: string;
    alcohol: string;
    smoking: string;
    drugs: string;
    screenTime: string;
    workRoutine: string;
  };

  // Estado Emocional
  emotionalState: {
    mood: string;
    stress: string;
    anxiety: string;
    depression: string;
    trauma: string;
    social: string;
    familySupport: string;
  };

  // Avaliação Cognitiva
  cognitiveState: {
    memory: string;
    attention: string;
    organization: string;
    clarity: string;
    brainFog: string;
    decisionMaking: string;
  };

  // Mantendo estrutura específica de sono para métricas/checkboxes obrigatórios
  sleep: {
    quality: string;
    hours: string;
    difficulty: boolean;
    awakenings: string;
    daytimeDrowsiness: boolean;
  };
}

export interface HPPItem {
  has: boolean;
  details: string;
}

export interface Pathologies {
  diagnosis: string;
  clinicalFindings: string;

  // História Patológica Pregressa (HPP) - Agora estruturada
  hpp: {
    previousDiseases: HPPItem;
    chronicDiseases: HPPItem;
    hospitalizations: HPPItem;
    surgeries: HPPItem;
    accidents: HPPItem;
    allergies: HPPItem;
    currentMedications: HPPItem;
    implants: HPPItem;
  };
}

export interface PSQIData {
  q1: string; // Horário de deitar
  q2: string; // Minutos para adormecer
  q3: string; // Horário de acordar
  q4: string; // Horas de sono
  q5a: string; // Dificuldade 30min
  q5b: string; // Acordar meio noite
  q5c: string; // Banheiro
  q5d: string; // Respirar
  q5e: string; // Tossir/Ressonar
  q5f: string; // Frio
  q5g: string; // Calor
  q5h: string; // Pesadelos
  q5i: string; // Dores
  q5j: string; // Outra razão
  q6: string; // Qualidade subjetiva
  q7: string; // Medicamentos
  q8: string; // Dificuldade manter acordado
  q9: string; // Entusiasmo
}

export interface HamiltonData {
  q1: string;
  q2: string;
  q3: string;
  q4: string;
  q5: string;
  q6: string;
  q7: string;
  q8: string;
  q9: string;
  q10: string;
  q11: string;
  q12: string;
  q13: string;
  q14: string;
}

export interface HamiltonDepressionData {
  q1: string; q2: string; q3: string; q4: string; q5: string;
  q6: string; q7: string; q8: string; q9: string; q10: string;
  q11: string; q12: string; q13: string; q14: string; q15: string;
  q16: string; q17: string; q18: string; q19: string; q20: string;
  q21: string;
}

export interface ABCData {
  [key: string]: boolean;
}

export interface CDRData {
  memory: string;
  orientation: string;
  judgment: string;
  community: string;
  homeHobbies: string;
  personalCare: string;
}

export interface THIData {
  [key: string]: string; // Stores '0', '2', or '4'
}

export interface CSIData {
  partA: { [key: string]: string }; // q1 to q25: '0' to '4'
  partB: { [key: string]: { checked: boolean, year: string } }; // d1 to d10
}

export interface ASRSData {
  [key: string]: string; // q1 to q18: '0' to '4'
}

export interface ScalesData {
  sleepScale: string; // Summary field
  psqi: PSQIData; // Detailed structured data
  anxietyScale?: string; // Summary field
  hamilton: HamiltonData; // Detailed structured data (Anxiety)
  depressionScale?: string; // Summary field
  hamiltonDepression: HamiltonDepressionData; // Detailed structured data (Depression)
  abcScale?: string; // Summary field
  abc: ABCData; // Detailed structured data (Autism Behavior Checklist)
  cdrScale?: string; // Summary field
  cdr: CDRData; // Detailed structured data (Clinical Dementia Rating)
  thiScale?: string; // Summary field for Tinnitus
  thi: THIData; // Detailed structured data for Tinnitus
  csiScale?: string; // Summary field for Central Sensitization
  csi: CSIData; // Detailed structured data for BP-CSI
  asrsScale?: string; // Summary field for ADHD
  asrs: ASRSData; // Detailed structured data for ASRS
  fibroScale?: string;
  centralSensitizationScale?: string; // Keeping for compatibility or manual entry if needed
  balanceScale?: string;
}

export interface Contraindications {
  tdcs_tacs: {
    metalImplantsHead: boolean;
    auditoryProsthesis: boolean;
    epilepsy: boolean;
    recentTrauma: boolean;
    scalpWounds: boolean;
    pacemaker: boolean;
    brainTumors: boolean;
  };
  tvns: {
    arrhythmia: boolean;
    pacemaker: boolean;
    epilepsy: boolean;
    earInfection: boolean;
  };
  binaural: {
    auditoryHypersensitivity: boolean;
    dizziness: boolean;
    photosensitiveEpilepsy: boolean;
  };
  biofeedback: {
    severeArrhythmia: boolean;
    pacemaker: boolean;
  };
  neurofeedback: {
    uncontrolledEpilepsy: boolean;
    severePsychiatric: boolean;
  };
}

export interface Protocol {
  techniques: string[];
  objectives: string;
  parameters: {
    montage: string;
    intensity: string;
    duration: string;
    frequency: string;
  };
  schedule: {
    weekly: string;
    total: string;
  };
  notes: string;
}

export interface Evolution {
  id: string;
  date: string;
  technique: string;
  parameters: string;
  response: string;
  adverseEffects: string;
  generalEvolution: string;
  adjustments: string;
  metrics: {
    pain: number; // 0-10
    mood: number; // 0-10
    sleep: number; // 0-10
  };
}

export interface PatientRecord {
  patientData: PatientData;
  anamnesis: Anamnesis;
  pathologies: Pathologies;
  scales: ScalesData;
  contraindications: Contraindications;
  protocol: Protocol;
  evolutions: Evolution[];
  clinicalImpression?: string;
}

export enum Section {
  PATIENT = 'Dados do Paciente',
  ANAMNESIS = 'Anamnese',
  PATHOLOGIES = 'Patologias',
  SCALES = 'Escalas',
  CONTRAINDICATIONS = 'Contraindicações',
  PROTOCOL = 'Protocolo',
  EVOLUTION = 'Evolução',
  IMPRESSION = 'Impressão Final',
}