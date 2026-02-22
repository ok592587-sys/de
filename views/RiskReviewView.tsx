
import React, { useState } from 'react';
import { RiskFlag, ESGControl, Role } from '../types';

interface RiskReviewViewProps {
  risks: RiskFlag[];
  setRisks: React.Dispatch<React.SetStateAction<RiskFlag[]>>;
  controls: ESGControl[];
  role: Role;
  onLog: (a: string, e: string) => void;
}

const RiskReviewView: React.FC<RiskReviewViewProps> = ({ risks, setRisks, controls, role, onLog }) => {
  const [selectedRisk, setSelectedRisk] = useState<RiskFlag | null>(null);
  const [comment, setComment] = useState('');

  const resolveRisk = () => {
    if (!selectedRisk) return;
    const updated = risks.map(r => r.id === selectedRisk.id ? {...r, managerComment: comment} : r);
    setRisks(updated);
    onLog('Resolved Risk', selectedRisk.id);
    setSelectedRisk(null);
    setComment('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight">Risk Mitigation Hub</h2>
        <p className="text-sm font-medium text-slate-500">Address flags raised by stakeholders and define remediation paths.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-slate-800/50">
            <tr>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Reported By</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Observation / Control</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Status</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {risks.map(r => (
              <tr key={r.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                <td className="px-6 py-5">
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{r.reportedBy}</p>
                  <p className="text-[10px] font-mono text-slate-400">{new Date(r.timestamp).toLocaleDateString()}</p>
                </td>
                <td className="px-6 py-5">
                  <p className="text-xs text-slate-700 dark:text-slate-300 line-clamp-1 italic">"{r.reason}"</p>
                  <p className="text-[10px] font-black text-emerald-600 uppercase mt-0.5">Control Ref: {r.relatedControl}</p>
                </td>
                <td className="px-6 py-5">
                  <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase ${r.managerComment ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                    {r.managerComment ? 'Resolved' : 'Pending Review'}
                  </span>
                </td>
                <td className="px-6 py-5 text-right">
                  <button onClick={() => setSelectedRisk(r)} className="text-xs font-black text-slate-900 dark:text-slate-100 underline underline-offset-4">Mitigate</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedRisk && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[2rem] p-8 shadow-2xl border border-slate-200 dark:border-slate-800">
             <h3 className="text-xl font-black text-slate-900 dark:text-slate-100 mb-2 tracking-tight">Remediation Planner</h3>
             <p className="text-xs text-slate-500 mb-4">Risk Flag: <span className="text-rose-500 font-bold">"{selectedRisk.reason}"</span></p>
             <textarea 
               value={comment}
               onChange={e => setComment(e.target.value)}
               className="w-full h-32 bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none text-sm font-medium"
               placeholder="Define remediation steps or provide clarification..."
             />
             <div className="mt-8 flex gap-4">
                <button onClick={() => setSelectedRisk(null)} className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 rounded-xl font-bold text-slate-600 dark:text-slate-300">Close</button>
                <button onClick={resolveRisk} className="flex-1 py-4 bg-emerald-600 text-white rounded-xl font-black shadow-lg shadow-emerald-600/20">Finalize Mitigation</button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RiskReviewView;
