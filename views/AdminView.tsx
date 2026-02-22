
import React, { useState } from 'react';
import { Role, Company, User } from '../types';
import Modal from '../components/Modal';

interface AdminViewProps {
  role: Role;
  users: User[];
  companies: Company[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  setCompanies: React.Dispatch<React.SetStateAction<Company[]>>;
  onLog: (a: string, e: string) => void;
}

const AdminView: React.FC<AdminViewProps> = ({ role, users, companies, setUsers, setCompanies, onLog }) => {
  const [activeTab, setActiveTab] = useState<'companies' | 'users'>('companies');
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<'company' | 'user' | 'confirm-delete'>('company');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ id: string, name: string, type: 'company' | 'user' } | null>(null);
  
  const [newCo, setNewCo] = useState<Partial<Company>>({
    status: 'Onboarding',
    address: { street: '', region: '', state: '', country: '' }
  });

  const [newUser, setNewUser] = useState<Partial<User>>({
    role: 'Officer',
    company: ''
  });

  const handleAddCompany = () => {
    if (!newCo.name) return;
    if (editingId) {
      setCompanies(prev => prev.map(c => c.id === editingId ? { ...c, ...newCo } as Company : c));
      onLog('Updated Company', newCo.name);
    } else {
      const co = { ...newCo, id: `co${Date.now()}` } as Company;
      setCompanies(prev => [...prev, co]);
      onLog('Created Company', co.name);
    }
    closeModal();
  };

  const handleDeleteCompany = (id: string, name: string) => {
    setDeleteTarget({ id, name, type: 'company' });
    setModalMode('confirm-delete');
    setShowModal(true);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.type === 'company') {
      setCompanies(prev => prev.filter(c => c.id !== deleteTarget.id));
      onLog('Deleted Company', deleteTarget.name);
    } else {
      setUsers(prev => prev.filter(u => u.id !== deleteTarget.id));
      onLog('Deleted User', deleteTarget.name);
    }
    closeModal();
  };

  const handleEditCompany = (co: Company) => {
    setNewCo(co);
    setEditingId(co.id);
    setModalMode('company');
    setShowModal(true);
  };

  const handleAddUser = () => {
    if (!newUser.name) return;
    if (editingId) {
      setUsers(prev => prev.map(u => u.id === editingId ? { ...u, ...newUser } as User : u));
      onLog('Updated User', newUser.name);
    } else {
      const u = { ...newUser, id: `u${Date.now()}`, username: newUser.name.toLowerCase().replace(/\s+/g, '') } as User;
      setUsers(prev => [...prev, u]);
      onLog('Created User', u.name);
    }
    closeModal();
  };

  const handleDeleteUser = (id: string, name: string) => {
    setDeleteTarget({ id, name, type: 'user' });
    setModalMode('confirm-delete');
    setShowModal(true);
  };

  const handleEditUser = (u: User) => {
    setNewUser(u);
    setEditingId(u.id);
    setModalMode('user');
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setDeleteTarget(null);
    setNewCo({ status: 'Onboarding', address: { street: '', region: '', state: '', country: '' } });
    setNewUser({ role: 'Officer', company: '' });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100 tracking-tight">Platform Settings</h2>
          <p className="text-sm font-medium text-slate-500">Orchestrate companies, users, and platform permissions.</p>
        </div>
        <div className="flex bg-white dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <button 
            onClick={() => setActiveTab('companies')}
            className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'companies' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500'}`}
          >Companies</button>
          <button 
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'users' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500'}`}
          >Users</button>
        </div>
      </div>

      {activeTab === 'companies' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button 
              onClick={() => { setModalMode('company'); setShowModal(true); }}
              className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-lg shadow-emerald-600/20 hover:bg-emerald-700"
            >+ Register New Company</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companies.map(co => (
              <div key={co.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-500">
                    <i className="fa-solid fa-building text-xl"></i>
                  </div>
                  <span className={`px-2 py-1 rounded text-[10px] font-black uppercase ${co.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                    {co.status}
                  </span>
                </div>
                <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-1">{co.name}</h4>
                <p className="text-xs text-slate-500 mb-4 font-medium uppercase tracking-widest">{co.industry}</p>
                <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                   <div className="flex items-center gap-2"><i className="fa-solid fa-user-tie w-4"></i> {co.contactName}</div>
                   <div className="flex items-center gap-2"><i className="fa-solid fa-location-dot w-4"></i> {co.address.country}</div>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between">
                   <button type="button" onClick={() => handleEditCompany(co)} className="text-xs font-bold text-slate-400 hover:text-slate-900">Edit Details</button>
                   <button type="button" onClick={() => handleDeleteCompany(co.id, co.name)} className="text-xs font-bold text-rose-500 hover:text-rose-700">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button 
              onClick={() => { setModalMode('user'); setShowModal(true); }}
              className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-lg shadow-emerald-600/20 hover:bg-emerald-700"
            >+ Create New User</button>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-slate-50 dark:bg-slate-800/50">
                <tr>
                  <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-500 tracking-widest">Full Name</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-500 tracking-widest">Role</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-500 tracking-widest">Associated Company</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-500 tracking-widest text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {users.map(u => (
                  <tr key={u.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50">
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{u.name}</p>
                      <p className="text-xs text-slate-400">@{u.username}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded uppercase">{u.role}</span>
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-slate-600 dark:text-slate-400">{u.company}</td>
                    <td className="px-6 py-4 text-right">
                      <button type="button" onClick={() => handleEditUser(u)} className="text-slate-400 hover:text-slate-900 p-2"><i className="fa-solid fa-pen-to-square"></i></button>
                      <button type="button" onClick={() => handleDeleteUser(u.id, u.name)} className="text-slate-400 hover:text-rose-500 p-2"><i className="fa-solid fa-trash-can"></i></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal isOpen={showModal} onClose={closeModal}>
        {modalMode === 'company' ? (
          <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-[2rem] p-8 shadow-2xl border border-slate-200 dark:border-slate-800">
             <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100 mb-6 tracking-tight">
               {editingId ? 'Edit Company' : 'Register Company'}
             </h3>
             <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                   <div>
                      <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-2">Company Name</label>
                      <input type="text" value={newCo.name || ''} onChange={e => setNewCo({...newCo, name: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 outline-none" />
                   </div>
                   <div>
                      <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-2">Industry</label>
                      <input type="text" value={newCo.industry || ''} onChange={e => setNewCo({...newCo, industry: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 outline-none" />
                   </div>
                   <div>
                      <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-2">Contact Person</label>
                      <input type="text" value={newCo.contactName || ''} onChange={e => setNewCo({...newCo, contactName: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 outline-none" />
                   </div>
                </div>
                <div className="space-y-4">
                   <div>
                      <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-2">Email Address</label>
                      <input type="email" value={newCo.email || ''} onChange={e => setNewCo({...newCo, email: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 outline-none" />
                   </div>
                   <div>
                      <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-2">Country</label>
                      <input type="text" value={newCo.address?.country || ''} onChange={e => setNewCo({...newCo, address: {...newCo.address!, country: e.target.value}})} className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 outline-none" />
                   </div>
                   <div>
                      <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-2">Initial Status</label>
                      <select value={newCo.status} onChange={e => setNewCo({...newCo, status: e.target.value as any})} className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 outline-none">
                         <option value="Onboarding">Onboarding</option>
                         <option value="Active">Active</option>
                      </select>
                   </div>
                </div>
             </div>
             <div className="mt-8 flex gap-4">
                <button onClick={closeModal} className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 rounded-xl font-bold text-slate-600 dark:text-slate-300">Cancel</button>
                <button onClick={handleAddCompany} className="flex-1 py-4 bg-emerald-600 text-white rounded-xl font-black shadow-lg shadow-emerald-600/20">
                  {editingId ? 'Save Changes' : 'Finalize Registration'}
                </button>
             </div>
          </div>
        ) : modalMode === 'user' ? (
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-[2rem] p-8 shadow-2xl border border-slate-200 dark:border-slate-800">
             <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100 mb-6 tracking-tight">
               {editingId ? 'Edit User' : 'Create New User'}
             </h3>
             <div className="space-y-4">
                <div>
                   <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-2">Full Name</label>
                   <input type="text" value={newUser.name || ''} onChange={e => setNewUser({...newUser, name: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 outline-none" />
                </div>
                <div>
                   <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-2">Role</label>
                   <select value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value as any})} className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 outline-none">
                      <option value="Platform Admin">Platform Admin</option>
                      <option value="Manager">Manager</option>
                      <option value="Officer">Officer</option>
                      <option value="Stakeholder">Stakeholder</option>
                   </select>
                </div>
                <div>
                   <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-2">Associated Company</label>
                   <select value={newUser.company} onChange={e => setNewUser({...newUser, company: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 outline-none">
                      <option value="">Select Company</option>
                      {companies.map(co => (
                        <option key={co.id} value={co.name}>{co.name}</option>
                      ))}
                   </select>
                </div>
             </div>
             <div className="mt-8 flex gap-4">
                <button onClick={closeModal} className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 rounded-xl font-bold text-slate-600 dark:text-slate-300">Cancel</button>
                <button onClick={handleAddUser} className="flex-1 py-4 bg-emerald-600 text-white rounded-xl font-black shadow-lg shadow-emerald-600/20">
                  {editingId ? 'Save Changes' : 'Create User'}
                </button>
             </div>
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-[2rem] p-8 shadow-2xl border border-slate-200 dark:border-slate-800 text-center">
             <div className="w-16 h-16 bg-rose-50 dark:bg-rose-900/30 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fa-solid fa-triangle-exclamation text-2xl"></i>
             </div>
             <h3 className="text-xl font-black text-slate-900 dark:text-slate-100 mb-2 tracking-tight">Confirm Deletion</h3>
             <p className="text-sm text-slate-500 mb-8">Are you sure you want to delete <span className="font-bold text-slate-900 dark:text-slate-100">{deleteTarget?.name}</span>? This action cannot be undone.</p>
             <div className="flex gap-4">
                <button onClick={closeModal} className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 rounded-xl font-bold text-slate-600 dark:text-slate-300">Cancel</button>
                <button onClick={confirmDelete} className="flex-1 py-3 bg-rose-500 text-white rounded-xl font-black shadow-lg shadow-rose-500/20">Delete</button>
             </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminView;
