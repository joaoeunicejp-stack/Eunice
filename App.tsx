import React, { useState } from 'react';
import { Section, PatientRecord } from './types';
import { INITIAL_RECORD } from './constants';
import {
  SectionPatientData,
  SectionAnamnesis,
  SectionPathologies,
  SectionScales,
  SectionContraindications,
  SectionProtocol,
  SectionEvolution
} from './components/RecordSections';
import { generateClinicalImpression } from './services/geminiService';
import { 
  User, ClipboardList, Stethoscope, Ruler, AlertOctagon, 
  Settings, History, FileText, Loader2, Save, Download 
} from 'lucide-react';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>(Section.PATIENT);
  const [record, setRecord] = useState<PatientRecord>(INITIAL_RECORD);
  const [isGenerating, setIsGenerating] = useState(false);

  const updateRecord = (newData: Partial<PatientRecord>) => {
    setRecord((prev) => ({ ...prev, ...newData }));
  };

  const handleGenerateImpression = async () => {
    setIsGenerating(true);
    setActiveSection(Section.IMPRESSION);
    try {
      const impression = await generateClinicalImpression(record);
      updateRecord({ clinicalImpression: impression });
    } catch (error) {
      alert("Erro ao conectar com a IA. Verifique sua chave de API.");
    } finally {
      setIsGenerating(false);
    }
  };

  const navItems = [
    { id: Section.PATIENT, icon: <User size={18} />, label: 'Dados' },
    { id: Section.ANAMNESIS, icon: <ClipboardList size={18} />, label: 'Anamnese' },
    { id: Section.PATHOLOGIES, icon: <Stethoscope size={18} />, label: 'Patologias' },
    { id: Section.SCALES, icon: <Ruler size={18} />, label: 'Escalas' },
    { id: Section.CONTRAINDICATIONS, icon: <AlertOctagon size={18} />, label: 'Segurança' },
    { id: Section.PROTOCOL, icon: <Settings size={18} />, label: 'Protocolo' },
    { id: Section.EVOLUTION, icon: <History size={18} />, label: 'Evolução' },
    { id: Section.IMPRESSION, icon: <FileText size={18} />, label: 'Impressão Final' },
  ];

  const renderContent = () => {
    const props = { data: record, updateData: updateRecord };
    switch (activeSection) {
      case Section.PATIENT: return <SectionPatientData {...props} />;
      case Section.ANAMNESIS: return <SectionAnamnesis {...props} />;
      case Section.PATHOLOGIES: return <SectionPathologies {...props} />;
      case Section.SCALES: return <SectionScales {...props} />;
      case Section.CONTRAINDICATIONS: return <SectionContraindications {...props} />;
      case Section.PROTOCOL: return <SectionProtocol {...props} />;
      case Section.EVOLUTION: return <SectionEvolution {...props} />;
      case Section.IMPRESSION: 
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-indigo-50 p-4 rounded-lg border border-indigo-100">
              <div>
                <h3 className="text-lg font-bold text-indigo-900">Impressão Clínica Inteligente</h3>
                <p className="text-sm text-indigo-700">Gerado por IA com base em todos os dados preenchidos.</p>
              </div>
              <button 
                onClick={handleGenerateImpression}
                disabled={isGenerating}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2"
              >
                {isGenerating ? <Loader2 className="animate-spin" /> : <FileText size={18} />}
                {record.clinicalImpression ? 'Regerar' : 'Gerar Relatório'}
              </button>
            </div>
            
            {record.clinicalImpression ? (
              <div className="bg-white border rounded-lg p-8 shadow-sm prose prose-indigo max-w-none">
                 <div className="whitespace-pre-wrap font-sans text-slate-800 leading-relaxed">
                   {record.clinicalImpression}
                 </div>
              </div>
            ) : (
              <div className="text-center py-20 text-slate-400 border-2 border-dashed rounded-lg">
                Preencha o prontuário e clique em "Gerar Relatório" para obter a impressão clínica.
              </div>
            )}
          </div>
        );
      default: return null;
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r shadow-sm fixed h-full z-10 hidden md:block overflow-y-auto">
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <span className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">N</span>
            NeuroRecord
          </h1>
          <p className="text-xs text-slate-500 mt-1">Prontuário de Neuromodulação</p>
        </div>
        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`flex items-center gap-3 w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                activeSection === item.id
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Mobile Nav */}
      <div className="md:hidden fixed top-0 w-full bg-white border-b z-20 flex overflow-x-auto p-2">
         {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`flex flex-col items-center justify-center min-w-[70px] p-2 text-[10px] rounded ${
                activeSection === item.id ? 'text-blue-600 bg-blue-50' : 'text-slate-500'
              }`}
            >
              {item.icon}
              <span className="mt-1">{item.label.split(' ')[0]}</span>
            </button>
          ))}
      </div>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8 mt-14 md:mt-0">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">{activeSection}</h2>
            <p className="text-slate-500 text-sm">
              {record.patientData.name ? `Paciente: ${record.patientData.name}` : 'Novo Paciente'}
            </p>
          </div>
          <div className="flex gap-2 print:hidden">
            <button className="flex items-center gap-2 px-4 py-2 border rounded-lg bg-white hover:bg-slate-50 text-slate-700" onClick={handlePrint}>
              <Download size={18} /> <span className="hidden sm:inline">Imprimir / PDF</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm" onClick={() => alert("Função de salvar em banco de dados seria implementada aqui.")}>
              <Save size={18} /> <span className="hidden sm:inline">Salvar</span>
            </button>
          </div>
        </header>

        <div className="max-w-4xl mx-auto pb-20">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
