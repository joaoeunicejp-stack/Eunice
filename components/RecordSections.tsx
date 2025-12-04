import React, { useState, useEffect } from 'react';
import { PatientRecord, Contraindications, Evolution, Protocol, PSQIData, HamiltonData, HamiltonDepressionData, ABCData, CDRData, THIData, CSIData, ASRSData, HPPItem } from '../types';
import { TECHNIQUE_OPTIONS } from '../constants';
import { Plus, Trash2, AlertTriangle, CheckCircle, Brain, Zap, Activity, History, Heart, Users, Coffee, FileText, Stethoscope, ChevronDown, ChevronUp, Calculator, Ear, Thermometer, Calendar, Clock, AlertOctagon, Lightbulb, TrendingUp } from 'lucide-react';

// --- Constants for Hamilton Anxiety Scale ---
const HAMILTON_QUESTIONS = [
  { id: 'q1', title: '1. Humor Ansioso', desc: 'Inquietação, temor do pior, apreensão, maus pressentimentos, irritabilidade.' },
  { id: 'q2', title: '2. Tensão', desc: 'Sensação de tensão, fadiga, sobressalto, choro fácil, tremores, sensação de cansaço, incapacidade de relaxar.' },
  { id: 'q3', title: '3. Medos', desc: 'Escuro, estranhos, ficar só, animais, trânsito, multidões, etc.' },
  { id: 'q4', title: '4. Insônia', desc: 'Dificuldade em adormecer, sono interrompido, insatisfatório, fadiga ao acordar, pesadelos.' },
  { id: 'q5', title: '5. Dificuldades Intelectuais', desc: 'Dificuldade de concentração, falhas de memória.' },
  { id: 'q6', title: '6. Humor Deprimido', desc: 'Perda de interesse, oscilação de humor, depressão, despertar precoce.' },
  { id: 'q7', title: '7. Somatizações Motoras', desc: 'Dores/rigidez muscular, contrações, ranger de dentes, voz insegura.' },
  { id: 'q8', title: '8. Somatizações Sensoriais', desc: 'Zumbidos, visão borrada, ondas de frio/calor, sensação de fraqueza, formigamento.' },
  { id: 'q9', title: '9. Sintomas Cardiovasculares', desc: 'Taquicardia, palpitações, dores no peito, sensação de desmaio.' },
  { id: 'q10', title: '10. Sintomas Respiratórios', desc: 'Pressão no peito, dispneia, suspiros, sensação de sufocação.' },
  { id: 'q11', title: '11. Sintomas Gastrintestinais', desc: 'Dificuldade de engolir, dor abdominal, queimação, náusea, vômitos, diarreia/constipação.' },
  { id: 'q12', title: '12. Sintomas Geniturinários', desc: 'Urgência micção, amenorreia, frigidez, ejaculação precoce, impotência, diminuição libido.' },
  { id: 'q13', title: '13. Sintomas Neurovegetativos', desc: 'Boca seca, palidez, ruborização, transpiração excessiva, tonturas, cefaleia tensional.' },
  { id: 'q14', title: '14. Comportamento na Entrevista', desc: 'Tenso, inquieto, agitação das mãos, tremores, face tensa, engolir saliva, suspiros, palidez/suor.' },
];

// --- Constants for Hamilton Depression Scale (HAM-D) ---
const HAM_D_QUESTIONS = [
  { id: 'q1', title: '1. Humor Deprimido', options: ['0. Ausente', '1. Relatado ao ser perguntado', '2. Relatado espontaneamente', '3. Comunica não verbalmente (choro, postura)', '4. Deduzido (paciente não verbal)'] },
  { id: 'q2', title: '2. Sentimentos de Culpa', options: ['0. Ausentes', '1. Auto-recriminação; decepcionou outros', '2. Ruminação sobre erros passados', '3. Doença é castigo. Delírio de culpa', '4. Alucinações visuais/auditivas acusatórias'] },
  { id: 'q3', title: '3. Suicídio', options: ['0. Ausente', '1. Sente que vida não vale a pena', '2. Desejaria estar morto', '3. Ideias ou gestos suicidas', '4. Tentativa de suicídio'] },
  { id: 'q4', title: '4. Insônia Inicial', options: ['0. Sem dificuldade', '1. Dificuldade ocasional (>30min)', '2. Dificuldade todas as noites'] },
  { id: 'q5', title: '5. Insônia Intermediária', options: ['0. Sem dificuldade', '1. Inquietude durante a noite', '2. Acorda à noite; sai da cama'] },
  { id: 'q6', title: '6. Insônia Tardia', options: ['0. Sem dificuldade', '1. Acorda de madrugada, volta a dormir', '2. Incapaz de voltar a dormir'] },
  { id: 'q7', title: '7. Trabalhos e Atividades', options: ['0. Sem dificuldade', '1. Sentimento de incapacidade/fadiga', '2. Perda de interesse/esforço necessário', '3. Queda de produtividade/tempo reduzido', '4. Parou de trabalhar por doença'] },
  { id: 'q8', title: '8. Retardo', options: ['0. Pensamento/fala normais', '1. Leve retardo na entrevista', '2. Retardo óbvio na entrevista', '3. Estupor completo'] },
  { id: 'q9', title: '9. Agitação', options: ['0. Nenhuma', '1. Brinca com mãos/cabelos', '2. Troce as mãos, rói unhas, puxa cabelos'] },
  { id: 'q10', title: '10. Ansiedade Psíquica', options: ['0. Sem ansiedade', '1. Tensão/irritabilidade subjetivas', '2. Preocupação com trivialidades', '3. Atitude apreensiva', '4. Medos expressos sem inquérito'] },
  { id: 'q11', title: '11. Ansiedade Somática', options: ['0. Ausente', '1. Leve', '2. Moderada', '3. Grave', '4. Incapacitante'] },
  { id: 'q12', title: '12. Sintomas Gastrointestinais', options: ['0. Nenhum', '1. Perda apetite/peso no abdome', '2. Dificuldade comer/exige laxativos'] },
  { id: 'q13', title: '13. Sintomas Somáticos Gerais', options: ['0. Nenhum', '1. Peso membros/dores/fadiga', '2. Sintoma bem caracterizado e nítido'] },
  { id: 'q14', title: '14. Sintomas Genitais', options: ['0. Ausentes', '1. Leves distúrbios', '2. Intensos'] },
  { id: 'q15', title: '15. Hipocondria', options: ['0. Ausente', '1. Auto-observação aumentada', '2. Preocupação com saúde', '3. Queixas frequentes/pedidos ajuda', '4. Ideias delirantes hipocondríacas'] },
  { id: 'q16', title: '16. Perda de Peso', options: ['0. Sem perda de peso', '1. Provável perda/Menos de 0,5kg sem', '2. Perda definida/Mais de 1kg sem'] },
  { id: 'q17', title: '17. Consciência da Doença', options: ['0. Reconhece estar deprimido', '1. Reconhece mas atribui a outras causas', '2. Nega estar doente'] },
  { id: 'q18', title: '18. Variação Diurna', options: ['0. Ausente', '1. Leve (manhã ou noite)', '2. Grave (manhã ou noite)'] },
  { id: 'q19', title: '19. Despersonalização', options: ['0. Ausentes', '1. Leves', '2. Moderadas', '3. Graves', '4. Incapacitantes'] },
  { id: 'q20', title: '20. Sintomas Paranoides', options: ['0. Nenhum', '1. Desconfiança', '2. Ideias de referência', '3. Delírio de referência/perseguição'] },
  { id: 'q21', title: '21. Obsessivos/Compulsivos', options: ['0. Nenhum', '1. Leves', '2. Graves'] },
];

// --- Constants for ABC (Autism Behavior Checklist) ---
const ABC_QUESTIONS = [
  { id: 'q1', text: 'Gira em torno de si por longo período de tempo', cat: 'CO', weight: 4 },
  { id: 'q2', text: 'Aprende uma tarefa, mas esquece rapidamente', cat: 'PS', weight: 2 },
  { id: 'q3', text: 'É raro atender estímulo não verbal social/ambiente', cat: 'RE', weight: 4 },
  { id: 'q4', text: 'Ausência de resposta para solicitações verbais', cat: 'LG', weight: 1 },
  { id: 'q5', text: 'Usa brinquedos inapropriadamente', cat: 'CO', weight: 2 },
  { id: 'q6', text: 'Pobre uso da discriminação visual', cat: 'ES', weight: 2 },
  { id: 'q7', text: 'Ausência do sorriso social', cat: 'RE', weight: 2 },
  { id: 'q8', text: 'Uso inadequado de pronomes (eu por ele)', cat: 'LG', weight: 3 },
  { id: 'q9', text: 'Insiste em manter certos objetos consigo', cat: 'CO', weight: 3 },
  { id: 'q10', text: 'Parece não escutar (suspeita-se de perda de audição)', cat: 'ES', weight: 3 },
  { id: 'q11', text: 'Fala monótona e sem ritmo', cat: 'LG', weight: 4 },
  { id: 'q12', text: 'Balança-se por longos períodos de tempo', cat: 'CO', weight: 4 },
  { id: 'q13', text: 'Não estende o braço para ser pego', cat: 'RE', weight: 2 },
  { id: 'q14', text: 'Fortes reações frente a mudanças no ambiente', cat: 'RE', weight: 3 },
  { id: 'q15', text: 'Ausência de atenção ao seu nome entre outras crianças', cat: 'RE', weight: 2 },
  { id: 'q16', text: 'Corre interrompendo com giros e balanceio de mãos', cat: 'CO', weight: 4 },
  { id: 'q17', text: 'Ausência de resposta para expressão facial de outros', cat: 'RE', weight: 3 },
  { id: 'q18', text: 'Raramente usa "sim" ou "eu"', cat: 'LG', weight: 2 },
  { id: 'q19', text: 'Possui habilidade numa área do desenvolvimento', cat: 'PS', weight: 4 },
  { id: 'q20', text: 'Ausência de respostas a solicitações verbais envolvendo espaço', cat: 'LG', weight: 1 },
  { id: 'q21', text: 'Reação de sobressalto a som intenso', cat: 'ES', weight: 3 },
  { id: 'q22', text: 'Balança as mãos', cat: 'CO', weight: 4 },
  { id: 'q23', text: 'Intensos acessos de raiva e/ou frequentes "chiliques"', cat: 'RE', weight: 3 },
  { id: 'q24', text: 'Evita ativamente o contato visual', cat: 'RE', weight: 4 },
  { id: 'q25', text: 'Resiste ao toque / ao ser pego / ao carinho', cat: 'RE', weight: 4 },
  { id: 'q26', text: 'Não reage a estímulos dolorosos', cat: 'ES', weight: 3 },
  { id: 'q27', text: 'Difícil e rígido no colo (ou foi quando bebê)', cat: 'RE', weight: 3 },
  { id: 'q28', text: 'Flácido quando no colo', cat: 'RE', weight: 2 },
  { id: 'q29', text: 'Aponta para indicar objeto desejado', cat: 'CO', weight: 2 },
  { id: 'q30', text: 'Anda nas pontas dos pés', cat: 'CO', weight: 2 },
  { id: 'q31', text: 'Machuca outros mordendo, batendo, etc', cat: 'RE', weight: 2 },
  { id: 'q32', text: 'Repete a mesma frase muitas vezes', cat: 'LG', weight: 3 },
  { id: 'q33', text: 'Ausência de imitação de brincadeiras de outras crianças', cat: 'RE', weight: 3 },
  { id: 'q34', text: 'Ausência de reação do piscar a luz forte', cat: 'ES', weight: 1 },
  { id: 'q35', text: 'Machuca-se mordendo, batendo a cabeça', cat: 'CO', weight: 2 },
  { id: 'q36', text: 'Não espera para ser atendido', cat: 'PS', weight: 2 },
  { id: 'q37', text: 'Não aponta para mais que cinco objetos', cat: 'LG', weight: 1 },
  { id: 'q38', text: 'Dificuldade de fazer amigos', cat: 'RE', weight: 4 },
  { id: 'q39', text: 'Tapa as orelhas para vários sons', cat: 'ES', weight: 4 },
  { id: 'q40', text: 'Gira, bate objetos muitas vezes', cat: 'CO', weight: 4 },
  { id: 'q41', text: 'Dificuldade para o treino de toalete', cat: 'PS', weight: 1 },
  { id: 'q42', text: 'Usa de 0 a 5 palavras/dia para indicar necessidades', cat: 'LG', weight: 2 },
  { id: 'q43', text: 'Frequentemente muito ansioso ou medroso', cat: 'RE', weight: 3 },
  { id: 'q44', text: 'Franze, cobre ou vira os olhos para luz natural', cat: 'ES', weight: 3 },
  { id: 'q45', text: 'Não se veste sem ajuda', cat: 'PS', weight: 1 },
  { id: 'q46', text: 'Repete constantemente as mesmas palavras/sons', cat: 'LG', weight: 3 },
  { id: 'q47', text: '"Olha através" das pessoas', cat: 'ES', weight: 4 },
  { id: 'q48', text: 'Repete perguntas e frases ditas por outros', cat: 'LG', weight: 4 },
  { id: 'q49', text: 'Frequentemente inconsciente dos perigos', cat: 'PS', weight: 2 },
  { id: 'q50', text: 'Prefere manipular e ocupar-se com objetos inanimados', cat: 'RE', weight: 4 },
  { id: 'q51', text: 'Toca, cheira ou lambe objetos do ambiente', cat: 'ES', weight: 3 },
  { id: 'q52', text: 'Frequentemente não reage visualmente a novas pessoas', cat: 'ES', weight: 3 },
  { id: 'q53', text: 'Repete sequências de comportamentos complicados', cat: 'CO', weight: 4 },
  { id: 'q54', text: 'Destrutivo com seus brinquedos e coisas da família', cat: 'PS', weight: 2 },
  { id: 'q55', text: 'O atraso no desenvolvimento identificado antes dos 30 meses', cat: 'PS', weight: 1 },
  { id: 'q56', text: 'Usa mais que 15 e menos que 30 frases diárias', cat: 'LG', weight: 3 },
  { id: 'q57', text: 'Olha fixamente o ambiente por longos períodos', cat: 'ES', weight: 4 },
];

// --- Constants for CDR (Clinical Dementia Rating) ---
const CDR_DOMAINS = [
  { id: 'memory', title: '1. MEMÓRIA', desc: 'Dificuldade lembrar conversas, compromissos, repetir informações.' },
  { id: 'orientation', title: '2. ORIENTAÇÃO', desc: 'Dia/ano, onde está, reconhecer pessoas próximas.' },
  { id: 'judgment', title: '3. JULGAMENTO E PROBLEMAS', desc: 'Resolver problemas dia a dia, lidar com mudanças, tomar decisões.' },
  { id: 'community', title: '4. ATIVIDADES COMUNITÁRIAS', desc: 'Sair sozinho, lidar com dinheiro, transporte, compras.' },
  { id: 'personalCare', title: '5. CUIDADOS PESSOAIS', desc: 'Banho, vestir-se, alimentar-se, higiene, supervisão.' },
  { id: 'homeHobbies', title: '6. LAR E PASSATEMPOS', desc: 'Cozinhar, limpar, organizar, manter hobbies.' },
];

// --- Constants for THI (Tinnitus Handicap Inventory) ---
const THI_QUESTIONS = [
  { id: 'q1', text: 'O seu zumbido interfere na sua capacidade de concentrar-se?', cat: 'F' },
  { id: 'q2', text: 'O seu zumbido interfere na sua capacidade de ler?', cat: 'F' },
  { id: 'q3', text: 'O seu zumbido interfere nas suas atividades de lazer?', cat: 'F' },
  { id: 'q4', text: 'Por causa do zumbido, você tem dificuldade para dormir?', cat: 'F' },
  { id: 'q5', text: 'O seu zumbido interfere em suas tarefas domésticas?', cat: 'F' },
  { id: 'q6', text: 'O seu zumbido dificulta que você compreenda as pessoas?', cat: 'F' },
  { id: 'q7', text: 'O seu zumbido dificulta o seu trabalho?', cat: 'F' },
  { id: 'q8', text: 'O seu zumbido dificulta as suas atividades sociais?', cat: 'F' },
  { id: 'q9', text: 'O seu zumbido causa irritação nas pessoas ao seu redor?', cat: 'F' },
  { id: 'q10', text: 'Você sente frustração por causa do zumbido?', cat: 'E' },
  { id: 'q11', text: 'Você se sente triste por causa do zumbido?', cat: 'E' },
  { id: 'q12', text: 'Você sente raiva por causa do zumbido?', cat: 'E' },
  { id: 'q13', text: 'Você sente perda de controle por causa do zumbido?', cat: 'E' },
  { id: 'q14', text: 'Você se sente confuso por causa do zumbido?', cat: 'E' },
  { id: 'q15', text: 'Você se sente desesperado por causa do zumbido?', cat: 'E' },
  { id: 'q16', text: 'Você sente vergonha por causa do zumbido?', cat: 'E' },
  { id: 'q17', text: 'Você se sente ansioso por causa do zumbido?', cat: 'E' },
  { id: 'q18', text: 'Você se sente irritado por causa do zumbido?', cat: 'E' },
  { id: 'q19', text: 'O zumbido faz você sentir que não pode lidar com as coisas?', cat: 'C' },
  { id: 'q20', text: 'Você sente que não há nada que possa ser feito por causa do zumbido?', cat: 'C' },
  { id: 'q21', text: 'Você tem medo de que o zumbido possa piorar?', cat: 'C' },
  { id: 'q22', text: 'Você sente que o zumbido domina sua vida?', cat: 'C' },
  { id: 'q23', text: 'O zumbido faz você sentir que perdeu o controle?', cat: 'C' },
  { id: 'q24', text: 'O zumbido causa sensação de incapacidade?', cat: 'C' },
  { id: 'q25', text: 'O zumbido é tão ruim que você sente que não pode viver com ele?', cat: 'C' },
];

// --- Constants for BP-CSI (Central Sensitization Inventory) ---
const CSI_QUESTIONS = [
  'Sinto-me cansado (a) ao acordar pela manhã.',
  'Sinto que minha musculatura está enrijecida e dolorida.',
  'Tenho crises de ansiedade.',
  'Costumo apertar (ranger) os dentes.',
  'Tenho diarreia e/ou prisão de ventre.',
  'Preciso de ajuda para fazer as tarefas diárias.',
  'Sou sensível à luminosidade excessiva.',
  'Canso–me facilmente ao realizar atividades diárias que exigem algum esforço físico.',
  'Sinto dor em todo o corpo.',
  'Tenho dores de cabeça.',
  'Sinto desconforto e/ou ardência ao urinar.',
  'Durmo mal.',
  'Tenho dificuldade para me concentrar.',
  'Tenho problemas de pele como ressecamento, coceira e vermelhidão.',
  'O estresse piora meus sintomas.',
  'Me sinto triste ou deprimido(a).',
  'Tenho pouca energia.',
  'Tenho tensão muscular no pescoço e nos ombros.',
  'Tenho dor no queixo.',
  'Fico enjoado (a) e tonto (a) com cheiros como o de perfumes.',
  'Preciso urinar frequentemente.',
  'Quando vou dormir à noite sinto minhas pernas inquietas e desconfortáveis.',
  'Tenho dificuldade para me lembrar das coisas.',
  'Sofri trauma emocional na infância.',
  'Tenho dor na região pélvica.',
];

const CSI_DIAGNOSES = [
  'Síndrome das pernas inquietas.',
  'Síndrome da fadiga crônica.',
  'Fibromialgia.',
  'Disfunção da articulação temporomandibular (ATM).',
  'Enxaqueca ou cefaleia tensional.',
  'Síndrome do intestino (cólon) irritável.',
  'Hipersensibilidade química (ex. poeira, cosméticos, poluição).',
  'Lesão cervical (incluindo lesão de chicote).',
  'Ansiedade ou ataques de pânico.',
  'Depressão.',
];

// --- Constants for ASRS (ADHD) ---
const ASRS_QUESTIONS = [
  { id: 'q1', text: 'Com que frequência você tem dificuldade em finalizar detalhes após terminar uma tarefa mais difícil?', part: 'A' },
  { id: 'q2', text: 'Com que frequência você tem dificuldade em manter sua atenção quando faz tarefas repetitivas?', part: 'A' },
  { id: 'q3', text: 'Com que frequência você tem dificuldade para se concentrar quando alguém está falando diretamente com você?', part: 'A' },
  { id: 'q4', text: 'Com que frequência você deixa uma tarefa chata ou difícil pela metade?', part: 'A' },
  { id: 'q5', text: 'Com que frequência você tem dificuldade em organizar tarefas que exigem planejamento?', part: 'A' },
  { id: 'q6', text: 'Com que frequência você evita começar tarefas que exigem muito pensamento?', part: 'A' },
  { id: 'q7', text: 'Com que frequência você perde coisas necessárias para tarefas (chaves, carteira, celular)?', part: 'B' },
  { id: 'q8', text: 'Com que frequência se distrai facilmente por estímulos externos?', part: 'B' },
  { id: 'q9', text: 'Com que frequência tem dificuldade de lembrar compromissos?', part: 'B' },
  { id: 'q10', text: 'Com que frequência você mexe mãos/pés ou se remexe na cadeira?', part: 'B' },
  { id: 'q11', text: 'Com que frequência você se sente inquieto ou agitado?', part: 'B' },
  { id: 'q12', text: 'Com que frequência sente necessidade de estar sempre ocupado?', part: 'B' },
  { id: 'q13', text: 'Com que frequência fala demais?', part: 'B' },
  { id: 'q14', text: 'Com que frequência interrompe as pessoas?', part: 'B' },
  { id: 'q15', text: 'Com que frequência responde antes das perguntas terminarem?', part: 'B' },
  { id: 'q16', text: 'Com que frequência tem dificuldade em esperar sua vez?', part: 'B' },
  { id: 'q17', text: 'Com que frequência faz coisas impulsivamente sem pensar nas consequências?', part: 'B' },
  { id: 'q18', text: 'Com que frequência você sente que sua mente está acelerada?', part: 'B' },
];

// --- Shared Props ---
interface SectionProps {
  data: PatientRecord;
  updateData: (newData: Partial<PatientRecord>) => void;
}

// --- 1. Dados do Paciente ---
export const SectionPatientData: React.FC<SectionProps> = ({ data, updateData }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateData({
      patientData: { ...data.patientData, [e.target.name]: e.target.value },
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <h3 className="text-lg font-semibold text-slate-700 col-span-full border-b pb-2 mb-2">Dados Pessoais</h3>
      <input type="text" name="name" placeholder="Nome Completo" value={data.patientData.name} onChange={handleChange} className="border p-2 rounded" />
      <div className="flex gap-2">
        <input type="number" name="age" placeholder="Idade" value={data.patientData.age} onChange={handleChange} className="border p-2 rounded w-1/3" />
        <select name="sex" value={data.patientData.sex} onChange={(e) => updateData({ patientData: { ...data.patientData, sex: e.target.value } })} className="border p-2 rounded w-2/3">
          <option value="">Sexo</option>
          <option value="M">Masculino</option>
          <option value="F">Feminino</option>
          <option value="O">Outro</option>
        </select>
      </div>
      <input type="text" name="profession" placeholder="Profissão" value={data.patientData.profession} onChange={handleChange} className="border p-2 rounded" />
      <input type="text" name="contact" placeholder="Telefone / E-mail" value={data.patientData.contact} onChange={handleChange} className="border p-2 rounded" />
      <input type="text" name="address" placeholder="Endereço" value={data.patientData.address} onChange={handleChange} className="border p-2 rounded md:col-span-2" />
      <input type="date" name="date" value={data.patientData.date} onChange={handleChange} className="border p-2 rounded" />
      <input type="text" name="guardian" placeholder="Responsável (se houver)" value={data.patientData.guardian} onChange={handleChange} className="border p-2 rounded" />
    </div>
  );
};

// --- 2. Anamnese ---
export const SectionAnamnesis: React.FC<SectionProps> = ({ data, updateData }) => {
  const updateNested = (category: keyof typeof data.anamnesis, field: string, value: string) => {
    updateData({
      anamnesis: {
        ...data.anamnesis,
        [category]: {
          ...(data.anamnesis[category] as any),
          [field]: value
        }
      }
    });
  };

  const updateSleep = (field: string, value: any) => {
    updateData({ anamnesis: { ...data.anamnesis, sleep: { ...data.anamnesis.sleep, [field]: value } } });
  };

  const SectionHeader = ({ icon: Icon, title, className = "text-blue-800" }: any) => (
    <h4 className={`font-semibold ${className} mb-3 flex items-center gap-2 border-b pb-1 mt-6`}>
      <Icon size={18}/> {title}
    </h4>
  );

  const InputField = ({ label, category, field, placeholder, full = false }: any) => (
    <div className={full ? "col-span-full" : ""}>
      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{label}</label>
      <input
        type="text"
        className="w-full border p-2 rounded focus:ring-1 focus:ring-blue-300 outline-none transition-all"
        placeholder={placeholder}
        value={(data.anamnesis[category as keyof typeof data.anamnesis] as any)[field]}
        onChange={(e) => updateNested(category, field, e.target.value)}
      />
    </div>
  );

  return (
    <div className="space-y-2 pb-8">
      
      {/* Queixa Principal */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
        <label className="block text-sm font-bold text-slate-800 mb-2">QUEIXA PRINCIPAL</label>
        <textarea
          className="w-full border p-3 rounded h-20 focus:ring-2 focus:ring-blue-100 outline-none text-lg"
          placeholder="Descreva a queixa principal do paciente..."
          value={data.anamnesis.mainComplaint}
          onChange={(e) => updateData({ anamnesis: { ...data.anamnesis, mainComplaint: e.target.value } })}
        />
      </div>

      {/* HDA - Moved back to Anamnesis */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
        <SectionHeader icon={Activity} title="História da Doença Atual (HDA)" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField category="hda" field="onset" label="Início dos Sintomas" placeholder="Agudo ou insidioso?" />
          <InputField category="hda" field="intensity" label="Intensidade" placeholder="Ex: 0-10" />
          <InputField category="hda" field="location" label="Localização" placeholder="Se houver dor" />
          <InputField category="hda" field="triggers" label="Fatores Desencadeantes" placeholder="" />
          <InputField category="hda" field="aggravating" label="Fatores Agravantes" placeholder="" />
          <InputField category="hda" field="relieving" label="Fatores de Alívio" placeholder="" />
          <InputField category="hda" field="associatedSymptoms" label="Sintomas Associados" placeholder="" full />
          <InputField category="hda" field="impact" label="Impacto na Vida Diária" placeholder="" full />
        </div>
      </div>

      {/* História Familiar */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
        <SectionHeader icon={Users} title="História Familiar" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField category="familyHistory" field="hereditary" label="Doenças Hereditárias" />
          <InputField category="familyHistory" field="neurological" label="Transtornos Neurológicos" />
          <InputField category="familyHistory" field="psychiatric" label="Transtornos Psiquiátricos" />
          <InputField category="familyHistory" field="dementia" label="História de Demência" />
          <InputField category="familyHistory" field="generalConditions" label="Câncer / Diabetes / Hipertensão / Cardiopatias" full />
        </div>
      </div>

      {/* Hábitos de Vida + Sono */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
        <SectionHeader icon={Coffee} title="Hábitos de Vida" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <InputField category="lifestyle" field="diet" label="Alimentação" />
          <InputField category="lifestyle" field="exercise" label="Atividade Física" />
          <InputField category="lifestyle" field="alcohol" label="Consumo de Álcool" />
          <InputField category="lifestyle" field="smoking" label="Tabagismo" />
          <InputField category="lifestyle" field="drugs" label="Drogas Recreativas" />
          <InputField category="lifestyle" field="screenTime" label="Exposição a Telas (h/dia)" />
          <InputField category="lifestyle" field="workRoutine" label="Rotina de Trabalho" full />
          <InputField category="lifestyle" field="sleepRoutine" label="Rotina do Sono (Descrição)" full />
        </div>

        {/* Métricas de Sono Obrigatórias */}
        <div className="bg-blue-50 p-4 rounded border border-blue-100 mt-4">
          <h5 className="text-sm font-bold text-blue-900 mb-3 flex items-center gap-2">MÉTRICAS DE SONO (OBRIGATÓRIO)</h5>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input type="text" placeholder="Qualidade (0-10)" value={data.anamnesis.sleep.quality} onChange={(e) => updateSleep('quality', e.target.value)} className="border p-2 rounded text-sm" />
            <input type="text" placeholder="Horas dormidas" value={data.anamnesis.sleep.hours} onChange={(e) => updateSleep('hours', e.target.value)} className="border p-2 rounded text-sm" />
            <input type="text" placeholder="Despertares" value={data.anamnesis.sleep.awakenings} onChange={(e) => updateSleep('awakenings', e.target.value)} className="border p-2 rounded text-sm" />
            <div className="flex items-center gap-2 bg-white p-2 rounded border">
              <input type="checkbox" checked={data.anamnesis.sleep.difficulty} onChange={(e) => updateSleep('difficulty', e.target.checked)} id="diffSleep" />
              <label htmlFor="diffSleep" className="text-sm">Dif. iniciar</label>
            </div>
            <div className="flex items-center gap-2 bg-white p-2 rounded border md:col-span-2">
              <input type="checkbox" checked={data.anamnesis.sleep.daytimeDrowsiness} onChange={(e) => updateSleep('daytimeDrowsiness', e.target.checked)} id="dayDrowsy" />
              <label htmlFor="dayDrowsy" className="text-sm">Sonolência diurna</label>
            </div>
          </div>
        </div>
      </div>

      {/* Estado Emocional */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
        <SectionHeader icon={Heart} title="Estado Emocional" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField category="emotionalState" field="mood" label="Humor" />
          <InputField category="emotionalState" field="stress" label="Níveis de Estresse" />
          <InputField category="emotionalState" field="anxiety" label="Ansiedade" />
          <InputField category="emotionalState" field="depression" label="Sintomas Depressivos" />
          <InputField category="emotionalState" field="trauma" label="Histórico de Traumas" />
          <InputField category="emotionalState" field="social" label="Relações Sociais" />
          <InputField category="emotionalState" field="familySupport" label="Suporte Familiar" full />
        </div>
      </div>

      {/* Avaliação Cognitiva */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
        <SectionHeader icon={Brain} title="Avaliação Cognitiva" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField category="cognitiveState" field="memory" label="Memória" />
          <InputField category="cognitiveState" field="attention" label="Atenção" />
          <InputField category="cognitiveState" field="organization" label="Organização Mental" />
          <InputField category="cognitiveState" field="clarity" label="Clareza de Pensamento" />
          <InputField category="cognitiveState" field="brainFog" label="Brain Fog" />
          <InputField category="cognitiveState" field="decisionMaking" label="Tomada de Decisão" />
        </div>
      </div>

    </div>
  );
};

// --- 3. Patologias ---
export const SectionPathologies: React.FC<SectionProps> = ({ data, updateData }) => {
  const updateHPP = (field: string, subField: keyof HPPItem, value: any) => {
    updateData({
      pathologies: {
        ...data.pathologies,
        hpp: {
          ...data.pathologies.hpp,
          [field]: {
            ...data.pathologies.hpp[field as keyof typeof data.pathologies.hpp],
            [subField]: value
          }
        }
      }
    });
  };

  const SectionHeader = ({ icon: Icon, title, className = "text-blue-800" }: any) => (
    <h4 className={`font-semibold ${className} mb-3 flex items-center gap-2 border-b pb-1 mt-6`}>
      <Icon size={18}/> {title}
    </h4>
  );

  const HPPField = ({ fieldKey, label, placeholder }: { fieldKey: string, label: string, placeholder?: string }) => {
    const item = data.pathologies.hpp[fieldKey as keyof typeof data.pathologies.hpp] as HPPItem;
    return (
      <div className="bg-white p-3 rounded border shadow-sm flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <label className="font-medium text-slate-700 text-sm">{label}</label>
          <div className="flex bg-slate-100 rounded p-1">
            <button
              className={`px-3 py-1 text-xs rounded transition-colors ${!item.has ? 'bg-white shadow text-slate-700' : 'text-slate-500 hover:bg-white/50'}`}
              onClick={() => updateHPP(fieldKey, 'has', false)}
            >
              Não
            </button>
            <button
              className={`px-3 py-1 text-xs rounded transition-colors ${item.has ? 'bg-blue-600 shadow text-white' : 'text-slate-500 hover:bg-white/50'}`}
              onClick={() => updateHPP(fieldKey, 'has', true)}
            >
              Sim
            </button>
          </div>
        </div>
        {item.has && (
          <input
            type="text"
            className="w-full border p-2 rounded text-sm bg-blue-50 focus:bg-white transition-colors border-blue-200 focus:ring-1 focus:ring-blue-300 outline-none"
            placeholder={placeholder || "Quais? / Detalhes..."}
            value={item.details}
            onChange={(e) => updateHPP(fieldKey, 'details', e.target.value)}
            autoFocus
          />
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      
      {/* HPP - Now Structured */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
        <SectionHeader icon={FileText} title="História Patológica Pregressa (HPP)" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <HPPField fieldKey="previousDiseases" label="Doenças Prévias" placeholder="Quais doenças?" />
          <HPPField fieldKey="chronicDiseases" label="Doenças Crônicas" placeholder="Diabetes, Hipertensão..." />
          <HPPField fieldKey="hospitalizations" label="Internações" placeholder="Motivo e data" />
          <HPPField fieldKey="surgeries" label="Cirurgias" placeholder="Quais e quando?" />
          <HPPField fieldKey="accidents" label="Acidentes / Traumas" placeholder="Descrição do evento" />
          <HPPField fieldKey="allergies" label="Alergias" placeholder="A que?" />
          <HPPField fieldKey="currentMedications" label="Medicamentos em Uso" placeholder="Nome, dosagem e frequência" />
          <HPPField fieldKey="implants" label="Implantes / Próteses" placeholder="Marca-passo, pinos, stents..." />
        </div>
      </div>

      {/* Original Pathologies Fields */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
        <SectionHeader icon={Stethoscope} title="Diagnósticos e Achados" />
        <div className="space-y-4">
          <div>
            <label className="block font-medium text-slate-700 mb-1">Diagnósticos Médicos (ICD-10/DSM-5)</label>
            <textarea
              className="w-full border p-2 rounded h-24"
              placeholder="Ex: Depressão Maior, Fibromialgia, TDAH..."
              value={data.pathologies.diagnosis}
              onChange={(e) => updateData({ pathologies: { ...data.pathologies, diagnosis: e.target.value } })}
            />
          </div>
          <div>
            <label className="block font-medium text-slate-700 mb-1">Achados Clínicos Adicionais</label>
            <textarea
              className="w-full border p-2 rounded h-24"
              placeholder="Observações do terapeuta..."
              value={data.pathologies.clinicalFindings}
              onChange={(e) => updateData({ pathologies: { ...data.pathologies, clinicalFindings: e.target.value } })}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 4. Escalas (Condicional) ---
export const SectionScales: React.FC<SectionProps> = ({ data, updateData }) => {
  const [showPSQI, setShowPSQI] = useState(false);
  const [showHamilton, setShowHamilton] = useState(false);
  const [showHamD, setShowHamD] = useState(false);
  const [showABC, setShowABC] = useState(false);
  const [showCDR, setShowCDR] = useState(false);
  const [showTHI, setShowTHI] = useState(false);
  const [showCSI, setShowCSI] = useState(false);
  const [showASRS, setShowASRS] = useState(false);

  // --- Logic for Smart Scale Detection ---
  // 1. Aggregation: Collect all relevant text from the record
  const getAllClinicalText = () => {
    const hppText = (Object.values(data.pathologies.hpp) as HPPItem[]).map(item => item.has ? item.details : '').join(' ');
    
    const parts = [
      data.anamnesis.mainComplaint,
      ...Object.values(data.anamnesis.hda),
      ...Object.values(data.anamnesis.emotionalState),
      ...Object.values(data.anamnesis.cognitiveState),
      ...Object.values(data.anamnesis.lifestyle),
      data.pathologies.diagnosis,
      data.pathologies.clinicalFindings,
      hppText
    ];
    // 2. Normalization: Lowercase and remove accents (NFD normalization)
    return parts
      .join(' ')
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  };

  const clinicalText = getAllClinicalText();

  // 3. Helper to check against keyword lists
  const hasKeywords = (keywords: string[]) => {
    return keywords.some(keyword => clinicalText.includes(keyword));
  };

  // 4. Detailed Keyword Lists (Synonyms & Variations)
  const showAnxiety = hasKeywords([
    'ansiedade', 'ansioso', 'ansiosa', 'nervoso', 'nervosa', 'nervosismo', 
    'estresse', 'stress', 'medo', 'panico', 'preocupacao', 'agitacao', 
    'angustia', 'apreensao', 'taquicardia', 'sudorese', 'tag'
  ]);

  const showDepression = hasKeywords([
    'depressao', 'depressivo', 'depressiva', 'deprimid', 'triste', 'tristeza', 
    'desanimo', 'apatia', 'culpa', 'choro', 'melancolia', 'anedonia', 
    'isolamento', 'suicid', 'morte', 'desesperanca', 'vazio'
  ]);

  const showFibro = hasKeywords([
    'fibromialgia', 'dor difusa', 'dor cronica', 'pontos dolorosos', 
    'tender points', 'trigger points', 'fadiga intensa', 'rigidez matinal', 
    'corpo todo doi', 'dor generalizada'
  ]);

  const recommendCSI = hasKeywords([
    'sensibilizacao', 'parestesia', 'formigamento', 'queimacao', 
    'hipersensibilidade', 'alodinia', 'hiperalgesia', 'choque', 'pontada',
    'dor nociplastica', 'dor neuropatica', 'dor cronica', 'dores cronicas', 
    'fibromialgia'
  ]);

  const recommendCDR = hasKeywords([
    'memoria', 'esqueciment', 'esquec', 'confusao', 'demencia', 'alzheimer', 
    'cognitiv', 'desorientacao', 'raciocinio', 'atencao', 'foco', 'perdido',
    'repetitivo'
  ]);

  const showBalanceABC = hasKeywords([
    'equilibrio', 'queda', 'cair', 'tontura', 'vertigem', 'instabilidade', 
    'tropec', 'caminhar', 'marcha', 'desequilibrio', 'balanco', 'labirintite'
  ]);
  
  const showABCScale = hasKeywords([
    'autismo', 'tea', 'autista', 'infantil', 'crianca', 'desenvolvimento', 'atraso', 
    'fala', 'social', 'estereotipia', 'ecolalia', 'comportamento', 'espectro', 'aspie'
  ]);

  const recommendTHI = hasKeywords([
    'zumbido', 'tinnitus', 'chiado', 'ouvido', 'barulho no ouvido', 'apito'
  ]);

  const recommendASRS = hasKeywords([
    'tdah', 'desatencao', 'desatento', 'hiperatividade', 'hiperativo', 'impulsividade', 
    'foco', 'distraido', 'agitacao', 'mente acelerada', 'esquecido', 'inquieto'
  ]);

  const updateScale = (key: string, val: string) => {
    updateData({ scales: { ...data.scales, [key]: val } });
  };

  // --- PSQI Logic ---
  const updatePSQI = (field: keyof PSQIData, val: string) => {
    updateData({ 
        scales: { 
            ...data.scales, 
            psqi: { ...data.scales.psqi, [field]: val } 
        } 
    });
  };

  const calculatePSQI = () => {
    const psqi = data.scales.psqi;
    
    // Component 1: Subjective Sleep Quality (Q6)
    const comp1 = parseInt(psqi.q6);

    // Component 2: Sleep Latency (Q2 score + Q5a score)
    const q2Min = parseInt(psqi.q2 || '0');
    let s2 = 0;
    if (q2Min <= 15) s2 = 0;
    else if (q2Min <= 30) s2 = 1;
    else if (q2Min <= 60) s2 = 2;
    else s2 = 3;
    
    const s5a = parseInt(psqi.q5a);
    const sum2 = s2 + s5a;
    let comp2 = 0;
    if (sum2 === 0) comp2 = 0;
    else if (sum2 <= 2) comp2 = 1;
    else if (sum2 <= 4) comp2 = 2;
    else comp2 = 3;

    // Component 3: Sleep Duration (Q4)
    const q4Hours = parseFloat(psqi.q4 || '0');
    let comp3 = 0;
    if (q4Hours > 7) comp3 = 0;
    else if (q4Hours >= 6) comp3 = 1;
    else if (q4Hours >= 5) comp3 = 2;
    else comp3 = 3;

    // Component 4: Sleep Efficiency
    // Calc bed hours (Q3 - Q1)
    let efficiency = 100;
    if (psqi.q1 && psqi.q3) {
      const [h1, m1] = psqi.q1.split(':').map(Number);
      const [h3, m3] = psqi.q3.split(':').map(Number);
      
      let bedMin = h1 * 60 + m1;
      let wakeMin = h3 * 60 + m3;
      
      // Handle crossing midnight
      if (wakeMin < bedMin) wakeMin += 24 * 60;
      
      const diffMin = wakeMin - bedMin;
      const hoursInBed = diffMin / 60;
      
      if (hoursInBed > 0 && q4Hours > 0) {
        efficiency = (q4Hours / hoursInBed) * 100;
      }
    }
    
    let comp4 = 0;
    if (efficiency > 85) comp4 = 0;
    else if (efficiency >= 75) comp4 = 1;
    else if (efficiency >= 65) comp4 = 2;
    else comp4 = 3;

    // Component 5: Sleep Disturbances (Sum 5b-5j)
    const sum5 = [psqi.q5b, psqi.q5c, psqi.q5d, psqi.q5e, psqi.q5f, psqi.q5g, psqi.q5h, psqi.q5i, psqi.q5j]
        .reduce((a, b) => a + parseInt(b), 0);
    let comp5 = 0;
    if (sum5 === 0) comp5 = 0;
    else if (sum5 <= 9) comp5 = 1;
    else if (sum5 <= 18) comp5 = 2;
    else comp5 = 3;

    // Component 6: Use of Sleep Medication (Q7)
    const comp6 = parseInt(psqi.q7);

    // Component 7: Daytime Dysfunction (Q8 + Q9)
    const sum7 = parseInt(psqi.q8) + parseInt(psqi.q9);
    let comp7 = 0;
    if (sum7 === 0) comp7 = 0;
    else if (sum7 <= 2) comp7 = 1;
    else if (sum7 <= 4) comp7 = 2;
    else comp7 = 3;

    const globalScore = comp1 + comp2 + comp3 + comp4 + comp5 + comp6 + comp7;
    
    let result = `PSQI Global: ${globalScore} | Comp: ${comp1}/${comp2}/${comp3}/${comp4}/${comp5}/${comp6}/${comp7}`;
    if (globalScore > 5) result += " (Má qualidade do sono)";
    else result += " (Boa qualidade do sono)";
    
    updateScale('sleepScale', result);
  };

  // --- Hamilton (Anxiety) Logic ---
  const updateHamilton = (field: keyof HamiltonData, val: string) => {
    updateData({
      scales: {
        ...data.scales,
        hamilton: { ...data.scales.hamilton, [field]: val }
      }
    });
  };

  const calculateHamilton = () => {
    const h = data.scales.hamilton;
    // Explicitly cast Object.values(h) to string[] because depending on TS config, it might be unknown[]
    const values = (Object.values(h) as string[]).map(v => parseInt(v || '0'));
    const total = values.reduce((a, b) => a + b, 0);

    let status = 'Sem ansiedade significativa';
    if (total >= 18 && total <= 24) status = 'Ansiedade Leve';
    else if (total >= 25 && total <= 30) status = 'Ansiedade Moderada';
    else if (total > 30) status = 'Ansiedade Grave';

    updateScale('anxietyScale', `Hamilton (HAM-A): ${total} pontos - ${status}`);
  };

  // --- Hamilton Depression (HAM-D) Logic ---
  const updateHamD = (field: keyof HamiltonDepressionData, val: string) => {
    updateData({
      scales: {
        ...data.scales,
        hamiltonDepression: { ...data.scales.hamiltonDepression, [field]: val }
      }
    });
  };

  const calculateHamD = () => {
    const h = data.scales.hamiltonDepression;
    const values = (Object.values(h) as string[]).map(v => parseInt(v || '0'));
    const total = values.reduce((a, b) => a + b, 0);

    let status = 'Sem depressão';
    if (total >= 8 && total <= 13) status = 'Depressão Leve';
    else if (total >= 14 && total <= 18) status = 'Depressão Moderada';
    else if (total >= 19 && total <= 22) status = 'Depressão Grave';
    else if (total >= 23) status = 'Depressão Muito Grave';

    updateScale('depressionScale', `Hamilton (HAM-D): ${total} pontos - ${status}`);
  };

  // --- ABC Logic ---
  const updateABC = (questionId: string, value: boolean) => {
    updateData({
      scales: {
        ...data.scales,
        abc: { ...data.scales.abc, [questionId]: value }
      }
    });
  };

  const calculateABC = () => {
    const currentABC = data.scales.abc;
    let totalScore = 0;

    ABC_QUESTIONS.forEach(q => {
      if (currentABC[q.id]) {
        totalScore += q.weight;
      }
    });

    // Simple probability classification (Based on common thresholds for ABC)
    // < 53: Baixa probabilidade | 53-67: Moderada | > 67: Alta
    let probability = '';
    if (totalScore < 53) probability = 'Baixa probabilidade de autismo';
    else if (totalScore <= 67) probability = 'Alta probabilidade de autismo (Moderada)';
    else probability = 'Alta probabilidade de autismo (Severa)';

    updateScale('abcScale', `ABC (Autismo): ${totalScore} pontos - ${probability}`);
  };

  // --- CDR Logic ---
  const updateCDR = (domainId: keyof CDRData, value: string) => {
     updateData({
        scales: {
            ...data.scales,
            cdr: { ...data.scales.cdr, [domainId]: value }
        }
     });
  };

  const calculateCDR = () => {
    const c = data.scales.cdr;
    // Explicitly cast to string[] to avoid unknown type errors
    const values = (Object.values(c) as string[]).map((v: string) => parseFloat(v));
    const sumOfBoxes = values.reduce((a, b) => a + b, 0);

    // Global CDR is complex to calculate algorithmically without a full table,
    // but Sum of Boxes (CDR-SB) is a standard metric.
    // Range 0-18.
    let status = '';
    if (sumOfBoxes === 0) status = 'Normal';
    else if (sumOfBoxes <= 4.0) status = 'Questionável / Muito Leve';
    else if (sumOfBoxes <= 9.0) status = 'Leve';
    else if (sumOfBoxes <= 15.5) status = 'Moderado';
    else status = 'Grave';

    updateScale('cdrScale', `CDR Sum of Boxes: ${sumOfBoxes} (${status})`);
  };

  // --- THI Logic ---
  const updateTHI = (questionId: string, value: string) => {
    updateData({
      scales: {
        ...data.scales,
        thi: { ...data.scales.thi, [questionId]: value }
      }
    });
  };

  const calculateTHI = () => {
    const t = data.scales.thi;
    const values = (Object.values(t) as string[]).map(v => parseInt(v || '0'));
    const total = values.reduce((a, b) => a + b, 0);

    let status = '';
    if (total <= 16) status = 'Grau leve (Negligenciável)';
    else if (total <= 36) status = 'Leve';
    else if (total <= 56) status = 'Moderado';
    else if (total <= 76) status = 'Severo';
    else status = 'Catastrófico';

    updateScale('thiScale', `THI (Zumbido): ${total} pontos - ${status}`);
  };

  // --- CSI (Central Sensitization) Logic ---
  const updateCSIPartA = (qKey: string, val: string) => {
    updateData({
      scales: {
        ...data.scales,
        csi: {
          ...data.scales.csi,
          partA: { ...data.scales.csi.partA, [qKey]: val }
        }
      }
    });
  };

  const updateCSIPartB = (dKey: string, field: 'checked' | 'year', val: any) => {
    updateData({
      scales: {
        ...data.scales,
        csi: {
          ...data.scales.csi,
          partB: {
            ...data.scales.csi.partB,
            [dKey]: { ...data.scales.csi.partB[dKey], [field]: val }
          }
        }
      }
    });
  };

  const calculateCSI = () => {
    const partA = data.scales.csi.partA;
    const values = (Object.values(partA) as string[]).map(v => parseInt(v || '0'));
    const total = values.reduce((a, b) => a + b, 0);

    let status = '';
    if (total < 30) status = 'Subclínico';
    else if (total <= 39) status = 'Leve';
    else if (total <= 49) status = 'Moderado';
    else if (total <= 59) status = 'Severo';
    else status = 'Extremo';

    updateScale('csiScale', `BP-CSI (Sensibilização): ${total} pontos - ${status}`);
  };

  // --- ASRS (ADHD) Logic ---
  const updateASRS = (qKey: string, val: string) => {
    updateData({
      scales: {
        ...data.scales,
        asrs: { ...data.scales.asrs, [qKey]: val }
      }
    });
  };

  const calculateASRS = () => {
    const asrs = data.scales.asrs;
    const values = (Object.values(asrs) as string[]).map(v => parseInt(v || '0'));
    const total = values.reduce((a, b) => a + b, 0);

    // Part A analysis: 4 or more items in Part A (q1-q6) marked as 3 or 4.
    let partACount = 0;
    for (let i = 1; i <= 6; i++) {
      if (parseInt(asrs[`q${i}`] || '0') >= 3) {
        partACount++;
      }
    }

    let status = '';
    if (total <= 16) status = 'Baixa probabilidade';
    else if (total <= 30) status = 'Risco leve';
    else if (total <= 45) status = 'Risco moderado';
    else status = 'Alto risco de TDAH';

    let screeningResult = partACount >= 4 ? 'Alta Suspeita Clínica (Triagem Positiva)' : 'Triagem Negativa';

    updateScale('asrsScale', `ASRS (TDAH): ${total} pontos - ${status} | ${screeningResult}`);
  };


  // Effects to recalc on change
  useEffect(() => { calculatePSQI(); }, [data.scales.psqi]);
  useEffect(() => { calculateHamilton(); }, [data.scales.hamilton]);
  useEffect(() => { calculateHamD(); }, [data.scales.hamiltonDepression]);
  useEffect(() => { calculateABC(); }, [data.scales.abc]);
  useEffect(() => { calculateCDR(); }, [data.scales.cdr]);
  useEffect(() => { calculateTHI(); }, [data.scales.thi]);
  useEffect(() => { calculateCSI(); }, [data.scales.csi]);
  useEffect(() => { calculateASRS(); }, [data.scales.asrs]);


  const ScaleInput = ({ label, valueKey, visible, placeholder = "Pontuação / Resultado" }: any) => {
    if (!visible) return null;
    return (
      <div className="bg-slate-50 p-4 rounded border border-slate-200 animate-fade-in">
        <label className="font-semibold text-slate-700 block mb-2">{label}</label>
        <input
          type="text"
          className="w-full border p-2 rounded"
          placeholder={placeholder}
          value={(data.scales as any)[valueKey] || ''}
          onChange={(e) => updateScale(valueKey, e.target.value)}
        />
      </div>
    );
  };

  const PSQIOption = ({ label, field }: { label: string, field: keyof PSQIData }) => (
    <div className="mb-2">
      <label className="block text-sm text-slate-700 font-medium mb-1">{label}</label>
      <select 
        value={data.scales.psqi[field] as string} 
        onChange={(e) => updatePSQI(field, e.target.value)}
        className="w-full border p-2 rounded text-sm bg-white"
      >
        <option value="0">Nenhuma vez no último mês</option>
        <option value="1">Menos de uma vez por semana</option>
        <option value="2">Uma ou duas vezes por semana</option>
        <option value="3">Três ou mais vezes por semana</option>
      </select>
    </div>
  );

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-500 italic mb-4">
        As escalas abaixo são exibidas automaticamente com base nas palavras-chave encontradas em <strong>todo o prontuário</strong> (Anamnese, HDA, Patologias). A análise considera sinônimos e variações de escrita.
      </p>
      
      {/* PSQI Section */}
      <div className="bg-white border-2 border-blue-100 rounded-lg overflow-hidden shadow-sm">
        <div 
          className="bg-blue-50 p-4 flex justify-between items-center cursor-pointer hover:bg-blue-100 transition-colors"
          onClick={() => setShowPSQI(!showPSQI)}
        >
          <div className="flex items-center gap-2 font-bold text-blue-900">
             <Calculator size={18}/> Índice de Qualidade do Sono de Pittsburgh (PSQI)
          </div>
          {showPSQI ? <ChevronUp size={20}/> : <ChevronDown size={20}/>}
        </div>
        
        {showPSQI && (
          <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50">
            <div className="col-span-full bg-blue-100 p-2 rounded text-blue-800 text-sm mb-2 text-center">
              Responda referente à maioria dos dias e noites do <strong>último mês</strong>.
            </div>

            <div className="space-y-3">
               <h5 className="font-bold text-slate-700 border-b pb-1">Rotina</h5>
               <div>
                  <label className="block text-sm font-medium">Horário de deitar usual</label>
                  <input type="time" className="border p-2 rounded w-full" value={data.scales.psqi.q1} onChange={(e) => updatePSQI('q1', e.target.value)} />
               </div>
               <div>
                  <label className="block text-sm font-medium">Minutos para adormecer</label>
                  <input type="number" className="border p-2 rounded w-full" placeholder="Ex: 30" value={data.scales.psqi.q2} onChange={(e) => updatePSQI('q2', e.target.value)} />
               </div>
               <div>
                  <label className="block text-sm font-medium">Horário de acordar usual</label>
                  <input type="time" className="border p-2 rounded w-full" value={data.scales.psqi.q3} onChange={(e) => updatePSQI('q3', e.target.value)} />
               </div>
               <div>
                  <label className="block text-sm font-medium">Horas de sono por noite</label>
                  <input type="number" className="border p-2 rounded w-full" placeholder="Ex: 6.5" value={data.scales.psqi.q4} onChange={(e) => updatePSQI('q4', e.target.value)} />
               </div>
            </div>

            <div className="space-y-3">
               <h5 className="font-bold text-slate-700 border-b pb-1">Qualidade Subjetiva (Q6)</h5>
               <select 
                  className="border p-2 rounded w-full"
                  value={data.scales.psqi.q6}
                  onChange={(e) => updatePSQI('q6', e.target.value)}
                >
                  <option value="0">Muito boa</option>
                  <option value="1">Boa</option>
                  <option value="2">Ruim</option>
                  <option value="3">Muito ruim</option>
               </select>

               <h5 className="font-bold text-slate-700 border-b pb-1 pt-2">Medicamentos (Q7)</h5>
               <PSQIOption label="Uso de remédio para dormir" field="q7" />
            </div>

            <div className="col-span-full grid grid-cols-1 md:grid-cols-2 gap-4">
                <h5 className="col-span-full font-bold text-slate-700 border-b pb-1 mt-2">Distúrbios do Sono (Frequência)</h5>
                <PSQIOption label="Demorar >30min para dormir" field="q5a" />
                <PSQIOption label="Acordar no meio da noite/cedo" field="q5b" />
                <PSQIOption label="Levantar para ir ao banheiro" field="q5c" />
                <PSQIOption label="Dificuldade para respirar" field="q5d" />
                <PSQIOption label="Tossir ou ressonar alto" field="q5e" />
                <PSQIOption label="Sentir muito frio" field="q5f" />
                <PSQIOption label="Sentir muito calor" field="q5g" />
                <PSQIOption label="Sonhos ruins / pesadelos" field="q5h" />
                <PSQIOption label="Sentir dores" field="q5i" />
                <PSQIOption label="Outra razão (perturbação)" field="q5j" />
            </div>

            <div className="col-span-full grid grid-cols-1 md:grid-cols-2 gap-4">
                <h5 className="col-span-full font-bold text-slate-700 border-b pb-1 mt-2">Disfunção Diurna</h5>
                <PSQIOption label="Dificuldade em ficar acordado" field="q8" />
                <PSQIOption label="Falta de entusiasmo" field="q9" />
            </div>
            
          </div>
        )}
      </div>

      {/* CDR Section - Conditionally Shown based on Keywords */}
      {recommendCDR && (
        <div className="bg-white border-2 border-orange-200 rounded-lg overflow-hidden shadow-sm mt-4 animate-fade-in">
          <div 
            className="bg-orange-50 p-4 flex justify-between items-center cursor-pointer hover:bg-orange-100 transition-colors"
            onClick={() => setShowCDR(!showCDR)}
          >
            <div className="flex items-center gap-2 font-bold text-orange-900">
              <Calculator size={18}/> Avaliação Clínica de Demência (CDR)
            </div>
            {showCDR ? <ChevronUp size={20}/> : <ChevronDown size={20}/>}
          </div>

          {showCDR && (
            <div className="p-4 bg-slate-50 space-y-4">
              <div className="bg-orange-100 p-2 rounded text-orange-800 text-sm mb-2 text-center border border-orange-200">
                Avalie cada domínio. A pontuação de Memória é determinante para o escore global.
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {CDR_DOMAINS.map((domain) => (
                  <div key={domain.id} className="bg-white p-3 rounded border shadow-sm">
                    <strong className="text-slate-700 block mb-1">{domain.title}</strong>
                    <p className="text-xs text-slate-500 mb-2">{domain.desc}</p>
                    <select
                      className="border p-2 rounded text-sm w-full bg-slate-50"
                      value={data.scales.cdr[domain.id as keyof CDRData]}
                      onChange={(e) => updateCDR(domain.id as keyof CDRData, e.target.value)}
                    >
                      <option value="0">0 - Normal</option>
                      <option value="0.5">0.5 - Dúvida / Muito Leve</option>
                      <option value="1">1 - Leve</option>
                      <option value="2">2 - Moderado</option>
                      <option value="3">3 - Grave</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* BP-CSI Section (Sensibilização Central) - Conditionally Shown */}
      {recommendCSI && (
        <div className="bg-white border-2 border-rose-200 rounded-lg overflow-hidden shadow-sm mt-4 animate-fade-in">
          <div 
            className="bg-rose-50 p-4 flex justify-between items-center cursor-pointer hover:bg-rose-100 transition-colors"
            onClick={() => setShowCSI(!showCSI)}
          >
            <div className="flex items-center gap-2 font-bold text-rose-900">
              <Thermometer size={18}/> Questionário de Sensibilização Central (BP-CSI)
            </div>
            {showCSI ? <ChevronUp size={20}/> : <ChevronDown size={20}/>}
          </div>

          {showCSI && (
            <div className="p-4 bg-slate-50 space-y-6">
              <div className="bg-rose-100 p-2 rounded text-rose-800 text-sm mb-2 text-center border border-rose-200">
                Parte A: Sintomas diários ou frequentes nos últimos 3 meses.
              </div>

              {/* Parte A */}
              <div className="space-y-3">
                <h5 className="font-bold text-slate-700 border-b pb-1">PARTE A - Sintomas</h5>
                {CSI_QUESTIONS.map((text, idx) => {
                  const qKey = `q${idx + 1}`;
                  return (
                    <div key={qKey} className="bg-white p-3 rounded border shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-2">
                      <span className="text-sm text-slate-700 flex-1">
                        <strong>{idx + 1}.</strong> {text}
                      </span>
                      <div className="flex gap-1 min-w-[200px]">
                        {[0, 1, 2, 3, 4].map((val) => (
                          <label key={val} className={`
                            flex-1 text-center text-xs py-1.5 px-1 rounded cursor-pointer border transition-all
                            ${data.scales.csi.partA[qKey] === String(val)
                              ? 'bg-rose-100 border-rose-300 text-rose-900 font-bold' 
                              : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'}
                          `}>
                            <input 
                              type="radio" 
                              name={`csi-${qKey}`} 
                              value={val} 
                              checked={data.scales.csi.partA[qKey] === String(val)}
                              onChange={() => updateCSIPartA(qKey, String(val))}
                              className="hidden"
                            />
                            {val}
                          </label>
                        ))}
                      </div>
                    </div>
                  );
                })}
                <div className="text-xs text-right text-slate-500">
                  0=Nunca, 1=Raramente, 2=Às vezes, 3=Frequentemente, 4=Sempre
                </div>
              </div>

              {/* Parte B */}
              <div className="space-y-3 pt-4 border-t">
                <h5 className="font-bold text-slate-700 border-b pb-1">PARTE B - Diagnósticos Prévios</h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {CSI_DIAGNOSES.map((diag, idx) => {
                    const dKey = `d${idx + 1}`;
                    return (
                      <div key={dKey} className="bg-white p-2 rounded border flex items-center gap-3">
                        <input 
                          type="checkbox" 
                          checked={data.scales.csi.partB[dKey]?.checked || false}
                          onChange={(e) => updateCSIPartB(dKey, 'checked', e.target.checked)}
                          className="w-4 h-4 text-rose-600 rounded"
                        />
                        <div className="flex-1">
                          <span className="text-sm block leading-tight">{diag}</span>
                          {data.scales.csi.partB[dKey]?.checked && (
                            <input 
                              type="text" 
                              placeholder="Ano do diagnóstico"
                              className="mt-1 w-full text-xs border p-1 rounded"
                              value={data.scales.csi.partB[dKey]?.year || ''}
                              onChange={(e) => updateCSIPartB(dKey, 'year', e.target.value)}
                            />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ASRS (ADHD) Section - Conditionally Shown */}
      {recommendASRS && (
        <div className="bg-white border-2 border-indigo-200 rounded-lg overflow-hidden shadow-sm mt-4 animate-fade-in">
          <div 
            className="bg-indigo-50 p-4 flex justify-between items-center cursor-pointer hover:bg-indigo-100 transition-colors"
            onClick={() => setShowASRS(!showASRS)}
          >
            <div className="flex items-center gap-2 font-bold text-indigo-900">
              <Lightbulb size={18}/> Escala de TDAH – ASRS v1.1
            </div>
            {showASRS ? <ChevronUp size={20}/> : <ChevronDown size={20}/>}
          </div>

          {showASRS && (
            <div className="p-4 bg-slate-50 space-y-6">
              <div className="bg-indigo-100 p-2 rounded text-indigo-800 text-sm mb-2 text-center border border-indigo-200">
                Parte A (1-6): Triagem. 4 ou mais respostas "Frequentemente/Muito Freq." sugerem alta suspeita.
              </div>

              <div className="space-y-3">
                {ASRS_QUESTIONS.map((q) => {
                  const isPartA = q.part === 'A';
                  return (
                    <div key={q.id} className={`bg-white p-3 rounded border shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-2 ${isPartA ? 'border-indigo-100' : ''}`}>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${isPartA ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-500'}`}>
                            Parte {q.part}
                          </span>
                          <span className="text-sm text-slate-700">{q.text}</span>
                        </div>
                      </div>
                      <div className="flex gap-1 min-w-[200px]">
                        {[0, 1, 2, 3, 4].map((val) => (
                          <label key={val} className={`
                            flex-1 text-center text-xs py-1.5 px-1 rounded cursor-pointer border transition-all
                            ${data.scales.asrs[q.id] === String(val)
                              ? 'bg-indigo-100 border-indigo-300 text-indigo-900 font-bold' 
                              : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'}
                          `}>
                            <input 
                              type="radio" 
                              name={`asrs-${q.id}`} 
                              value={val} 
                              checked={data.scales.asrs[q.id] === String(val)}
                              onChange={() => updateASRS(q.id, String(val))}
                              className="hidden"
                            />
                            {val}
                          </label>
                        ))}
                      </div>
                    </div>
                  );
                })}
                <div className="text-xs text-right text-slate-500">
                  0=Nunca, 1=Raramente, 2=Às vezes, 3=Frequentemente, 4=Muito frequentemente
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* THI Section - Conditionally Shown based on Keywords */}
      {recommendTHI && (
        <div className="bg-white border-2 border-cyan-200 rounded-lg overflow-hidden shadow-sm mt-4 animate-fade-in">
          <div 
            className="bg-cyan-50 p-4 flex justify-between items-center cursor-pointer hover:bg-cyan-100 transition-colors"
            onClick={() => setShowTHI(!showTHI)}
          >
            <div className="flex items-center gap-2 font-bold text-cyan-900">
              <Ear size={18}/> Tinnitus Handicap Inventory (THI)
            </div>
            {showTHI ? <ChevronUp size={20}/> : <ChevronDown size={20}/>}
          </div>

          {showTHI && (
            <div className="p-4 bg-slate-50 space-y-4">
              <div className="bg-cyan-100 p-2 rounded text-cyan-800 text-sm mb-2 text-center border border-cyan-200">
                Avalie o impacto do zumbido. Sim = 4 | Às vezes = 2 | Não = 0
              </div>

              <div className="space-y-2">
                {THI_QUESTIONS.map((q) => (
                  <div key={q.id} className="bg-white p-3 rounded border shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">{q.cat}</span>
                        <span className="text-sm text-slate-700">{q.text}</span>
                      </div>
                    </div>
                    <div className="flex gap-2 min-w-[180px]">
                      {['0', '2', '4'].map((val) => (
                        <label key={val} className={`
                          flex-1 text-center text-xs py-1.5 px-2 rounded cursor-pointer border transition-all
                          ${data.scales.thi[q.id] === val 
                            ? 'bg-cyan-100 border-cyan-300 text-cyan-900 font-bold' 
                            : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'}
                        `}>
                          <input 
                            type="radio" 
                            name={q.id} 
                            value={val} 
                            checked={data.scales.thi[q.id] === val}
                            onChange={() => updateTHI(q.id, val)}
                            className="hidden"
                          />
                          {val === '0' ? 'Não' : val === '2' ? 'Às vezes' : 'Sim'}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ABC Scale Section - Conditionally Shown based on Keywords */}
      {showABCScale && (
      <div className="bg-white border-2 border-teal-200 rounded-lg overflow-hidden shadow-sm mt-4 animate-fade-in">
        <div 
          className="bg-teal-50 p-4 flex justify-between items-center cursor-pointer hover:bg-teal-100 transition-colors"
          onClick={() => setShowABC(!showABC)}
        >
          <div className="flex items-center gap-2 font-bold text-teal-900">
             <Calculator size={18}/> Escala de Comportamento Autístico (ABC)
          </div>
          {showABC ? <ChevronUp size={20}/> : <ChevronDown size={20}/>}
        </div>
        
        {showABC && (
          <div className="p-4 bg-slate-50">
            <div className="bg-teal-100 p-2 rounded text-teal-800 text-sm mb-4 text-center border border-teal-200">
              Marque os itens observados. A pontuação é somada automaticamente.
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ABC_QUESTIONS.map((q) => (
                <div key={q.id} className="bg-white p-3 rounded border shadow-sm flex items-start gap-3 hover:bg-slate-50 transition-colors">
                  <input 
                    type="checkbox" 
                    id={q.id} 
                    className="mt-1 w-5 h-5 text-teal-600 rounded focus:ring-teal-500"
                    checked={data.scales.abc[q.id] || false}
                    onChange={(e) => updateABC(q.id, e.target.checked)}
                  />
                  <label htmlFor={q.id} className="text-sm cursor-pointer select-none">
                    <span className="font-medium text-slate-800 block mb-0.5">{q.text}</span>
                    <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full border">
                      Peso: {q.weight} | Cat: {q.cat}
                    </span>
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      )}

      {/* Hamilton Anxiety Scale Section - Conditionally Shown based on Keywords */}
      {showAnxiety && (
      <div className="bg-white border-2 border-purple-100 rounded-lg overflow-hidden shadow-sm mt-4 animate-fade-in">
        <div 
          className="bg-purple-50 p-4 flex justify-between items-center cursor-pointer hover:bg-purple-100 transition-colors"
          onClick={() => setShowHamilton(!showHamilton)}
        >
          <div className="flex items-center gap-2 font-bold text-purple-900">
             <Calculator size={18}/> Escala de Ansiedade de Hamilton (HAM-A)
          </div>
          {showHamilton ? <ChevronUp size={20}/> : <ChevronDown size={20}/>}
        </div>
        
        {showHamilton && (
          <div className="p-4 bg-slate-50 space-y-4">
            <div className="bg-purple-100 p-2 rounded text-purple-800 text-sm mb-2 text-center">
              Pontuação: 0 = Ausente | 1 = Leve | 2 = Moderado | 3 = Grave | 4 = Incapacitante
            </div>
            
            <div className="grid grid-cols-1 gap-4">
              {HAMILTON_QUESTIONS.map((q) => (
                <div key={q.id} className="bg-white p-3 rounded border shadow-sm">
                   <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                      <div className="flex-1">
                        <strong className="text-slate-700 block">{q.title}</strong>
                        <span className="text-xs text-slate-500">{q.desc}</span>
                      </div>
                      <select
                        className="border p-2 rounded text-sm bg-slate-50 min-w-[120px]"
                        value={data.scales.hamilton[q.id as keyof HamiltonData] || '0'}
                        onChange={(e) => updateHamilton(q.id as keyof HamiltonData, e.target.value)}
                      >
                         <option value="0">0 - Ausente</option>
                         <option value="1">1 - Leve</option>
                         <option value="2">2 - Moderado</option>
                         <option value="3">3 - Grave</option>
                         <option value="4">4 - Incapacitante</option>
                      </select>
                   </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      )}

      {/* Hamilton Depression Scale (HAM-D) Section - Conditionally Shown based on Keywords */}
      {showDepression && (
      <div className="bg-white border-2 border-slate-200 rounded-lg overflow-hidden shadow-sm mt-4 animate-fade-in">
        <div 
          className="bg-slate-100 p-4 flex justify-between items-center cursor-pointer hover:bg-slate-200 transition-colors"
          onClick={() => setShowHamD(!showHamD)}
        >
          <div className="flex items-center gap-2 font-bold text-slate-800">
             <Calculator size={18}/> Escala de Depressão de Hamilton (HAM-D)
          </div>
          {showHamD ? <ChevronUp size={20}/> : <ChevronDown size={20}/>}
        </div>
        
        {showHamD && (
          <div className="p-4 bg-slate-50 space-y-4">
            <div className="bg-white p-2 rounded text-slate-600 text-sm mb-2 text-center border border-slate-200">
              Selecione a opção que melhor descreve o estado do paciente.
            </div>
            
            <div className="grid grid-cols-1 gap-4">
              {HAM_D_QUESTIONS.map((q) => (
                <div key={q.id} className="bg-white p-3 rounded border shadow-sm">
                   <div className="flex flex-col gap-2">
                      <strong className="text-slate-700 block">{q.title}</strong>
                      <select
                        className="border p-2 rounded text-sm bg-slate-50 w-full"
                        value={data.scales.hamiltonDepression[q.id as keyof HamiltonDepressionData] || '0'}
                        onChange={(e) => updateHamD(q.id as keyof HamiltonDepressionData, e.target.value)}
                      >
                         {q.options.map((opt, idx) => (
                           <option key={idx} value={opt.split('.')[0]}>{opt}</option>
                         ))}
                      </select>
                   </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      )}

      <ScaleInput label="Resultado PSQI" valueKey="sleepScale" visible={true} placeholder="Resultado calculado..." />
      <ScaleInput label="Resultado CDR" valueKey="cdrScale" visible={recommendCDR} placeholder="Resultado calculado..." />
      <ScaleInput label="Resultado ASRS (TDAH)" valueKey="asrsScale" visible={recommendASRS} placeholder="Resultado calculado..." />
      <ScaleInput label="Resultado BP-CSI (Sensibilização)" valueKey="csiScale" visible={recommendCSI} placeholder="Resultado calculado..." />
      <ScaleInput label="Resultado THI (Zumbido)" valueKey="thiScale" visible={recommendTHI} placeholder="Resultado calculado..." />
      <ScaleInput label="Resultado ABC (Autismo)" valueKey="abcScale" visible={showABCScale} placeholder="Resultado calculado..." />
      <ScaleInput label="Resultado Hamilton (Ansiedade)" valueKey="anxietyScale" visible={showAnxiety} placeholder="Resultado calculado..." />
      <ScaleInput label="Resultado Hamilton (Depressão)" valueKey="depressionScale" visible={showDepression} placeholder="Resultado calculado..." />
      
      <ScaleInput label="Escala de Fibromialgia (FIQ)" valueKey="fibroScale" visible={showFibro} />
      <ScaleInput label="Escala ABC (Activities-specific Balance Confidence)" valueKey="balanceScale" visible={showBalanceABC} />
      
      {!showAnxiety && !showDepression && !showFibro && !recommendCSI && !recommendCDR && !showBalanceABC && !showABCScale && !recommendTHI && !recommendASRS && (
        <div className="p-4 bg-green-50 text-green-700 rounded border border-green-100">
          Nenhuma escala específica indicada além da Escala do Sono, baseada nos relatos atuais.
        </div>
      )}
    </div>
  );
};

// --- 5. Contraindicações ---
export const SectionContraindications: React.FC<SectionProps> = ({ data, updateData }) => {
  const toggle = (category: keyof Contraindications, field: string) => {
    updateData({
      contraindications: {
        ...data.contraindications,
        [category]: {
          ...data.contraindications[category],
          [field]: !(data.contraindications[category] as any)[field]
        }
      }
    });
  };

  const Group = ({ title, catKey, fields }: { title: string, catKey: keyof Contraindications, fields: { key: string, label: string }[] }) => (
    <div className="bg-white p-4 rounded border shadow-sm">
      <h5 className="font-bold text-slate-700 mb-3 border-b pb-1 flex items-center gap-2">
        <AlertTriangle size={16} className="text-amber-500" /> {title}
      </h5>
      <div className="space-y-2">
        {fields.map(f => (
          <label key={f.key} className="flex items-center gap-2 cursor-pointer hover:bg-slate-50 p-1 rounded">
            <input 
              type="checkbox" 
              checked={(data.contraindications[catKey] as any)[f.key]} 
              onChange={() => toggle(catKey, f.key)}
              className="w-4 h-4 text-red-600 rounded focus:ring-red-500"
            />
            <span className={`text-sm ${ (data.contraindications[catKey] as any)[f.key] ? 'text-red-700 font-bold' : 'text-slate-600' }`}>
              {f.label}
            </span>
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="bg-red-50 border border-red-100 p-4 rounded text-red-800 text-sm flex items-center gap-2">
        <AlertOctagon size={20} />
        Marque as condições presentes. O sistema alertará sobre riscos na impressão clínica.
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Group 
          title="tDCS / tACS" 
          catKey="tdcs_tacs"
          fields={[
            { key: 'metalImplantsHead', label: 'Implantes metálicos na cabeça' },
            { key: 'auditoryProsthesis', label: 'Prótese auditiva (Coclear)' },
            { key: 'epilepsy', label: 'Histórico de Epilepsia' },
            { key: 'recentTrauma', label: 'Trauma craniano recente' },
            { key: 'scalpWounds', label: 'Feridas no couro cabeludo' },
            { key: 'pacemaker', label: 'Marcapasso cardíaco' },
            { key: 'brainTumors', label: 'Tumores cerebrais' },
          ]}
        />
        <Group 
          title="tVNS (Vago)" 
          catKey="tvns"
          fields={[
            { key: 'arrhythmia', label: 'Arritmia cardíaca' },
            { key: 'pacemaker', label: 'Marcapasso' },
            { key: 'epilepsy', label: 'Epilepsia' },
            { key: 'earInfection', label: 'Infecção/ferida no ouvido' },
          ]}
        />
        <Group 
          title="Binaural Beats" 
          catKey="binaural"
          fields={[
            { key: 'auditoryHypersensitivity', label: 'Hipersensibilidade auditiva' },
            { key: 'dizziness', label: 'Tontura / Vertigem' },
            { key: 'photosensitiveEpilepsy', label: 'Epilepsia fotossensível' },
          ]}
        />
        <Group 
          title="Biofeedback VFC" 
          catKey="biofeedback"
          fields={[
            { key: 'severeArrhythmia', label: 'Arritmia grave' },
            { key: 'pacemaker', label: 'Marcapasso (interferência)' },
          ]}
        />
        <Group 
          title="Neurofeedback" 
          catKey="neurofeedback"
          fields={[
            { key: 'uncontrolledEpilepsy', label: 'Epilepsia não controlada' },
            { key: 'severePsychiatric', label: 'Surto psicótico agudo' },
          ]}
        />
      </div>
    </div>
  );
};

// --- 6. Protocolo ---
export const SectionProtocol: React.FC<SectionProps> = ({ data, updateData }) => {
  const updateProto = (field: keyof Protocol, val: any) => {
    updateData({ protocol: { ...data.protocol, [field]: val } });
  };
  const updateParam = (field: string, val: string) => {
    updateData({ protocol: { ...data.protocol, parameters: { ...data.protocol.parameters, [field]: val } } });
  };
  const updateSched = (field: string, val: string) => {
    updateData({ protocol: { ...data.protocol, schedule: { ...data.protocol.schedule, [field]: val } } });
  };
  const toggleTech = (tech: string) => {
    const current = data.protocol.techniques;
    const next = current.includes(tech) 
      ? current.filter(t => t !== tech)
      : [...current, tech];
    updateProto('techniques', next);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded shadow-sm border">
        <h4 className="font-bold text-slate-700 mb-3 flex items-center gap-2">
          <Zap size={18} className="text-yellow-600" /> Técnicas Sugeridas
        </h4>
        <div className="flex flex-wrap gap-2">
          {TECHNIQUE_OPTIONS.map(tech => (
            <button
              key={tech}
              onClick={() => toggleTech(tech)}
              className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                data.protocol.techniques.includes(tech)
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {tech}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow-sm border grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="col-span-full">
           <label className="block text-sm font-bold text-slate-500 uppercase mb-1">Objetivos Terapêuticos</label>
           <textarea 
             className="w-full border p-2 rounded h-20"
             value={data.protocol.objectives}
             onChange={e => updateProto('objectives', e.target.value)}
           />
        </div>
        
        <div>
           <h5 className="font-bold text-slate-700 mb-2 border-b">Parâmetros</h5>
           <div className="space-y-2">
             <input type="text" placeholder="Montagem / Localização" className="w-full border p-2 rounded text-sm" value={data.protocol.parameters.montage} onChange={e => updateParam('montage', e.target.value)} />
             <input type="text" placeholder="Intensidade" className="w-full border p-2 rounded text-sm" value={data.protocol.parameters.intensity} onChange={e => updateParam('intensity', e.target.value)} />
             <input type="text" placeholder="Duração da Sessão" className="w-full border p-2 rounded text-sm" value={data.protocol.parameters.duration} onChange={e => updateParam('duration', e.target.value)} />
             <input type="text" placeholder="Frequência (Hz ou outro)" className="w-full border p-2 rounded text-sm" value={data.protocol.parameters.frequency} onChange={e => updateParam('frequency', e.target.value)} />
           </div>
        </div>

        <div>
           <h5 className="font-bold text-slate-700 mb-2 border-b">Agendamento</h5>
           <div className="space-y-2">
             <input type="text" placeholder="Frequência Semanal (ex: 2x/semana)" className="w-full border p-2 rounded text-sm" value={data.protocol.schedule.weekly} onChange={e => updateSched('weekly', e.target.value)} />
             <input type="text" placeholder="Total de Sessões Previstas" className="w-full border p-2 rounded text-sm" value={data.protocol.schedule.total} onChange={e => updateSched('total', e.target.value)} />
           </div>
           
           <h5 className="font-bold text-slate-700 mb-2 border-b mt-4">Observações</h5>
           <textarea 
             className="w-full border p-2 rounded h-20 text-sm"
             value={data.protocol.notes}
             onChange={e => updateProto('notes', e.target.value)}
           />
        </div>
      </div>
    </div>
  );
};

// --- 7. Evolução ---
export const SectionEvolution: React.FC<SectionProps> = ({ data, updateData }) => {
  const [newEvo, setNewEvo] = useState<Partial<Evolution>>({
    date: new Date().toISOString().split('T')[0],
    technique: '',
    parameters: '',
    response: '',
    adverseEffects: '',
    generalEvolution: '',
    adjustments: '',
    metrics: { pain: 5, mood: 5, sleep: 5 }
  });

  const addEvolution = () => {
    const evolution: Evolution = {
      id: Date.now().toString(),
      date: newEvo.date || '',
      technique: newEvo.technique || '',
      parameters: newEvo.parameters || '',
      response: newEvo.response || '',
      adverseEffects: newEvo.adverseEffects || '',
      generalEvolution: newEvo.generalEvolution || '',
      adjustments: newEvo.adjustments || '',
      metrics: newEvo.metrics || { pain: 5, mood: 5, sleep: 5 }
    };
    updateData({ evolutions: [evolution, ...data.evolutions] });
    setNewEvo({ 
      date: new Date().toISOString().split('T')[0],
      technique: '',
      parameters: '',
      response: '',
      adverseEffects: '',
      generalEvolution: '',
      adjustments: '',
      metrics: { pain: 5, mood: 5, sleep: 5 }
    });
  };

  const updateEvo = (id: string, field: keyof Evolution, val: any) => {
    const updated = data.evolutions.map(evo => 
      evo.id === id ? { ...evo, [field]: val } : evo
    );
    updateData({ evolutions: updated });
  };

  const removeEvo = (id: string) => {
    if (confirm('Remover esta evolução?')) {
      updateData({ evolutions: data.evolutions.filter(e => e.id !== id) });
    }
  };

  // Simple SVG Line Chart Component
  const EvolutionChart = () => {
    if (data.evolutions.length < 2) return null;

    const sortedEvos = [...data.evolutions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const width = 600;
    const height = 200;
    const padding = 20;
    
    // Normalize data points
    const points = sortedEvos.map((evo, i) => {
      const x = padding + (i / (sortedEvos.length - 1)) * (width - 2 * padding);
      const metrics = evo.metrics || { pain: 0, mood: 0, sleep: 0 };
      // Y axis is inverted in SVG (0 is top)
      // Scale 0-10 to height-0
      const yPain = height - padding - (metrics.pain / 10) * (height - 2 * padding);
      const yMood = height - padding - (metrics.mood / 10) * (height - 2 * padding);
      const ySleep = height - padding - (metrics.sleep / 10) * (height - 2 * padding);
      return { x, yPain, yMood, ySleep, date: evo.date };
    });

    const makePath = (key: 'yPain' | 'yMood' | 'ySleep') => {
      return points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p[key]}`).join(' ');
    };

    return (
      <div className="bg-white p-4 rounded shadow-sm border mb-6 overflow-hidden">
        <h5 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
          <TrendingUp size={18} className="text-blue-600"/> Gráfico de Evolução
        </h5>
        <div className="flex gap-4 text-xs mb-2 justify-center">
          <span className="flex items-center gap-1"><div className="w-3 h-3 bg-red-500 rounded-full"></div> Dor (0-10)</span>
          <span className="flex items-center gap-1"><div className="w-3 h-3 bg-green-500 rounded-full"></div> Humor (0-10)</span>
          <span className="flex items-center gap-1"><div className="w-3 h-3 bg-blue-500 rounded-full"></div> Sono (0-10)</span>
        </div>
        <div className="w-full overflow-x-auto">
          <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} className="min-w-[600px]">
            {/* Grid lines */}
            {[0, 2.5, 5, 7.5, 10].map(val => {
              const y = height - padding - (val / 10) * (height - 2 * padding);
              return <line key={val} x1={padding} y1={y} x2={width - padding} y2={y} stroke="#e2e8f0" strokeDasharray="4" />;
            })}
            
            {/* Lines */}
            <path d={makePath('yPain')} fill="none" stroke="#ef4444" strokeWidth="2" />
            <path d={makePath('yMood')} fill="none" stroke="#22c55e" strokeWidth="2" />
            <path d={makePath('ySleep')} fill="none" stroke="#3b82f6" strokeWidth="2" />

            {/* Points */}
            {points.map((p, i) => (
              <g key={i}>
                <circle cx={p.x} cy={p.yPain} r="3" fill="#ef4444" />
                <circle cx={p.x} cy={p.yMood} r="3" fill="#22c55e" />
                <circle cx={p.x} cy={p.ySleep} r="3" fill="#3b82f6" />
                <text x={p.x} y={height} fontSize="10" textAnchor="middle" fill="#64748b">{p.date.split('-').slice(1).reverse().join('/')}</text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      
      {/* Chart */}
      <EvolutionChart />

      {/* Add Form */}
      <div className="bg-slate-100 p-4 rounded-lg border border-slate-200">
        <h4 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
           <Plus size={18}/> Nova Evolução
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           <div>
             <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Data</label>
             <input type="date" className="w-full border p-2 rounded" value={newEvo.date} onChange={e => setNewEvo({...newEvo, date: e.target.value})} />
           </div>
           <div>
             <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Técnica Aplicada</label>
             <input type="text" className="w-full border p-2 rounded" placeholder="Ex: tDCS" value={newEvo.technique} onChange={e => setNewEvo({...newEvo, technique: e.target.value})} />
           </div>
           <div className="col-span-full">
             <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Parâmetros Utilizados</label>
             <input type="text" className="w-full border p-2 rounded" placeholder="Ex: 2mA, 20min, Anodo F3..." value={newEvo.parameters} onChange={e => setNewEvo({...newEvo, parameters: e.target.value})} />
           </div>
           
           {/* Metric Sliders */}
           <div className="col-span-full bg-white p-3 rounded border grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-bold text-red-500 uppercase mb-1 flex justify-between">
                  <span>Nível de Dor</span> <span>{newEvo.metrics?.pain}</span>
                </label>
                <input 
                  type="range" min="0" max="10" step="1" 
                  className="w-full accent-red-500"
                  value={newEvo.metrics?.pain || 0}
                  onChange={e => setNewEvo({...newEvo, metrics: { ...newEvo.metrics!, pain: parseInt(e.target.value) }})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-green-600 uppercase mb-1 flex justify-between">
                  <span>Humor (0=Pior, 10=Melhor)</span> <span>{newEvo.metrics?.mood}</span>
                </label>
                <input 
                  type="range" min="0" max="10" step="1" 
                  className="w-full accent-green-600"
                  value={newEvo.metrics?.mood || 0}
                  onChange={e => setNewEvo({...newEvo, metrics: { ...newEvo.metrics!, mood: parseInt(e.target.value) }})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-blue-500 uppercase mb-1 flex justify-between">
                  <span>Qualidade do Sono</span> <span>{newEvo.metrics?.sleep}</span>
                </label>
                <input 
                  type="range" min="0" max="10" step="1" 
                  className="w-full accent-blue-500"
                  value={newEvo.metrics?.sleep || 0}
                  onChange={e => setNewEvo({...newEvo, metrics: { ...newEvo.metrics!, sleep: parseInt(e.target.value) }})}
                />
              </div>
           </div>

           <div>
             <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Resposta à Sessão</label>
             <textarea className="w-full border p-2 rounded h-20" placeholder="Como o paciente reagiu?" value={newEvo.response} onChange={e => setNewEvo({...newEvo, response: e.target.value})} />
           </div>
           <div>
             <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Efeitos Adversos</label>
             <textarea className="w-full border p-2 rounded h-20" placeholder="Houve algum desconforto?" value={newEvo.adverseEffects} onChange={e => setNewEvo({...newEvo, adverseEffects: e.target.value})} />
           </div>
           <div className="col-span-full">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Evolução Geral / Comentários</label>
              <textarea className="w-full border p-2 rounded h-16" value={newEvo.generalEvolution} onChange={e => setNewEvo({...newEvo, generalEvolution: e.target.value})} />
           </div>
        </div>
        <button 
          onClick={addEvolution}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2"
        >
          <Plus size={18}/> Adicionar Registro
        </button>
      </div>

      {data.evolutions.length === 0 && (
        <div className="text-center py-10 text-slate-400 border-2 border-dashed rounded bg-slate-50">
          Nenhuma evolução registrada.
        </div>
      )}

      {data.evolutions.map((evo) => (
        <div key={evo.id} className="bg-white border rounded shadow-sm overflow-hidden animate-fade-in">
          <div className="bg-slate-50 p-3 border-b flex justify-between items-center">
            <div className="flex gap-2 items-center">
               <input 
                 type="date" 
                 className="border p-1 rounded text-sm font-bold text-slate-700 bg-transparent"
                 value={evo.date}
                 onChange={e => updateEvo(evo.id, 'date', e.target.value)}
               />
               {evo.metrics && (
                 <div className="flex gap-2 ml-4 text-xs font-bold">
                   <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded border border-red-200">Dor: {evo.metrics.pain}</span>
                   <span className="bg-green-100 text-green-600 px-2 py-0.5 rounded border border-green-200">Humor: {evo.metrics.mood}</span>
                   <span className="bg-blue-100 text-blue-600 px-2 py-0.5 rounded border border-blue-200">Sono: {evo.metrics.sleep}</span>
                 </div>
               )}
            </div>
            <button onClick={() => removeEvo(evo.id)} className="text-red-500 hover:text-red-700">
              <Trash2 size={18} />
            </button>
          </div>
          <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="col-span-full md:col-span-1">
                <label className="block text-xs font-bold text-slate-500 uppercase">Técnica Aplicada</label>
                <input 
                  type="text" 
                  className="w-full border p-2 rounded mt-1"
                  value={evo.technique}
                  onChange={e => updateEvo(evo.id, 'technique', e.target.value)}
                />
             </div>
             <div className="col-span-full md:col-span-1">
                <label className="block text-xs font-bold text-slate-500 uppercase">Parâmetros Utilizados</label>
                <input 
                  type="text" 
                  className="w-full border p-2 rounded mt-1"
                  value={evo.parameters}
                  onChange={e => updateEvo(evo.id, 'parameters', e.target.value)}
                />
             </div>
             <div className="col-span-full">
                <label className="block text-xs font-bold text-slate-500 uppercase">Resposta Imediata / Relato do Paciente</label>
                <textarea 
                  className="w-full border p-2 rounded mt-1 h-20"
                  value={evo.response}
                  onChange={e => updateEvo(evo.id, 'response', e.target.value)}
                />
             </div>
             <div className="col-span-full md:col-span-1">
                <label className="block text-xs font-bold text-slate-500 uppercase text-red-600">Efeitos Adversos</label>
                <input 
                  type="text" 
                  className="w-full border p-2 rounded mt-1 border-red-100 focus:border-red-300"
                  placeholder="Se houver"
                  value={evo.adverseEffects}
                  onChange={e => updateEvo(evo.id, 'adverseEffects', e.target.value)}
                />
             </div>
             <div className="col-span-full md:col-span-1">
                <label className="block text-xs font-bold text-slate-500 uppercase">Ajustes para Próxima Sessão</label>
                <input 
                  type="text" 
                  className="w-full border p-2 rounded mt-1"
                  value={evo.adjustments}
                  onChange={e => updateEvo(evo.id, 'adjustments', e.target.value)}
                />
             </div>
          </div>
        </div>
      ))}
    </div>
  );
};
