
import React, { useState } from 'react';
import { ESGControl, RiskFlag, User } from '../types';

interface StakeholderReviewViewProps {
  controls: ESGControl[];
  onFlagRisk: (r: RiskFlag) => void;
  onLog: (a: string, e: string) => void;
  currentUser: User;
}

const StakeholderReviewView: React.FC<StakeholderReviewViewProps> = ({ controls, onFlagRisk, onLog, currentUser }) => {
  const [showFlagModal, setShowFlagModal] = useState<string | null>(null);
  const [riskReason, setRiskReason] = useState('');

  const handleFlag = () => {
    if (!showFlagModal || !riskReason) return;
    const newRisk: RiskFlag = {
      id: `r${Date.now()}`,
      assessmentId: 'FY2024-Q1',
      reportedBy: currentUser.name,
      reason: riskReason,
      relatedControl: showFlagModal,
      timestamp: new Date().toISOString()
    };
    onFlagRisk(newRisk);
    onLog('Flagged Risk', showFlagModal);
    setRiskReason('');
    setShowFlagModal(null);
    alert("Risk flagged for Manager review.");
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight">Assessment Review</h2>
        <p className="text-sm font-medium text-slate-500">Examine compliance scores and flag discrepancies for further inquiry.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Metric Title</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest text-center">Disclosure Status</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest text-center">Score</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest text-right">Observation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {controls.map(c => (
              <tr key={c.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors group">
                <td className="px-6 py-5">
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{c.title}</p>
                  <p className="text-[10px] font-black text-slate-400 uppercase mt-0.5">{c.pillar}</p>
                </td>
                <td className="px-6 py-5 text-center">
                  <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase ${c.status === 'Approved' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                    {c.status}
                  </span>
                </td>
                <td className="px-6 py-5 text-center">
                  <span className={`text-sm font-black ${c.score! >= 70 ? 'text-emerald-600' : 'text-amber-600'}`}>{c.score || 0}%</span>
                </td>
                <td className="px-6 py-5 text-right">
                  <button 
                    onClick={() => setShowFlagModal(c.id)}
                    className="text-[10px] font-black uppercase bg-slate-900 text-white px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  >Flag Discrepancy</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showFlagModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-[2rem] p-8 shadow-2xl border border-slate-200 dark:border-slate-800">
             <h3 className="text-xl font-black text-slate-900 dark:text-slate-100 mb-2 tracking-tight">Flag Risk Observation</h3>
             <p className="text-xs text-slate-500 mb-6">Describe why this specific control disclosure or score presents an institutional risk.</p>
             <textarea 
               value={riskReason}
               onChange={e => setRiskReason(e.target.value)}
               className="w-full h-32 bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none text-sm font-medium"
               placeholder="Detail your findings here..."
             />
             <div className="mt-8 flex gap-4">
                <button onClick={() => setShowFlagModal(null)} className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 rounded-xl font-bold text-slate-600 dark:text-slate-300">Dismiss</button>
                <button onClick={handleFlag} className="flex-1 py-4 bg-rose-600 text-white rounded-xl font-black shadow-lg shadow-rose-600/20">Submit Flag</button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StakeholderReviewView;
