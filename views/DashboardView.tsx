
import React from 'react';
import { ESGControl, Role, RiskFlag, Company } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Cell as PieCell, Legend } from 'recharts';

interface DashboardViewProps {
  controls: ESGControl[];
  role: Role;
  risks: RiskFlag[];
  companies: Company[];
  isDarkMode?: boolean;
  setCurrentView?: (view: string) => void;
}

const DashboardView: React.FC<DashboardViewProps> = ({ controls, role, risks, companies, isDarkMode, setCurrentView }) => {
  const isAdmin = role === 'Platform Admin';

  const stats = isAdmin ? [
    { label: 'Total Companies', value: companies.length.toString(), icon: 'fa-building', color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
    { label: 'Assessments Generated', value: '1,284', icon: 'fa-file-contract', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-500/10' },
    { label: 'Docs Processed', value: '4,592', icon: 'fa-file-pdf', color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-500/10' },
    { label: 'Master Controls', value: controls.filter(c => c.source === 'Predefined').length.toString(), icon: 'fa-list-check', color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-500/10' },
  ] : [
    { label: 'Platform Compliance', value: '68%', icon: 'fa-shield-heart', color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
    { label: 'Active Assessments', value: '12', icon: 'fa-clipboard-list', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-500/10' },
    { label: 'Risk Flags', value: risks.filter(r => !r.managerComment).length.toString(), icon: 'fa-triangle-exclamation', color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-500/10' },
    { label: 'Managed Metrics', value: controls.length.toString(), icon: 'fa-database', color: 'text-slate-500', bg: 'bg-slate-50 dark:bg-slate-500/10' },
  ];

  const sectorData = [
    { name: 'Banking', value: 25, fill: '#10b981' },
    { name: 'Manufacturing', value: 30, fill: '#3b82f6' },
    { name: 'Energy', value: 20, fill: '#8b5cf6' },
    { name: 'Retail', value: 15, fill: '#f59e0b' },
    { name: 'Technology', value: 10, fill: '#64748b' },
  ];

  const countryData = [
    { name: 'USA', count: 45 },
    { name: 'UK', count: 32 },
    { name: 'Germany', count: 28 },
    { name: 'France', count: 22 },
    { name: 'Japan', count: 18 },
  ];

  const pillarData = [
    { name: 'Governance', score: 85, fill: '#10b981' },
    { name: 'Environmental', score: 42, fill: '#3b82f6' },
    { name: 'Social', score: 95, fill: '#8b5cf6' },
    { name: 'Risk Mit.', score: 60, fill: '#f59e0b' },
  ];

  const chartTextColor = isDarkMode ? '#94a3b8' : '#64748b';
  const gridColor = isDarkMode ? '#1e293b' : '#f1f5f9';

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight">
            {isAdmin ? 'System-Wide Analytics' : 'Executive Dashboard'}
          </h2>
          <p className="text-sm font-medium text-slate-500">
            {isAdmin ? 'Monitoring platform adoption, control usage, and AI performance.' : 'Real-time Environmental, Social & Governance performance tracking.'}
          </p>
        </div>
        <div className="px-4 py-2 bg-emerald-50 dark:bg-emerald-950/30 rounded-full border border-emerald-100 dark:border-emerald-900/50 flex items-center gap-2">
           <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
           <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
             {isAdmin ? 'Platform Status: Healthy' : 'FY2024 Active Session'}
           </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all">
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center text-2xl shadow-sm`}>
                <i className={`fa-solid ${stat.icon}`}></i>
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                <p className="text-2xl font-black text-slate-900 dark:text-slate-100">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isAdmin ? (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 mb-8">Company Adoption by Sector</h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sectorData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {sectorData.map((entry, index) => (
                        <PieCell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', backgroundColor: isDarkMode ? '#0f172a' : '#ffffff' }}
                    />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 mb-8">Registered Companies per Country</h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={countryData} layout="vertical" margin={{ left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke={gridColor} />
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: chartTextColor, fontSize: 11, fontWeight: 700}} />
                    <Tooltip 
                      cursor={{fill: isDarkMode ? '#1e293b' : '#f8fafc'}}
                      contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', backgroundColor: isDarkMode ? '#0f172a' : '#ffffff' }}
                    />
                    <Bar dataKey="count" fill="#3b82f6" radius={[0, 8, 8, 0]} barSize={25} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-lg font-black text-slate-900 dark:text-slate-100">Control Usage Metrics</h3>
              <div className="flex gap-4">
                <select className="bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 outline-none">
                  <option>All Categories</option>
                  <option>Environmental</option>
                  <option>Social</option>
                  <option>Governance</option>
                </select>
                <button className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-[10px] font-black uppercase tracking-widest">Export CSV</button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800">
                    <th className="pb-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Control ID</th>
                    <th className="pb-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Control Name</th>
                    <th className="pb-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Category</th>
                    <th className="pb-4 text-[10px] font-black uppercase text-slate-400 tracking-widest text-center">Times Selected</th>
                    <th className="pb-4 text-[10px] font-black uppercase text-slate-400 tracking-widest text-right">Last Selected</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                  {controls.filter(c => c.source === 'Predefined').slice(0, 5).map(control => (
                    <tr key={control.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50">
                      <td className="py-4 font-mono text-xs text-slate-400">{control.id}</td>
                      <td className="py-4 font-bold text-slate-900 dark:text-slate-100">{control.title}</td>
                      <td className="py-4">
                        <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded ${
                          control.category === 'Environmental' ? 'bg-emerald-50 text-emerald-600' :
                          control.category === 'Social' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'
                        }`}>{control.category}</span>
                      </td>
                      <td className="py-4 text-center font-black text-slate-900 dark:text-slate-100">{Math.floor(Math.random() * 50) + 10}</td>
                      <td className="py-4 text-right text-xs font-medium text-slate-500">2024-02-15</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-black text-slate-900 dark:text-slate-100">Framework Compliance Matrix</h3>
              {isAdmin && (
                <button className="text-[10px] font-black uppercase text-slate-400 hover:text-slate-900 transition-colors">Generate Report</button>
              )}
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={pillarData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: chartTextColor, fontSize: 11, fontWeight: 700}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: chartTextColor, fontSize: 11, fontWeight: 700}} unit="%" domain={[0, 100]} />
                  <Tooltip 
                    cursor={{fill: isDarkMode ? '#1e293b' : '#f8fafc'}}
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', backgroundColor: isDarkMode ? '#0f172a' : '#ffffff' }}
                  />
                  <Bar dataKey="score" radius={[8, 8, 0, 0]} barSize={45}>
                     {pillarData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 mb-6">Recent Risk Inquiries</h3>
            <div className="space-y-4">
              {risks.slice(0, 4).map(r => (
                <div key={r.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 group transition-all hover:bg-white dark:hover:bg-slate-800 hover:shadow-lg">
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-[10px] font-black uppercase text-rose-500 tracking-widest">Active Risk Flag</p>
                    <span className="text-[9px] font-mono text-slate-400">{new Date(r.timestamp).toLocaleDateString()}</span>
                  </div>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200 line-clamp-1">{r.reason}</p>
                  <div className="mt-3 flex items-center justify-between">
                     <span className="text-[10px] font-bold text-slate-400">By {r.reportedBy}</span>
                     <button className="text-[10px] font-black text-emerald-600 uppercase group-hover:underline">Resolve</button>
                  </div>
                </div>
              ))}
            </div>
            <button 
              onClick={() => setCurrentView?.('risks')}
              className="w-full mt-6 py-4 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all border border-slate-200 dark:border-slate-700"
            >
              View All Risk Reports
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardView;
