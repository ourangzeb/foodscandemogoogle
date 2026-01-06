
import React, { useState } from 'react';
import { User, UserRole } from '../../types';
import { Bell, Search, Globe, ChevronDown, User as UserIcon, LogOut, Key, Edit3, Store, LayoutGrid } from 'lucide-react';

interface HeaderProps {
  user: User;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-6 flex-1">
        {/* Branch Selector */}
        {user.role === UserRole.SUPER_ADMIN && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50/50 rounded-xl border border-blue-100 cursor-pointer group hover:bg-blue-50 transition-all">
            <div className="p-1.5 bg-blue-600 rounded-lg text-white">
              <Store size={14} />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-400 leading-none">Branch</span>
              <span className="text-xs font-bold text-slate-700">Mirpur-1 (Main)</span>
            </div>
            <ChevronDown size={14} className="text-slate-400 ml-1" />
          </div>
        )}
        
        <div className="relative w-full max-w-xs hidden xl:block">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
            <Search size={16} />
          </span>
          <input 
            type="text" 
            placeholder="Search..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Language */}
        <button className="flex items-center gap-2 px-3 py-1.5 bg-blue-50/50 hover:bg-blue-50 border border-blue-100 rounded-xl text-sm text-slate-700 transition-all">
          <Globe size={16} className="text-blue-600" />
          <span className="hidden sm:inline font-bold text-xs">English</span>
        </button>

        {/* Action Buttons */}
        <button className="p-2.5 bg-orange-50/50 text-orange-500 rounded-xl border border-orange-100 hover:bg-orange-50 transition-all">
          <Bell size={18} />
        </button>
        
        <button className="p-2.5 bg-blue-50/50 text-blue-600 rounded-xl border border-blue-100 hover:bg-blue-50 transition-all">
          <LayoutGrid size={18} />
        </button>

        {/* Profile */}
        <div className="relative ml-2">
          <button 
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-3 p-1 hover:bg-slate-50 rounded-full transition-all group"
          >
            <div className="relative">
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="w-9 h-9 rounded-xl object-cover border-2 border-slate-100 group-hover:border-blue-400 transition-all"
              />
              <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div className="hidden lg:block text-left pr-2">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Hello</p>
              <p className="text-sm font-bold text-slate-800 leading-none">{user.name}</p>
            </div>
            <ChevronDown size={14} className={`text-slate-400 transition-transform ${showProfileMenu ? 'rotate-180' : ''}`} />
          </button>

          {showProfileMenu && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowProfileMenu(false)}></div>
              <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-2xl border border-slate-100 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="p-4 border-b border-slate-50 bg-slate-50/30">
                  <p className="text-sm font-bold text-slate-800">{user.name}</p>
                  <p className="text-xs text-slate-500">{user.email}</p>
                </div>
                <div className="p-2">
                  <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-xl transition-all">
                    <UserIcon size={16} /> My Profile
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-xl transition-all">
                    <Key size={16} /> Change Password
                  </button>
                  <div className="h-px bg-slate-100 my-2"></div>
                  <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-2 text-sm text-pink-600 hover:bg-pink-50 rounded-xl transition-all font-bold">
                    <LogOut size={16} /> Sign Out
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
