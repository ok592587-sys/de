
import React, { useState, useRef } from 'react';
import { ESGControl } from '../types';
import Modal from '../components/Modal';
import { GoogleGenAI } from "@google/genai";

interface PredefinedControlsViewProps {
  controls: ESGControl[];
  setControls: React.Dispatch<React.SetStateAction<ESGControl[]>>;
  onLog: (a: string, e: string) => void;
}

const PredefinedControlsView: React.FC<PredefinedControlsViewProps> = ({ controls, setControls, onLog }) => {
  const [showModal, setShowModal] = useState(false);
  const [editingControl, setEditingControl] = useState<ESGControl | null>(null);
  const [newControl, setNewControl] = useState<Partial<ESGControl>>({
    category: 'Environmental',
    status: 'Active',
    riskLevel: 'Medium',
    mandatory: false,
    keywords: [],
    source: 'Predefined'
  });

  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const predefinedOnly = controls.filter(c => c.source === 'Predefined' && c.status !== 'Archived');

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    onLog('Started AI Bulk Extraction', file.name);

    try {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const base64Data = (reader.result as string).split(',')[1];
          const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
          
          const prompt = `Extract ESG controls from the attached document. 
          The document may contain multiple controls (often 10 or more). 
          For each control, extract the following fields and return them as a JSON array of objects:
          - title: The name of the metric or control.
          - category: One of "Environmental", "Social", or "Governance".
          - pillar: The ESG pillar it belongs to.
          - theme: The specific theme.
          - criteria: Detailed assessment criteria.
          - proofDocuments: An array of strings listing required documents.
          - frameworks: Primary standards or frameworks mentioned.
          - verificationLogic: Detailed internal rule or verification instructions.

          Return ONLY the JSON array. Ensure the category is exactly one of the three specified values.`;

          const response = await ai.models.generateContent({
            model: "gemini-3.1-pro-preview",
            contents: [
              {
                parts: [
                  { text: prompt },
                  {
                    inlineData: {
                      mimeType: file.type,
                      data: base64Data
                    }
                  }
                ]
              }
            ],
            config: {
              responseMimeType: "application/json"
            }
          });

          const extracted = JSON.parse(response.text || '[]');
          const newControls = extracted.map((item: any) => ({
            ...item,
            id: `PC-AI-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
            status: 'Active',
            source: 'Predefined',
            usageCount: 0,
            lastSelectedDate: '-',
            riskLevel: 'Medium',
            mandatory: false,
            keywords: []
          })) as ESGControl[];

          setControls(prev => [...prev, ...newControls]);
          onLog('Completed AI Bulk Extraction', `${newControls.length} controls extracted from ${file.name}`);
        } catch (err) {
          console.error('Processing error:', err);
          onLog('AI Extraction Error', 'Failed to process document content');
        } finally {
          setIsUploading(false);
          if (fileInputRef.current) fileInputRef.current.value = '';
        }
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('File read error:', error);
      onLog('File Upload Error', 'Failed to read file');
      setIsUploading(false);
    }
  };

  const handleSave = () => {
    if (editingControl) {
      setControls(prev => prev.map(c => c.id === editingControl.id ? { ...editingControl } : c));
      onLog('Updated Predefined Control', editingControl.title);
    } else {
      const control = { 
        ...newControl, 
        id: `PC-${Date.now()}`,
        usageCount: 0,
        lastSelectedDate: '-'
      } as ESGControl;
      setControls(prev => [...prev, control]);
      onLog('Created Predefined Control', control.title);
    }
    setShowModal(false);
    setEditingControl(null);
  };

  const handleArchive = (id: string) => {
    setControls(prev => prev.map(c => c.id === id ? { ...c, status: 'Archived' } : c));
    const control = controls.find(c => c.id === id);
    if (control) onLog('Archived Control', control.title);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight">Predefined Controls Library</h2>
          <p className="text-sm font-medium text-slate-500">Manage the master ESG control taxonomy used across the platform.</p>
        </div>
        <div className="flex gap-3">
           <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".pdf,.docx,.doc,.txt"
            className="hidden"
           />
           <button 
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl font-bold text-xs uppercase tracking-widest border border-slate-200 dark:border-slate-700 hover:bg-slate-200 transition-colors flex items-center gap-2 disabled:opacity-50"
           >
            {isUploading ? (
              <>
                <i className="fa-solid fa-circle-notch animate-spin"></i>
                Processing...
              </>
            ) : (
              <>
                <i className="fa-solid fa-cloud-arrow-up"></i>
                UPLOAD
              </>
            )}
           </button>
           <button 
            onClick={() => { setShowModal(true); setEditingControl(null); }}
            className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-all"
           >+ Add New Control</button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-slate-800/50">
            <tr>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Control ID</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Title / Category</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Framework</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Risk / Mandatory</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Usage</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {predefinedOnly.map(control => (
              <tr key={control.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50">
                <td className="px-6 py-4 font-mono text-xs text-slate-400">{control.id}</td>
                <td className="px-6 py-4">
                  <p className="font-bold text-slate-900 dark:text-slate-100">{control.title}</p>
                  <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded ${
                    control.category === 'Environmental' ? 'bg-emerald-50 text-emerald-600' :
                    control.category === 'Social' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'
                  }`}>{control.category}</span>
                </td>
                <td className="px-6 py-4 text-xs font-medium text-slate-500">{control.frameworks}</td>
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-1">
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded w-fit ${
                      control.riskLevel === 'High' ? 'bg-rose-50 text-rose-600' :
                      control.riskLevel === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-slate-50 text-slate-600'
                    }`}>{control.riskLevel} Risk</span>
                    {control.mandatory && <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-tighter">Mandatory</span>}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{control.usageCount || 0}</p>
                  <p className="text-[9px] text-slate-400 uppercase">Times Used</p>
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => { setEditingControl(control); setShowModal(true); }}
                    className="p-2 text-slate-400 hover:text-emerald-600 transition-colors"
                  ><i className="fa-solid fa-pen-to-square"></i></button>
                  <button 
                    onClick={() => handleArchive(control.id)}
                    className="p-2 text-slate-400 hover:text-rose-600 transition-colors"
                  ><i className="fa-solid fa-box-archive"></i></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={showModal} onClose={() => { setShowModal(false); setEditingControl(null); }}>
        <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 relative animate-fade-in">
          {/* Header */}
          <div className="p-8 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
            <div>
              <h3 className="text-xl font-black text-slate-900 dark:text-slate-100 tracking-tight uppercase">New Proprietary Metric</h3>
              <div className="h-1 w-8 bg-emerald-500 mt-2"></div>
            </div>
            <button 
              onClick={() => { setShowModal(false); setEditingControl(null); }}
              className="text-slate-400 hover:text-slate-600 transition-colors"
            >
              <i className="fa-solid fa-xmark text-xl"></i>
            </button>
          </div>
          
          <div className="p-8 space-y-10 max-h-[70vh] overflow-y-auto custom-scrollbar">
            {/* Section 1: Identification & Categorization */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 border-l-4 border-emerald-500 pl-3">
                <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Identification & Categorization</h4>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-1">
                  <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2 mb-2">
                    <i className="fa-solid fa-tag text-emerald-500/50"></i> Metric Title
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. Board ESG Responsibility"
                    value={editingControl?.title || newControl.title || ''} 
                    onChange={e => editingControl ? setEditingControl({...editingControl, title: e.target.value}) : setNewControl({...newControl, title: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 ring-emerald-500/20 text-sm font-medium" 
                  />
                </div>
                <div>
                  <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2 mb-2">
                    <i className="fa-solid fa-layer-group text-emerald-500/50"></i> Category
                  </label>
                  <select 
                    value={editingControl?.category || newControl.category}
                    onChange={e => editingControl ? setEditingControl({...editingControl, category: e.target.value as any}) : setNewControl({...newControl, category: e.target.value as any})}
                    className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 outline-none text-sm font-bold uppercase"
                  >
                    <option value="Environmental">Environmental</option>
                    <option value="Social">Social</option>
                    <option value="Governance">Governance</option>
                  </select>
                </div>
                <div>
                  <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2 mb-2">
                    <i className="fa-solid fa-shield-halved text-emerald-500/50"></i> Pillar
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. Governance & Strategy (G)"
                    value={editingControl?.pillar || newControl.pillar || ''} 
                    onChange={e => editingControl ? setEditingControl({...editingControl, pillar: e.target.value}) : setNewControl({...newControl, pillar: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 outline-none text-sm font-medium" 
                  />
                </div>
                <div>
                  <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2 mb-2">
                    <i className="fa-solid fa-bolt text-emerald-500/50"></i> Theme
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. Governance"
                    value={editingControl?.theme || newControl.theme || ''} 
                    onChange={e => editingControl ? setEditingControl({...editingControl, theme: e.target.value}) : setNewControl({...newControl, theme: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 outline-none text-sm font-medium" 
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Compliance Requirements */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 border-l-4 border-blue-500 pl-3">
                <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Compliance Requirements</h4>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2 mb-2">
                    <i className="fa-solid fa-crosshairs text-blue-500/50"></i> Assessment Criteria
                  </label>
                  <textarea 
                    rows={3}
                    placeholder="Specific criteria the company must meet to pass this indicator..."
                    value={editingControl?.criteria || newControl.criteria || ''} 
                    onChange={e => editingControl ? setEditingControl({...editingControl, criteria: e.target.value}) : setNewControl({...newControl, criteria: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 ring-blue-500/20 text-sm font-medium" 
                  />
                </div>
                <div>
                  <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2 mb-2">
                    <i className="fa-solid fa-clipboard-list text-blue-500/50"></i> Required Proof Documents
                  </label>
                  <textarea 
                    rows={3}
                    placeholder="List specific artifacts needed (e.g Board Charter, signed ESG Policy)"
                    value={editingControl?.proofDocuments?.join('\n') || newControl.proofDocuments?.join('\n') || ''} 
                    onChange={e => {
                      const docs = e.target.value.split('\n').filter(d => d.trim() !== '');
                      editingControl ? setEditingControl({...editingControl, proofDocuments: docs}) : setNewControl({...newControl, proofDocuments: docs});
                    }}
                    className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border-2 border-slate-100 dark:border-slate-800 focus:border-emerald-500 outline-none transition-colors text-sm font-medium" 
                  />
                </div>
                <div>
                  <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2 mb-2">
                    <i className="fa-solid fa-circle-info text-blue-500/50"></i> Primary Standards / Frameworks
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. OECD CG Principles Ch. V; GRI 2-9; ESRS G1-1"
                    value={editingControl?.frameworks || newControl.frameworks || ''} 
                    onChange={e => editingControl ? setEditingControl({...editingControl, frameworks: e.target.value}) : setNewControl({...newControl, frameworks: e.target.value})}
                    className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 outline-none text-sm font-medium" 
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Verification Logic */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 border-l-4 border-amber-500 pl-3">
                <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Verification Logic</h4>
              </div>
              <div>
                <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2 mb-2">
                  <i className="fa-solid fa-microchip text-amber-500/50"></i> Detailed Internal Rule
                </label>
                <textarea 
                  rows={3}
                  placeholder="Explicit verification instructions for the auditor/ AI engine..."
                  value={editingControl?.verificationLogic || newControl.verificationLogic || ''} 
                  onChange={e => editingControl ? setEditingControl({...editingControl, verificationLogic: e.target.value}) : setNewControl({...newControl, verificationLogic: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 ring-amber-500/20 text-sm font-medium" 
                />
              </div>
            </div>
          </div>

          <div className="p-8 bg-slate-50 dark:bg-slate-800/50 flex gap-4 rounded-b-2xl">
            <button 
              onClick={() => { setShowModal(false); setEditingControl(null); }}
              className="flex-1 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-xl font-bold text-sm hover:bg-slate-50 transition-colors"
            >Cancel</button>
            <button 
              onClick={handleSave}
              className="flex-[2] py-4 bg-emerald-600 text-white rounded-xl font-black text-sm shadow-xl shadow-emerald-600/20 hover:bg-emerald-700 transition-all"
            >Save Metric</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default PredefinedControlsView;
