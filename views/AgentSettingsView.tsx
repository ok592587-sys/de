
import React, { useState } from 'react';
import { AgentConfig } from '../types';
import Modal from '../components/Modal';

interface AgentSettingsViewProps {
  config: AgentConfig;
  setConfig: React.Dispatch<React.SetStateAction<AgentConfig>>;
  onLog: (a: string, e: string) => void;
}

const AgentSettingsView: React.FC<AgentSettingsViewProps> = ({ config, setConfig, onLog }) => {
  const [activeTab, setActiveTab] = useState<'extraction' | 'assessment'>('extraction');
  const [isTesting, setIsTesting] = useState(false);

  const [showConfirm, setShowConfirm] = useState(false);

  const handleSave = () => {
    onLog('Updated Agent Configuration', activeTab === 'extraction' ? 'Extraction Agent' : 'Assessment Agent');
    setShowConfirm(false);
    alert('Configuration saved successfully!');
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* ... existing header ... */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight">AI Agent Intelligence</h2>
          <p className="text-sm font-medium text-slate-500">Configure the models and parameters powering the ESG automation engine.</p>
        </div>
        <div className="flex bg-white dark:bg-slate-900 p-1 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <button 
            onClick={() => setActiveTab('extraction')}
            className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'extraction' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
          >Extraction Agent</button>
          <button 
            onClick={() => setActiveTab('assessment')}
            className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'assessment' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
          >Assessment Agent</button>
        </div>
      </div>

      {/* ... existing content ... */}
      {activeTab === 'extraction' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ... extraction content ... */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 mb-6 flex items-center gap-2">
                <i className="fa-solid fa-file-export text-emerald-500"></i>
                Document Conversion Engine
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {['Docling', 'Llama Parser'].map(engine => (
                  <button 
                    key={engine}
                    onClick={() => setConfig({...config, extraction: {...config.extraction, engine: engine as any}})}
                    className={`p-6 rounded-3xl border-2 transition-all text-left group ${
                      config.extraction.engine === engine 
                      ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-500/5' 
                      : 'border-slate-100 dark:border-slate-800 hover:border-slate-200'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <p className="font-black text-slate-900 dark:text-slate-100">{engine}</p>
                      {config.extraction.engine === engine && <i className="fa-solid fa-circle-check text-emerald-500"></i>}
                    </div>
                    <p className="text-xs text-slate-500 font-medium">High-fidelity {engine === 'Docling' ? 'PDF to Markdown' : 'Layout-aware'} conversion.</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 mb-6 flex items-center gap-2">
                <i className="fa-solid fa-brain text-blue-500"></i>
                LLM Model Selection
              </h3>
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-3">Active Model for Extraction</label>
                  <select 
                    value={config.extraction.model}
                    onChange={e => setConfig({...config, extraction: {...config.extraction, model: e.target.value}})}
                    className="w-full bg-slate-50 dark:bg-slate-800 px-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none font-bold text-slate-700 dark:text-slate-200"
                  >
                    <option value="gemini-3.1-pro-preview">Google: Gemini 3.1 Pro Preview</option>
                    <option value="qwen-3.5-plus">Qwen: Qwen3.5 Plus (2026-02-15)</option>
                    <option value="gpt-4o">OpenAI: GPT-4o</option>
                    <option value="gpt-4.1-mini">OpenAI: GPT-4.1 Mini</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Temperature</label>
                      <span className="text-xs font-mono font-bold text-emerald-500">{config.extraction.temperature}</span>
                    </div>
                    <input 
                      type="range" min="0" max="1" step="0.1" 
                      value={config.extraction.temperature}
                      onChange={e => setConfig({...config, extraction: {...config.extraction, temperature: parseFloat(e.target.value)}})}
                      className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-2">Max Tokens</label>
                    <input 
                      type="number" 
                      value={config.extraction.maxTokens}
                      onChange={e => setConfig({...config, extraction: {...config.extraction, maxTokens: parseInt(e.target.value)}})}
                      className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 outline-none font-bold"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100 tracking-tight">Reasoning Mode</p>
                    <p className="text-[10px] text-slate-400">Enable chain-of-thought for complex extraction</p>
                  </div>
                  <button 
                    onClick={() => setConfig({...config, extraction: {...config.extraction, reasoningMode: !config.extraction.reasoningMode}})}
                    className={`w-12 h-6 rounded-full transition-all relative ${config.extraction.reasoningMode ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-700'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${config.extraction.reasoningMode ? 'left-7' : 'left-1'}`}></div>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 mb-6">Extraction Parameters</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Confidence Threshold</label>
                    <span className="text-xs font-mono font-bold text-emerald-500">{Math.round(config.extraction.confidenceThreshold * 100)}%</span>
                  </div>
                  <input 
                    type="range" min="0" max="1" step="0.05" 
                    value={config.extraction.confidenceThreshold}
                    onChange={e => setConfig({...config, extraction: {...config.extraction, confidenceThreshold: parseFloat(e.target.value)}})}
                    className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-2">Chunk Size</label>
                    <input type="number" value={config.extraction.chunkSize} onChange={e => setConfig({...config, extraction: {...config.extraction, chunkSize: parseInt(e.target.value)}})} className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 outline-none text-xs font-bold" />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-2">Overlap</label>
                    <input type="number" value={config.extraction.overlapSize} onChange={e => setConfig({...config, extraction: {...config.extraction, overlapSize: parseInt(e.target.value)}})} className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 outline-none text-xs font-bold" />
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                  <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Fallback Model</p>
                  <button 
                    onClick={() => setConfig({...config, extraction: {...config.extraction, fallbackEnabled: !config.extraction.fallbackEnabled}})}
                    className={`w-12 h-6 rounded-full transition-all relative ${config.extraction.fallbackEnabled ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${config.extraction.fallbackEnabled ? 'left-7' : 'left-1'}`}></div>
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-2xl shadow-slate-900/40">
              <p className="text-[10px] font-black uppercase text-emerald-400 tracking-widest mb-4">Cost Estimation</p>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">Input (1M tokens)</span>
                  <span className="text-sm font-mono font-bold">$3.50</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">Output (1M tokens)</span>
                  <span className="text-sm font-mono font-bold">$10.50</span>
                </div>
                <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                  <span className="text-xs font-bold">Est. Cost / Doc</span>
                  <span className="text-lg font-mono font-black text-emerald-400">~$0.42</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 mb-6 flex items-center gap-2">
                <i className="fa-solid fa-vector-square text-purple-500"></i>
                Embedding Model Selection
              </h3>
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-3">Model for Semantic Search</label>
                  <select 
                    value={config.assessment.embeddingModel}
                    onChange={e => setConfig({...config, assessment: {...config.assessment, embeddingModel: e.target.value}})}
                    className="w-full bg-slate-50 dark:bg-slate-800 px-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none font-bold text-slate-700 dark:text-slate-200"
                  >
                    <option value="text-embedding-3-small">OpenAI: Text Embedding 3 Small</option>
                    <option value="text-embedding-3-large">OpenAI: Text Embedding 3 Large</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-6">
                   <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Vector Dimension</p>
                      <p className="text-lg font-black text-slate-900 dark:text-slate-100">{config.assessment.embeddingModel.includes('large') ? '3072' : '1536'}</p>
                   </div>
                   <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Cost / 1M Tokens</p>
                      <p className="text-lg font-black text-slate-900 dark:text-slate-100">$0.02</p>
                   </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 mb-6 flex items-center gap-2">
                <i className="fa-solid fa-scale-balanced text-amber-500"></i>
                Scoring & Reasoning Model
              </h3>
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-3">Model for Compliance Assessment</label>
                  <select 
                    value={config.assessment.llmModel}
                    onChange={e => setConfig({...config, assessment: {...config.assessment, llmModel: e.target.value}})}
                    className="w-full bg-slate-50 dark:bg-slate-800 px-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none font-bold text-slate-700 dark:text-slate-200"
                  >
                    <option value="gemini-3.1-pro-preview">Google: Gemini 3.1 Pro Preview</option>
                    <option value="qwen-3.5-plus">Qwen: Qwen3.5 Plus (2026-02-15)</option>
                    <option value="gpt-4o">OpenAI: GPT-4o</option>
                    <option value="gpt-4.1-mini">OpenAI: GPT-4.1 Mini</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Explainability</p>
                    <button 
                      onClick={() => setConfig({...config, assessment: {...config.assessment, explainabilityMode: !config.assessment.explainabilityMode}})}
                      className={`w-12 h-6 rounded-full transition-all relative ${config.assessment.explainabilityMode ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'}`}
                    >
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${config.assessment.explainabilityMode ? 'left-7' : 'left-1'}`}></div>
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Hallucination Guard</p>
                    <button 
                      onClick={() => setConfig({...config, assessment: {...config.assessment, hallucinationGuard: !config.assessment.hallucinationGuard}})}
                      className={`w-12 h-6 rounded-full transition-all relative ${config.assessment.hallucinationGuard ? 'bg-rose-500' : 'bg-slate-300 dark:bg-slate-700'}`}
                    >
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${config.assessment.hallucinationGuard ? 'left-7' : 'left-1'}`}></div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 mb-6">Scoring Parameters</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Similarity Threshold</label>
                    <span className="text-xs font-mono font-bold text-emerald-500">{Math.round(config.assessment.similarityThreshold * 100)}%</span>
                  </div>
                  <input 
                    type="range" min="0" max="1" step="0.05" 
                    value={config.assessment.similarityThreshold}
                    onChange={e => setConfig({...config, assessment: {...config.assessment, similarityThreshold: parseFloat(e.target.value)}})}
                    className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                </div>
                <div className="space-y-4">
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Weight Distribution</p>
                  {Object.entries(config.assessment.weights).map(([key, value]) => (
                    <div key={key}>
                      <div className="flex justify-between mb-1">
                        <span className="text-[10px] font-bold text-slate-500 capitalize">{key}</span>
                        <span className="text-[10px] font-mono font-bold">{value}%</span>
                      </div>
                      <input 
                        type="range" min="0" max="100" step="5" 
                        value={value}
                        onChange={e => setConfig({...config, assessment: {...config.assessment, weights: {...config.assessment.weights, [key]: parseInt(e.target.value)}}})}
                        className="w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-slate-900 dark:accent-white"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <button 
              onClick={() => setIsTesting(true)}
              className="w-full py-6 bg-emerald-600 text-white rounded-[2rem] font-black text-sm uppercase tracking-widest shadow-xl shadow-emerald-600/20 hover:scale-[1.02] transition-all"
            >
              <i className="fa-solid fa-vial mr-2"></i> Test Agent Logic
            </button>
          </div>
        </div>
      )}

      <div className="flex justify-end gap-4 pt-8 border-t border-slate-200 dark:border-slate-800">
        <button className="px-8 py-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl font-bold">Discard Changes</button>
        <button onClick={() => setShowConfirm(true)} className="px-12 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black shadow-xl">Save Configuration</button>
      </div>

      <Modal isOpen={showConfirm} onClose={() => setShowConfirm(false)}>
        <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-[2rem] p-8 shadow-2xl border border-slate-200 dark:border-slate-800 text-center">
          <div className="w-16 h-16 bg-amber-50 dark:bg-amber-500/10 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">
            <i className="fa-solid fa-triangle-exclamation"></i>
          </div>
          <h3 className="text-xl font-black text-slate-900 dark:text-slate-100 mb-2 tracking-tight">Confirm Model Update</h3>
          <p className="text-sm text-slate-500 mb-8 font-medium">Changing AI models or parameters will affect all active assessments and may impact scoring consistency. Do you wish to proceed?</p>
          <div className="flex gap-4">
            <button onClick={() => setShowConfirm(false)} className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl font-bold">Cancel</button>
            <button onClick={handleSave} className="flex-1 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-black">Confirm & Save</button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={isTesting} onClose={() => setIsTesting(false)}>
        <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-[2.5rem] p-10 shadow-2xl border border-slate-200 dark:border-slate-800">
          <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100 mb-6 tracking-tight">Agent Logic Simulation</h3>
          <div className="space-y-6">
            <div className="p-8 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl text-center">
              <i className="fa-solid fa-cloud-arrow-up text-4xl text-slate-300 mb-4"></i>
              <p className="text-sm font-bold text-slate-600 dark:text-slate-400">Upload sample disclosure to test extraction & scoring</p>
              <button className="mt-4 px-6 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-xs font-black uppercase tracking-widest">Select File</button>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-4">Simulation Results</p>
              <div className="space-y-3">
                 <div className="flex justify-between text-xs font-bold text-slate-500 italic">No test run yet. Upload a file to begin.</div>
              </div>
            </div>
          </div>
          <div className="mt-8 flex gap-4">
            <button onClick={() => setIsTesting(false)} className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl font-bold">Close Test</button>
            <button className="flex-1 py-4 bg-emerald-600 text-white rounded-2xl font-black shadow-xl shadow-emerald-600/20 opacity-50 cursor-not-allowed">Run Simulation</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AgentSettingsView;
