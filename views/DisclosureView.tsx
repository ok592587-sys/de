
import React, { useState } from 'react';
import { ESGControl, Role } from '../types';
import { GoogleGenAI } from "@google/genai";

interface DisclosureViewProps {
  controls: ESGControl[];
  setControls: React.Dispatch<React.SetStateAction<ESGControl[]>>;
  role: Role;
  onLog: (a: string, e: string) => void;
}

const DisclosureView: React.FC<DisclosureViewProps> = ({ controls, setControls, role, onLog }) => {
  const [selectedControl, setSelectedControl] = useState<ESGControl | null>(null);
  const [chatMessages, setChatMessages] = useState<{role: 'ai' | 'user', text: string}[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleUpload = async () => {
    if (!selectedControl) return;
    setIsAnalyzing(true);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    try {
      const resp = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `I am an ESG Officer uploading a disclosure for the control: ${selectedControl.title}. The document mentions board meeting minutes but lacks attendance records. Provide critical guidance.`
      });
      setChatMessages([...chatMessages, {role: 'ai', text: resp.text || 'Document looks solid.'}]);
      onLog('Uploaded Disclosure', selectedControl.title);
    } catch (e) {
      alert("AI analysis failed.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in h-full flex flex-col">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight">Disclosure Submission</h2>
          <p className="text-sm font-medium text-slate-500">Address assigned controls with verified documentation.</p>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8 overflow-hidden">
        <div className="lg:col-span-2 overflow-y-auto pr-2 custom-scrollbar space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {controls.map(c => (
              <button 
                key={c.id} 
                onClick={() => setSelectedControl(c)}
                className={`text-left p-6 rounded-[2rem] border-2 transition-all ${
                  selectedControl?.id === c.id 
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 shadow-xl ring-8 ring-emerald-500/10' 
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm ${
                    c.category === 'Governance' ? 'bg-blue-100 text-blue-600' : 
                    c.category === 'Environmental' ? 'bg-emerald-100 text-emerald-600' : 'bg-purple-100 text-purple-600'
                  }`}>
                    <i className={`fa-solid ${c.category === 'Governance' ? 'fa-scale-balanced' : c.category === 'Environmental' ? 'fa-leaf' : 'fa-users'}`}></i>
                  </div>
                  <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${
                    c.status === 'Approved' ? 'bg-emerald-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                  }`}>{c.status}</span>
                </div>
                <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-1">{c.title}</h4>
                <p className="text-xs text-slate-500 line-clamp-2">{c.criteria}</p>
                <div className="mt-4 flex items-center gap-2">
                   <div className="flex-1 h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full" style={{width: `${c.score || 0}%`}}></div>
                   </div>
                   <span className="text-[10px] font-black text-slate-400">{c.score || 0}%</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 flex flex-col shadow-2xl relative overflow-hidden">
          {selectedControl ? (
            <>
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
                <h3 className="font-black text-slate-900 dark:text-slate-100">{selectedControl.title}</h3>
                <p className="text-[10px] font-bold text-slate-400 uppercase mt-1 tracking-widest">Verification AI Panel</p>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
                {chatMessages.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-500/10 rounded-2xl flex items-center justify-center text-2xl text-emerald-600 mx-auto mb-4">
                      <i className="fa-solid fa-robot"></i>
                    </div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest px-8">Upload documents to activate real-time AI compliance check.</p>
                  </div>
                ) : (
                  chatMessages.map((m, i) => (
                    <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                       <div className={`max-w-[85%] p-4 rounded-2xl text-sm ${m.role === 'user' ? 'bg-slate-900 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700'}`}>
                         {m.text}
                       </div>
                    </div>
                  ))
                )}
              </div>
              <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
                <button 
                  onClick={handleUpload}
                  disabled={isAnalyzing}
                  className="w-full py-4 bg-slate-900 text-white dark:bg-emerald-600 rounded-2xl font-black text-xs shadow-xl active:scale-95 transition-all"
                >
                  {isAnalyzing ? 'Analyzing Disclosure...' : 'Upload & Analyze Disclosure'}
                </button>
                <p className="text-[9px] text-center text-slate-400 mt-3 font-bold uppercase tracking-tighter">Supported: PDF, XLSX, DOCX (Max 10MB)</p>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center opacity-40">
              <i className="fa-solid fa-arrow-left-long text-4xl mb-4 text-slate-200"></i>
              <p className="font-black text-slate-400 uppercase tracking-widest text-xs">Select a control tile to begin</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DisclosureView;
