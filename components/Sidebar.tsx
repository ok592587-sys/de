
import React from 'react';
import { Role } from '../types';

interface SidebarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  role: Role;
  onLogout: () => void;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, role, onLogout, isOpen, onClose }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-chart-line', roles: ['Platform Admin', 'Manager', 'Officer', 'Stakeholder'] },
    { id: 'predefined_controls', label: 'Predefined Controls', icon: 'fa-list-check', roles: ['Platform Admin'] },
    { id: 'agent_settings', label: 'Agent Settings', icon: 'fa-robot', roles: ['Platform Admin'] },
    { id: 'controls', label: 'Controls Management', icon: 'fa-list-check', roles: ['Manager', 'Officer'] },
    { id: 'disclosures', label: 'Disclosures', icon: 'fa-file-upload', roles: ['Manager', 'Officer'] },
    { id: 'stakeholder_review', label: 'Assessment Review', icon: 'fa-magnifying-glass-chart', roles: ['Stakeholder'] },
    { id: 'risks', label: 'Risk Review', icon: 'fa-triangle-exclamation', roles: ['Manager'] },
    { id: 'complete_assessment', label: 'Complete Assessment', icon: 'fa-file-circle-check', roles: ['Manager'] },
    { id: 'advisory', label: 'AI Advisor', icon: 'fa-robot', roles: ['Manager', 'Stakeholder'] },
    { id: 'admin', label: 'Platform Settings', icon: 'fa-users-cog', roles: ['Platform Admin'] },
    { id: 'audit', label: 'Audit Trail', icon: 'fa-clock-rotate-left', roles: ['Platform Admin', 'Manager', 'Stakeholder'] },
  ];

  const sidebarClasses = `
    fixed inset-y-0 left-0 z-30 w-64 bg-slate-950 text-white flex flex-col 
    transform transition-transform duration-300 ease-in-out
    ${isOpen ? 'translate-x-0' : '-translate-x-full'}
    md:relative md:translate-x-0 md:flex shadow-2xl
  `;

  return (
    <aside className={sidebarClasses}>
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <i className="fa-solid fa-leaf text-xl text-white"></i>
          </div>
          <h1 className="text-xl font-bold tracking-tight">Smart ESG</h1>
        </div>
        <button onClick={onClose} className="md:hidden text-slate-400 hover:text-white">
          <i className="fa-solid fa-xmark text-xl"></i>
        </button>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {menuItems.filter(item => item.roles.includes(role)).map(item => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              currentView === item.id 
              ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-900/40' 
              : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <i className={`fa-solid ${item.icon} w-5 text-center`}></i>
            <span className="font-semibold text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <div className="bg-white/5 rounded-2xl p-4 mb-4">
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Access Level</p>
          <p className="text-xs font-bold text-emerald-400 truncate uppercase">{role}</p>
        </div>
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-rose-400 transition-colors rounded-xl hover:bg-rose-400/10 font-bold text-sm"
        >
          <i className="fa-solid fa-right-from-bracket w-5"></i>
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
