
import React, { useState, useEffect } from 'react';
import { Role, User, ESGControl, Company, AuditLog, RiskFlag } from './types';
import { INITIAL_CONTROLS, MOCK_USERS, MOCK_COMPANIES, INITIAL_AUDIT_LOGS, INITIAL_RISKS, INITIAL_ASSESSMENTS } from './constants';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './views/DashboardView';
import ControlsView from './views/ControlsView';
import DisclosureView from './views/DisclosureView';
import AdminView from './views/AdminView';
import AdvisoryView from './views/AdvisoryView';
import LoginView from './views/LoginView';
import AuditTrailView from './views/AuditTrailView';
import RiskReviewView from './views/RiskReviewView';
import StakeholderReviewView from './views/StakeholderReviewView';
import PredefinedControlsView from './views/PredefinedControlsView';
import AgentSettingsView from './views/AgentSettingsView';
import CompleteAssessmentView from './views/CompleteAssessmentView';
import { AgentConfig, Assessment } from './types';

const INITIAL_AGENT_CONFIG: AgentConfig = {
  extraction: {
    engine: 'Docling',
    model: 'gemini-3.1-pro-preview',
    temperature: 0.7,
    maxTokens: 2048,
    reasoningMode: true,
    confidenceThreshold: 0.85,
    chunkSize: 1000,
    overlapSize: 100,
    fallbackEnabled: true
  },
  assessment: {
    embeddingModel: 'text-embedding-3-small',
    llmModel: 'gemini-3.1-pro-preview',
    similarityThreshold: 0.75,
    weights: {
      environmental: 40,
      social: 30,
      governance: 30
    },
    explainabilityMode: true,
    hallucinationGuard: true
  }
};

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<string>('dashboard');
  const [controls, setControls] = useState<ESGControl[]>(INITIAL_CONTROLS);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [companies, setCompanies] = useState<Company[]>(MOCK_COMPANIES);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);
  const [risks, setRisks] = useState<RiskFlag[]>(INITIAL_RISKS);
  const [assessments, setAssessments] = useState<Assessment[]>(INITIAL_ASSESSMENTS);
  const [agentConfig, setAgentConfig] = useState<AgentConfig>(INITIAL_AGENT_CONFIG);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const addLog = (action: string, entity: string) => {
    if (!currentUser) return;
    const newLog: AuditLog = {
      id: `l${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      role: currentUser.role,
      action,
      entity,
      timestamp: new Date().toISOString()
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const handleLogin = (username: string) => {
    const user = users.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (user) {
      setCurrentUser(user);
      addLog('Login', 'System');
      setCurrentView(user.role === 'Platform Admin' ? 'admin' : 'dashboard');
    } else {
      alert("User not found. Try 'admin', 'jakob', 'jp', or 'nelson'.");
    }
  };

  const handleLogout = () => {
    addLog('Logout', 'System');
    setCurrentUser(null);
    setCurrentView('dashboard');
  };

  if (!currentUser) return <LoginView onLogin={handleLogin} />;

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <DashboardView controls={controls} role={currentUser.role} isDarkMode={isDarkMode} risks={risks} companies={companies} setCurrentView={setCurrentView} />;
      case 'controls': return <ControlsView controls={controls} setControls={setControls} role={currentUser.role} onLog={addLog} assessments={assessments} setAssessments={setAssessments} />;
      case 'predefined_controls': return <PredefinedControlsView controls={controls} setControls={setControls} onLog={addLog} />;
      case 'agent_settings': return <AgentSettingsView config={agentConfig} setConfig={setAgentConfig} onLog={addLog} />;
      case 'disclosures': return <DisclosureView controls={controls} setControls={setControls} role={currentUser.role} onLog={addLog} assessments={assessments} setAssessments={setAssessments} currentUser={currentUser} />;
      case 'admin': return <AdminView role={currentUser.role} users={users} companies={companies} setUsers={setUsers} setCompanies={setCompanies} onLog={addLog} />;
      case 'advisory': return <AdvisoryView controls={controls} />;
      case 'audit': return <AuditTrailView logs={auditLogs} />;
      case 'risks': return <RiskReviewView risks={risks} setRisks={setRisks} controls={controls} role={currentUser.role} onLog={addLog} />;
      case 'complete_assessment': return <CompleteAssessmentView assessments={assessments} setAssessments={setAssessments} onLog={addLog} />;
      case 'stakeholder_review': return <StakeholderReviewView controls={controls} onFlagRisk={(r) => setRisks([...risks, r])} onLog={addLog} currentUser={currentUser} />;
      default: return <DashboardView controls={controls} role={currentUser.role} isDarkMode={isDarkMode} risks={risks} companies={companies} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Sidebar 
        currentView={currentView} 
        setCurrentView={(v) => { setCurrentView(v); setIsSidebarOpen(false); }} 
        role={currentUser.role} 
        onLogout={handleLogout}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      {isSidebarOpen && <div className="fixed inset-0 bg-slate-900/50 z-20 md:hidden backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)} />}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header 
          user={currentUser} 
          onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)} 
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
        />
        <main className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default App;
