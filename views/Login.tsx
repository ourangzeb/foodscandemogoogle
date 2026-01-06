
import React, { useState } from 'react';
import { User, UserRole } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const demoUsers: Record<UserRole, User> = {
    [UserRole.SUPER_ADMIN]: { id: '1', name: 'Super Admin', email: 'admin@foodscan.com', role: UserRole.SUPER_ADMIN, avatar: 'https://i.pravatar.cc/150?u=admin' },
    [UserRole.BRANCH_MANAGER]: { id: '2', name: 'Branch Mgr. Sarah', email: 'manager@foodscan.com', role: UserRole.BRANCH_MANAGER, avatar: 'https://i.pravatar.cc/150?u=sarah', branchId: 'B01' },
    [UserRole.CHEF_ADMIN]: { id: '3', name: 'Executive Chef Marco', email: 'chefadmin@foodscan.com', role: UserRole.CHEF_ADMIN, avatar: 'https://i.pravatar.cc/150?u=marco' },
    [UserRole.POS_OPERATOR]: { id: '4', name: 'POS Op. Kevin', email: 'pos@foodscan.com', role: UserRole.POS_OPERATOR, avatar: 'https://i.pravatar.cc/150?u=kevin' },
    [UserRole.CHEF]: { id: '5', name: 'Chef de Partie Lee', email: 'chef@foodscan.com', role: UserRole.CHEF, avatar: 'https://i.pravatar.cc/150?u=lee' },
    [UserRole.CUSTOMER]: { id: '6', name: 'Guest', email: 'guest@foodscan.com', role: UserRole.CUSTOMER, avatar: 'https://i.pravatar.cc/150?u=guest' },
  };

  const handleDemoLogin = (role: UserRole) => {
    onLogin(demoUsers[role]);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 bg-white rounded-[2rem] shadow-2xl overflow-hidden">
        <div className="p-12 flex flex-col justify-center bg-blue-600 text-white">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 font-black text-2xl mb-8">FS</div>
          <h1 className="text-4xl font-black mb-4">FoodScan Pro</h1>
          <p className="text-blue-100 text-lg">Next-generation restaurant management with QR integration.</p>
          <div className="mt-12 space-y-4">
             <div className="flex items-center gap-3">
               <div className="w-2 h-2 rounded-full bg-blue-300"></div>
               <span className="text-sm">Real-time KDS & POS</span>
             </div>
             <div className="flex items-center gap-3">
               <div className="w-2 h-2 rounded-full bg-blue-300"></div>
               <span className="text-sm">Role-based Access Control</span>
             </div>
             <div className="flex items-center gap-3">
               <div className="w-2 h-2 rounded-full bg-blue-300"></div>
               <span className="text-sm">Branch Management</span>
             </div>
          </div>
        </div>

        <div className="p-12 bg-white">
          <h2 className="text-2xl font-bold text-slate-800 mb-8">Sign In</h2>
          
          <div className="grid grid-cols-1 gap-3 mb-8">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Demo Accounts</p>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => handleDemoLogin(UserRole.SUPER_ADMIN)} className="p-3 text-xs font-bold bg-slate-50 border border-slate-100 rounded-xl hover:bg-blue-50 hover:border-blue-200 transition-all">Super Admin</button>
              <button onClick={() => handleDemoLogin(UserRole.BRANCH_MANAGER)} className="p-3 text-xs font-bold bg-slate-50 border border-slate-100 rounded-xl hover:bg-blue-50 hover:border-blue-200 transition-all">Branch Mgr</button>
              <button onClick={() => handleDemoLogin(UserRole.CHEF_ADMIN)} className="p-3 text-xs font-bold bg-slate-50 border border-slate-100 rounded-xl hover:bg-blue-50 hover:border-blue-200 transition-all">Chef Admin</button>
              <button onClick={() => handleDemoLogin(UserRole.POS_OPERATOR)} className="p-3 text-xs font-bold bg-slate-50 border border-slate-100 rounded-xl hover:bg-blue-50 hover:border-blue-200 transition-all">POS Op</button>
              <button onClick={() => handleDemoLogin(UserRole.CHEF)} className="p-3 text-xs font-bold bg-slate-50 border border-slate-100 rounded-xl hover:bg-blue-50 hover:border-blue-200 transition-all col-span-2">Line Chef</button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-slate-400 font-bold">Or use email</span></div>
          </div>

          <div className="mt-8 space-y-4">
            <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
            <input type="password" placeholder="Password" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
            <button className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl shadow-lg hover:bg-black transition-all">Login to Dashboard</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
