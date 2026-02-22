
import React, { useState } from 'react';
import { Assessment } from '../types';
import jsPDF from 'jspdf';

interface CompleteAssessmentViewProps {
  assessments: Assessment[];
  setAssessments: React.Dispatch<React.SetStateAction<Assessment[]>>;
  onLog: (a: string, e: string) => void;
}

const CompleteAssessmentView: React.FC<CompleteAssessmentViewProps> = ({ assessments, setAssessments, onLog }) => {
  const [selectedId, setSelectedId] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [reportText, setReportText] = useState<string | null>(null);

  const handleStartAssessment = () => {
    if (!selectedId) return;
    setIsProcessing(true);
    setReportText(null);

    const assessment = assessments.find(a => a.id === selectedId);
    
    setTimeout(() => {
      const generatedReport = `
# ESG PERFORMANCE REPORT: ${assessment?.name}
Generated on: ${new Date().toLocaleString()}

## EXECUTIVE SUMMARY
Based on the verification of ${assessment?.controls.length} controls, the organization demonstrates a robust commitment to ESG principles.

## DETAILED FINDINGS
${assessment?.controls.map(c => `- ${c.title}: ${c.category} - Status: Verified`).join('\n')}

## RECOMMENDATIONS
1. Enhance data collection for Scope 3 emissions.
2. Formalize stakeholder engagement policies.
3. Implement real-time monitoring for energy consumption.

---
End of Report
      `;
      setReportText(generatedReport);
      setAssessments(prev => prev.map(a => a.id === selectedId ? { ...a, status: 'Completed', report: generatedReport } : a));
      setIsProcessing(false);
      onLog('Completed Assessment', assessment?.name || '');
    }, 3000);
  };

  const downloadPDF = () => {
    if (!reportText) return;
    const doc = new jsPDF();
    const splitText = doc.splitTextToSize(reportText, 180);
    doc.text(splitText, 15, 20);
    doc.save(`ESG_Report_${selectedId}.pdf`);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight uppercase">Complete Assessment</h2>
        <p className="text-sm font-medium text-slate-500">Finalize verified disclosures and generate executive ESG reports.</p>
      </div>

      <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="max-w-xl space-y-6">
          <div>
            <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-2">Select Assessment</label>
            <select 
              value={selectedId} 
              onChange={e => setSelectedId(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 px-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 outline-none font-bold text-slate-700 dark:text-slate-200"
            >
              <option value="">Choose an active assessment...</option>
              {assessments.filter(a => a.status === 'Active').map(a => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
          </div>

          <button 
            onClick={handleStartAssessment}
            disabled={!selectedId || isProcessing}
            className="w-full py-5 bg-emerald-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-emerald-600/20 hover:bg-emerald-700 transition-all disabled:opacity-50 flex items-center justify-center gap-3"
          >
            {isProcessing ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Processing Assessment...
              </>
            ) : 'Start Assessment & Generate Report'}
          </button>
        </div>
      </div>

      {reportText && (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm animate-fade-in">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 uppercase tracking-tight">Generated ESG Report</h3>
            <button 
              onClick={downloadPDF}
              className="px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2"
            >
              <i className="fa-solid fa-file-pdf"></i> Download PDF
            </button>
          </div>
          <div className="bg-slate-50 dark:bg-slate-950 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 font-mono text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
            {reportText}
          </div>
        </div>
      )}
    </div>
  );
};

export default CompleteAssessmentView;
