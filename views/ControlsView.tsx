
import React, { useState, useRef } from 'react';
import { ESGControl, Role } from '../types';
import Modal from '../components/Modal';

const SIMULATED_AI_RESPONSE = {
  "document_profile": {
    "title": "SIMULATED GDPR-STYLE REGULATORY DOCUMENT FOR ESG CONTROL DETECTION AND ASSESSMENT",
    "domain": "ESG",
    "standard_or_law": "ESG Regulation (Simulated)",
    "jurisdiction": "Unknown",
    "control_id_prefix": "ESG",
    "obligation_signals": [
      "shall",
      "must",
      "must be"
    ]
  },
  "ai_backend": "Claude (claude-sonnet-4-20250514)",
  "summary": {
    "source_file": "Simulated_GDPR_for_ESG_Control_Detection.txt",
    "total_chunks": 22,
    "chunks_skipped": 0,
    "total_controls": 12,
    "mandatory": 6,
    "recommended": 0,
    "optional": 0,
    "prohibited": 0,
    "informative": 6
  },
  "controls": [
    {
      "control_id": "ESG-SEC3-001",
      "section_reference": "1.1",
      "description": "This Regulation establishes requirements for the governance, collection, processing, storage, disclosure, and validation of Environmental, Social, and Governance (ESG) data.",
      "requirement_type": "informative",
      "obligation_keywords": [],
      "subject": "This Regulation",
      "action": "establishes requirements for ESG data handling",
      "tags": [
        "governance",
        "data-management",
        "disclosure"
      ]
    },
    {
      "control_id": "ESG-SEC4-001",
      "section_reference": "1.2",
      "description": "The objective of this Regulation is to ensure that organizations implement appropriate technical and organizational controls to guarantee: (a) Data integrity (b) Data transparency (c) Accountability mechanisms (d) Auditability of ESG disclosures (e) Risk management procedures",
      "requirement_type": "mandatory",
      "obligation_keywords": [
        "ensure"
      ],
      "subject": "organizations",
      "action": "implement appropriate technical and organizational controls to guarantee data integrity, transparency, accountability, auditability, and risk management",
      "tags": [
        "data-integrity",
        "transparency",
        "accountability"
      ]
    },
    {
      "control_id": "ESG-SEC5-001",
      "section_reference": "1.3",
      "description": "This Regulation applies to all entities processing ESG-related information, including subsidiaries and third-party service providers.",
      "requirement_type": "informative",
      "obligation_keywords": [],
      "subject": "all entities processing ESG-related information",
      "action": "subject to regulation scope",
      "tags": [
        "scope",
        "data-processing",
        "compliance"
      ]
    }
  ]
};

interface ControlsViewProps {
  controls: ESGControl[];
  setControls: React.Dispatch<React.SetStateAction<ESGControl[]>>;
  role: Role;
  onLog: (a: string, e: string) => void;
  assessments: Assessment[];
  setAssessments: React.Dispatch<React.SetStateAction<Assessment[]>>;
}

const ControlsView: React.FC<ControlsViewProps> = ({ controls, setControls, role, onLog, assessments, setAssessments }) => {
  const [activeTab, setActiveTab] = useState<'view' | 'extract'>('view');
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractedControls, setExtractedControls] = useState<any[]>([]);
  const [selectedExtractedIds, setSelectedExtractedIds] = useState<string[]>([]);
  const [selectedControlIds, setSelectedControlIds] = useState<string[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [showAssessmentModal, setShowAssessmentModal] = useState(false);
  const [assessmentName, setAssessmentName] = useState('');
  const [editingControl, setEditingControl] = useState<ESGControl | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isFileSaved, setIsFileSaved] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [newControl, setNewControl] = useState<Partial<ESGControl>>({
    category: 'Environmental',
    status: 'Active',
    riskLevel: 'Medium',
    mandatory: false,
    source: 'Predefined'
  });

  const isManager = role === 'Manager' || role === 'Platform Admin';

  const handleSave = () => {
    if (editingControl) {
      setControls(prev => prev.map(c => c.id === editingControl.id ? { ...editingControl } : c));
      onLog('Updated Company Metric', editingControl.title);
    } else {
      const control = { 
        ...newControl, 
        id: `CO-${Date.now()}`,
        status: 'New',
        source: 'Predefined'
      } as ESGControl;
      setControls(prev => [...prev, control]);
      onLog('Created Company Metric', control.title);
    }
    setShowModal(false);
    setEditingControl(null);
  };

  const handleExtract = async () => {
    if (!isFileSaved) return;
    setIsExtracting(true);
    // Simulate API delay
    setTimeout(() => {
      setExtractedControls(SIMULATED_AI_RESPONSE.controls);
      setIsExtracting(false);
      onLog('AI Extraction', `Extracted ${SIMULATED_AI_RESPONSE.controls.length} controls from ${uploadedFile?.name}`);
    }, 2000);
  };

  const handleSaveSelectedExtracted = () => {
    const toAdd = extractedControls
      .filter(ec => selectedExtractedIds.includes(ec.control_id))
      .map(ec => ({
        id: ec.control_id,
        title: ec.action,
        category: ec.tags[0]?.charAt(0).toUpperCase() + ec.tags[0]?.slice(1) || 'Governance',
        pillar: 'ESG Data',
        theme: ec.tags.join(', '),
        criteria: ec.description,
        proofDocuments: ['Verification Document'],
        frameworks: SIMULATED_AI_RESPONSE.document_profile.standard_or_law,
        verificationLogic: ec.action,
        status: 'New',
        source: 'AI-Extracted'
      })) as ESGControl[];

    setControls(prev => [...prev, ...toAdd]);
    onLog('Bulk Save AI Controls', `Saved ${toAdd.length} controls to repository`);
    setExtractedControls(prev => prev.filter(ec => !selectedExtractedIds.includes(ec.control_id)));
    setSelectedExtractedIds([]);
  };

  const handleSaveSelectedControls = () => {
    setShowAssessmentModal(true);
  };

  const handleCreateAssessment = () => {
    if (!assessmentName) return;
    
    const now = new Date();
    const dateStr = `${now.getDate().toString().padStart(2, '0')}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getFullYear().toString().slice(-2)}`;
    const finalName = `${assessmentName}-${dateStr}`;
    
    const selectedControls = controls.filter(c => selectedControlIds.includes(c.id));
    
    const newAssessment: Assessment = {
      id: `AS-${Date.now()}`,
      name: finalName,
      createdAt: now.toISOString(),
      status: 'Active',
      controls: selectedControls,
      disclosures: selectedControls.reduce((acc, c) => {
        acc[c.id] = {
          controlId: c.id,
          status: 'Pending',
          updatedAt: now.toISOString()
        };
        return acc;
      }, {} as Record<string, Disclosure>)
    };

    setAssessments(prev => [...prev, newAssessment]);
    onLog('Created Assessment', finalName);
    setSelectedControlIds([]);
    setShowAssessmentModal(false);
    setAssessmentName('');
  };

  const toggleControlSelection = (id: string) => {
    setSelectedControlIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleExtractedSelection = (id: string) => {
    setSelectedExtractedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      setIsFileSaved(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight">Controls Hub</h2>
          <p className="text-sm font-medium text-slate-500">Manage frameworks and define proprietary ESG metrics.</p>
        </div>
        {isManager && (
          <div className="flex items-center gap-3">
            <button 
              onClick={() => { setShowModal(true); setEditingControl(null); }}
              className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-emerald-600/20"
            >+ Add New Control</button>
            <div className="flex bg-white dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
              <button onClick={() => setActiveTab('view')} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'view' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500'}`}>Controls</button>
              <button onClick={() => setActiveTab('extract')} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'extract' ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-500'}`}>AI Extractor</button>
            </div>
          </div>
        )}
      </div>

      {activeTab === 'view' ? (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button 
              onClick={handleSaveSelectedControls}
              disabled={selectedControlIds.length === 0}
              className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold text-xs uppercase tracking-widest disabled:opacity-50 transition-all"
            >Save Controls</button>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-slate-50 dark:bg-slate-800/50">
                <tr>
                  <th className="px-6 py-4 w-12">
                    <input 
                      type="checkbox" 
                      onChange={(e) => {
                        if (e.target.checked) setSelectedControlIds(controls.map(c => c.id));
                        else setSelectedControlIds([]);
                      }}
                      checked={selectedControlIds.length === controls.length && controls.length > 0}
                      className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                  </th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-500 tracking-widest">Control / Pillar</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-500 tracking-widest">Category</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-500 tracking-widest">Theme</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-500 tracking-widest text-center">Status</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-500 tracking-widest text-center">Risk</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-500 tracking-widest">Source</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-500 tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {controls.map(c => (
                  <tr key={c.id} className={`hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors ${selectedControlIds.includes(c.id) ? 'bg-emerald-50/30 dark:bg-emerald-500/5' : ''}`}>
                    <td className="px-6 py-5">
                      <input 
                        type="checkbox" 
                        checked={selectedControlIds.includes(c.id)}
                        onChange={() => toggleControlSelection(c.id)}
                        className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                      />
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{c.title}</p>
                      <p className="text-[10px] font-black text-emerald-600 uppercase mt-0.5">{c.pillar}</p>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${
                        c.category === 'Environmental' ? 'bg-emerald-50 text-emerald-600' :
                        c.category === 'Social' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'
                      }`}>{c.category}</span>
                    </td>
                    <td className="px-6 py-5 text-xs font-medium text-slate-500">{c.theme || '-'}</td>
                    <td className="px-6 py-5 text-center">
                      <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${
                        c.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' :
                        c.status === 'In-Progress' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'
                      }`}>{c.status}</span>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${
                        c.riskLevel === 'High' ? 'bg-rose-100 text-rose-700' :
                        c.riskLevel === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                      }`}>{c.riskLevel || 'Low'}</span>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase ${c.source === 'AI-Extracted' ? 'bg-purple-100 text-purple-700' : 'bg-slate-100 text-slate-600'}`}>{c.source}</span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <button 
                        onClick={() => { setEditingControl(c); setShowModal(true); }}
                        className="p-2 text-slate-400 hover:text-emerald-600 transition-colors"
                      ><i className="fa-solid fa-pen-to-square"></i></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-500/10 rounded-3xl flex items-center justify-center text-3xl text-emerald-600 mb-6 shadow-xl shadow-emerald-500/10">
              <i className="fa-solid fa-file-invoice"></i>
            </div>
            <h3 className="text-xl font-black text-slate-900 dark:text-slate-100 mb-2">Upload Regulatory Docs</h3>
            <p className="text-sm text-slate-500 mb-8 max-w-sm">Upload corporate charters or local regulations. Gemini will extract relevant ESG metrics for your company.</p>
            
            <div className="w-full space-y-4">
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".pdf,.txt,.doc,.docx"
                className="hidden"
              />
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-upload"></i>
                {uploadedFile ? uploadedFile.name : 'Choose Document'}
              </button>
              
              {uploadedFile && !isFileSaved && (
                <button 
                  onClick={() => { setIsFileSaved(true); onLog('File Saved', uploadedFile.name); }}
                  className="w-full py-3 bg-blue-600 text-white rounded-xl font-black shadow-lg shadow-blue-600/20 active:scale-95 transition-all"
                >
                  Save Document
                </button>
              )}

              <button 
                onClick={handleExtract}
                disabled={isExtracting || !isFileSaved}
                className="w-full py-4 bg-emerald-600 text-white rounded-xl font-black shadow-lg shadow-emerald-600/20 disabled:opacity-50 active:scale-95 transition-all"
              >
                {isExtracting ? 'Analyzing Documents...' : 'Start AI Extraction'}
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center pl-2">
              <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Review Extracted Metrics</h4>
              {extractedControls.length > 0 && (
                <button 
                  onClick={handleSaveSelectedExtracted}
                  disabled={selectedExtractedIds.length === 0}
                  className="text-[10px] font-black uppercase text-emerald-600 hover:underline disabled:opacity-50"
                >Save Selected Controls</button>
              )}
            </div>
            {extractedControls.length === 0 ? (
               <div className="h-full bg-slate-50 dark:bg-slate-800/30 rounded-[2rem] border-2 border-dashed border-slate-200 dark:border-slate-800 flex items-center justify-center p-8 text-center">
                 <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Extracted controls will appear here for review.</p>
               </div>
            ) : (
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                {extractedControls.map((ec, i) => (
                  <div key={ec.control_id} className={`bg-white dark:bg-slate-900 p-6 rounded-2xl border transition-all animate-fade-in ${selectedExtractedIds.includes(ec.control_id) ? 'border-emerald-500 shadow-lg shadow-emerald-500/5' : 'border-slate-200 dark:border-slate-800 shadow-sm'}`}>
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-mono text-slate-400">{ec.control_id}</span>
                          <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded ${ec.requirement_type === 'mandatory' ? 'bg-rose-50 text-rose-600' : 'bg-blue-50 text-blue-600'}`}>{ec.requirement_type}</span>
                        </div>
                        <h5 className="font-bold text-slate-900 dark:text-slate-100">{ec.action}</h5>
                      </div>
                      <input 
                        type="checkbox" 
                        checked={selectedExtractedIds.includes(ec.control_id)}
                        onChange={() => toggleExtractedSelection(ec.control_id)}
                        className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 w-5 h-5"
                      />
                    </div>
                    
                    <p className="text-xs text-slate-500 mb-4 leading-relaxed">{ec.description}</p>
                    
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        {ec.tags.map((tag: string) => (
                          <span key={tag} className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-[9px] font-bold text-slate-500 uppercase tracking-wider">#{tag}</span>
                        ))}
                      </div>
                      <div className="pt-3 border-t border-slate-50 dark:border-slate-800 flex justify-between items-center">
                        <span className="text-[10px] font-bold text-slate-400 italic">Section {ec.section_reference}</span>
                        <span className="text-[10px] font-black text-emerald-600 uppercase">Subject: {ec.subject}</span>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="pt-4">
                  <button 
                    onClick={handleSaveSelectedExtracted}
                    disabled={selectedExtractedIds.length === 0}
                    className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-black text-xs uppercase tracking-widest shadow-xl disabled:opacity-50 transition-all"
                  >
                    Save Selected Controls to Repository
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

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

export default ControlsView;
