
import React, { useState } from 'react';

interface LoginViewProps {
  onLogin: (username: string) => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center text-3xl text-white mx-auto shadow-xl shadow-emerald-500/20 mb-6">
            <i className="fa-solid fa-leaf"></i>
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Smart ESG Advisor</h1>
          <p className="text-slate-500 mt-2">Intelligent Environmental, Social & Governance Governance Platform</p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Username</label>
              <div className="relative">
                <i className="fa-solid fa-user absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"></i>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && onLogin(username)}
                  placeholder="Enter your username (e.g. jakob)"
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm font-medium"
                />
              </div>
            </div>

            <div className="relative">
                <i className="fa-solid fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"></i>
                <input
                  type="password"
                  disabled
                  placeholder="********"
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 bg-slate-50 cursor-not-allowed opacity-50"
                />
            </div>

            <button
              onClick={() => onLogin(username)}
              className="w-full py-4 bg-emerald-600 text-white rounded-xl font-black shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Log In to Platform
            </button>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-100 grid grid-cols-2 gap-2">
            {[
              { id: 'admin', label: 'Platform Admin' },
              { id: 'jakob', label: 'Manager' },
              { id: 'jp', label: 'Officer' },
              { id: 'nelson', label: 'Stakeholder' }
            ].map(user => (
              <button
                key={user.id}
                onClick={() => setUsername(user.id)}
                className={`text-[9px] font-black py-2 rounded-lg uppercase tracking-widest transition-all ${
                  username === user.id ? 'bg-emerald-500 text-white shadow-md' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                }`}
              >
                {user.label}
              </button>
            ))}
          </div>
          <p className="text-center text-[10px] text-slate-300 mt-4 uppercase tracking-widest font-bold">Demo Role Shortcuts</p>
        </div>
        
        <p className="text-center text-xs text-slate-400 mt-8">
          Enterprise Compliance Platform &bull; v4.0.1 <br/>
          Built on GRI, TCFD, and ISSB global frameworks.
        </p>
      </div>
    </div>
  );
};

export default LoginView;
