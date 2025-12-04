import { GoogleGenAI } from "@google/genai";
import { PatientRecord } from "../types";

const API_KEY = process.env.API_KEY || '';

export const generateClinicalImpression = async (record: PatientRecord): Promise<string> => {
  if (!API_KEY) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });

  // Filter out sensitive empty fields for cleaner prompt
  const dataSummary = JSON.stringify({
    dados: record.patientData,
    anamnese: record.anamnesis, // Pass the whole detailed object
    patologias: record.pathologies,
    escalas_aplicadas: record.scales,
    contraindicacoes: record.contraindications,
    protocolo: record.protocol,
    evolucoes: record.evolutions
  }, null, 2);

  const prompt = `
    Atue como um especialista sênior em neuromodulação e saúde integrativa.
    Com base nos dados do prontuário abaixo (formato JSON), gere uma IMPRESSÃO CLÍNICA FINAL profissional, estruturada e em Português.
    
    A saída deve conter os seguintes tópicos:
    1. Resumo dos Principais Sintomas
    2. Hipóteses Diagnósticas
    3. Interpretação das Escalas Aplicadas (se houver)
    4. Avaliação de Risco Clínico e Contraindicações
    5. Indicação Terapêutica Sugerida
    6. Observações Adicionais:
       - Analise detalhadamente as contraindicações marcadas, gerando alertas de segurança específicos se houver (ex: risco para tDCS devido a implantes).
       - Se houver histórico de evoluções, analise a tendência de resposta do paciente (melhora progressiva, estagnação, efeitos adversos) e sugira ajustes se necessário.

    Dados do Paciente:
    ${dataSummary}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Não foi possível gerar a impressão clínica.";
  } catch (error) {
    console.error("Erro ao gerar impressão clínica:", error);
    throw error;
  }
};
