
import React, { useState } from 'react';
import { AuditLog } from '../types';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface AuditTrailViewProps {
  logs: AuditLog[];
}

const AuditTrailView: React.FC<AuditTrailViewProps> = ({ logs }) => {
  const [filter, setFilter] = useState('');
  const [severityFilter, setSeverityFilter] = useState('All');

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.userName.toLowerCase().includes(filter.toLowerCase()) || 
                         log.action.toLowerCase().includes(filter.toLowerCase()) ||
                         log.entity.toLowerCase().includes(filter.toLowerCase());
    return matchesSearch;
  });

  const exportToPDF = () => {
    const doc = new jsPDF();
    const timestamp = new Date().toLocaleString();

    // Header
    doc.setFontSize(22);
    doc.setTextColor(16, 185, 129); // emerald-600
    doc.text('Smart ESG', 14, 20);
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text('Global Audit Trail Report', 14, 28);
    doc.text(`Generated on: ${timestamp}`, 14, 34);
    
    // Draw a line
    doc.setDrawColor(200);
    doc.line(14, 38, 196, 38);

    const tableData = filteredLogs.map(log => [
      new Date(log.timestamp).toLocaleString(),
      log.userName,
      log.action,
      log.entity,
      'v1.2 -> v1.3' // Placeholder as in UI
    ]);

    autoTable(doc, {
      startY: 45,
      head: [['Timestamp', 'User', 'Action', 'Module', 'Changes']],
      body: tableData,
      headStyles: { fillColor: [15, 23, 42] }, // slate-900
      styles: { fontSize: 8 },
      alternateRowStyles: { fillColor: [248, 250, 252] }
    });

    doc.save(`smart_esg_audit_trail_${Date.now()}.pdf`);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight">Global Audit Trail</h2>
          <p className="text-sm font-medium text-slate-500">Comprehensive traceability for all system-wide administrative and AI actions.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
            <input 
              type="text" 
              placeholder="Search logs..." 
              value={filter}
              onChange={e => setFilter(e.target.value)}
              className="pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold outline-none focus:ring-2 ring-emerald-500/20 w-64"
            />
          </div>
          <button 
            onClick={exportToPDF}
            className="text-xs font-black uppercase bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50"
          >Export Logs</button>
        </div>
      </div>

      <div className="flex gap-4 mb-2">
        {['All', 'Info', 'Warning', 'Critical'].map(sev => (
          <button 
            key={sev}
            onClick={() => setSeverityFilter(sev)}
            className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
              severityFilter === sev ? 'bg-slate-900 text-white' : 'bg-white dark:bg-slate-900 text-slate-400 border border-slate-200 dark:border-slate-800'
            }`}
          >{sev}</button>
        ))}
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/50">
              <tr>
                <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Timestamp</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">User / IP</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Action Type</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Module</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Changes (Prev → New)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredLogs.map(log => (
                <tr key={log.id} className="text-xs hover:bg-slate-50/50 dark:hover:bg-slate-800/50">
                  <td className="px-6 py-4 font-mono text-slate-400 whitespace-nowrap">{new Date(log.timestamp).toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-slate-800 dark:text-slate-100">{log.userName}</p>
                    <p className="text-[9px] font-mono text-slate-400">192.168.1.{Math.floor(Math.random() * 255)}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`font-black uppercase tracking-widest ${
                      log.action.includes('Delete') || log.action.includes('Archive') ? 'text-rose-500' :
                      log.action.includes('Update') ? 'text-amber-500' : 'text-emerald-500'
                    }`}>{log.action}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-[9px] font-bold text-slate-500 uppercase">{log.entity.includes('Control') ? 'Controls' : 'System'}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <span className="text-slate-400 line-through italic">v1.2</span>
                       <i className="fa-solid fa-arrow-right text-[10px] text-slate-300"></i>
                       <span className="font-bold text-slate-700 dark:text-slate-200">v1.3</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AuditTrailView;
