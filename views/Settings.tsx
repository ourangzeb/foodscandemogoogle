
import React, { useState } from 'react';
import { 
  Building2, Globe, MapPin, Mail, Lock, Bell, 
  BarChart3, Palette, DollarSign, List, Layers, 
  Receipt, FileText, ShieldCheck, Languages, MessageSquare, CreditCard, Award
} from 'lucide-react';

const SettingsView: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Company');

  const tabs = [
    { id: 'Company', icon: <Building2 size={18} /> },
    { id: 'Site', icon: <Globe size={18} /> },
    { id: 'Branches', icon: <MapPin size={18} /> },
    { id: 'Mail', icon: <Mail size={18} /> },
    { id: 'OTP', icon: <Lock size={18} /> },
    { id: 'Notification', icon: <Bell size={18} /> },
    { id: 'Notification Alert', icon: <Bell size={18} /> },
    { id: 'Analytics', icon: <BarChart3 size={18} /> },
    { id: 'Theme', icon: <Palette size={18} /> },
    { id: 'Currencies', icon: <DollarSign size={18} /> },
    { id: 'Item Categories', icon: <List size={18} /> },
    { id: 'Item Attributes', icon: <Layers size={18} /> },
    { id: 'Taxes', icon: <Receipt size={18} /> },
    { id: 'Pages', icon: <FileText size={18} /> },
    { id: 'Role & Permissions', icon: <ShieldCheck size={18} /> },
    { id: 'Languages', icon: <Languages size={18} /> },
    { id: 'Sms Gateway', icon: <MessageSquare size={18} /> },
    { id: 'Payment Gateway', icon: <CreditCard size={18} /> },
    { id: 'License', icon: <Award size={18} /> },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <span className="font-medium text-slate-400">Dashboard</span>
        <span className="text-slate-300">/</span>
        <span className="font-medium text-slate-400">Settings</span>
        <span className="text-slate-300">/</span>
        <span className="font-bold text-slate-800">{activeTab}</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Nav */}
        <div className="w-full lg:w-72 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 bg-slate-50/50 border-b border-slate-100">
            <h4 className="font-bold text-slate-800 text-sm">Settings Menu</h4>
          </div>
          <div className="overflow-y-auto max-h-[60vh] p-2 space-y-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all ${
                  activeTab === tab.id 
                    ? 'bg-blue-50 text-blue-600 font-bold' 
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span className={activeTab === tab.id ? 'text-blue-600' : 'text-slate-400'}>
                  {tab.icon}
                </span>
                {tab.id}
              </button>
            ))}
          </div>
        </div>

        {/* Form Area */}
        <div className="flex-1 bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
          <h3 className="text-xl font-bold text-slate-800 mb-8 border-b border-slate-50 pb-4">{activeTab}</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Name <span className="text-pink-500">*</span></label>
              <input 
                type="text" 
                defaultValue="FoodScan - QrCode Restaurant Menu Maker"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email <span className="text-pink-500">*</span></label>
              <input 
                type="email" 
                defaultValue="info@foodscan.com"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Phone <span className="text-pink-500">*</span></label>
              <input 
                type="text" 
                defaultValue="+1234567890"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Website</label>
              <input 
                type="text" 
                defaultValue="https://foodscan.io"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Address <span className="text-pink-500">*</span></label>
              <textarea 
                rows={3}
                defaultValue="House : 25, Road No: 2, Block A, City Center"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              />
            </div>
          </div>

          <div className="mt-8">
            <button className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all">
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
