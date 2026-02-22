
import React from 'react';
import { User } from '../types';

interface HeaderProps {
  user: User;
  onMenuToggle: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onMenuToggle, isDarkMode, toggleDarkMode }) => {
  return (
    <header className="h-20 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 md:px-8 flex items-center justify-between sticky top-0 z-10 shrink-0 transition-colors duration-300">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuToggle}
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
        >
          <i className="fa-solid fa-bars"></i>
        </button>
        <div>
          <h2 className="text-lg md:text-xl font-bold text-slate-800 dark:text-slate-100 leading-none mb-1">Welcome, {user.name}</h2>
          <p className="text-[10px] md:text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">
            {user.company} &bull; FY2024 Compliance Cycle
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-3 md:gap-6">
        <button
          onClick={toggleDarkMode}
          className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-amber-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all border border-slate-200 dark:border-slate-700"
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          <i className={`fa-solid ${isDarkMode ? 'fa-sun' : 'fa-moon'}`}></i>
        </button>

        <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 rounded-full border border-amber-100 dark:border-amber-900/50">
          <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse"></span>
          <span className="text-[10px] font-bold uppercase tracking-widest">Audit Live</span>
        </div>
        
        <div className="flex items-center gap-3 pl-3 md:pl-6 border-l border-slate-200 dark:border-slate-800">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{user.name}</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase">{user.role}</p>
          </div>
          <div className="w-9 h-9 md:w-11 md:h-11 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 overflow-hidden border-2 border-slate-100 dark:border-slate-800 shadow-sm">
             <img src={`https://picsum.photos/seed/${user.id}/80/80`} alt="Avatar" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
