
import React, { useEffect, useState } from 'react';
import { User, UserRole } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { DollarSign, Box, Users, Menu as MenuIcon, Calendar, X, TrendingUp, RefreshCw } from 'lucide-react';
import { api } from '../services/apiService';

const salesData = [
  { name: '1', sales: 0 }, { name: '2', sales: 0 }, { name: '3', sales: 0 },
  { name: '4', sales: 0 }, { name: '5', sales: 50 }, { name: '6', sales: 62.96 },
  { name: '7', sales: 5 }, { name: '8', sales: 0 }, { name: '9', sales: 0 },
  { name: '10', sales: 0 }, { name: '11', sales: 0 }, { name: '12', sales: 0 },
  { name: '13', sales: 0 }, { name: '14', sales: 0 }, { name: '15', sales: 0 },
  { name: '16', sales: 0 }, { name: '17', sales: 0 }, { name: '18', sales: 0 },
  { name: '19', sales: 0 }, { name: '20', sales: 0 }, { name: '21', sales: 0 },
  { name: '22', sales: 0 }, { name: '23', sales: 0 }, { name: '24', sales: 0 },
  { name: '25', sales: 0 }, { name: '26', sales: 0 }, { name: '27', sales: 0 },
  { name: '28', sales: 0 }, { name: '29', sales: 0 }, { name: '30', sales: 0 },
  { name: '31', sales: 0 }
];

const orderStats = [
  { time: '06:00', orders: 0 }, { time: '07:00', orders: 0 }, { time: '08:00', orders: 0 },
  { time: '09:00', orders: 0 }, { time: '10:00', orders: 0 }, { time: '11:00', orders: 0 },
  { time: '12:00', orders: 0 }, { time: '13:00', orders: 0 }, { time: '14:00', orders: 0 },
  { time: '15:00', orders: 0 }, { time: '16:00', orders: 0 }, { time: '17:00', orders: 0 },
  { time: '18:00', orders: 0 }, { time: '19:00', orders: 0 }, { time: '20:00', orders: 0 },
  { time: '21:00', orders: 4 }, { time: '22:00', orders: 0 }, { time: '23:00', orders: 0 }
];

const StatCard = ({ title, value, icon, bgColor }: any) => (
  <div className={`p-6 rounded-[1.5rem] flex items-center gap-4 text-white shadow-lg transition-transform hover:scale-[1.02] ${bgColor}`}>
    <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
      {icon}
    </div>
    <div>
      <p className="text-xs font-bold opacity-90 mb-0.5 tracking-wide">{title}</p>
      <h3 className="text-2xl font-black tracking-tight">{value}</h3>
    </div>
  </div>
);

const Dashboard: React.FC<{ user: User }> = ({ user }) => {
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({ 
    sales: '$62.96', 
    orders: '1', 
    customers: '0', 
    items: '0' 
  });

  const fetchStats = async () => {
    setLoading(true);
    try {
      const start = '2026-01-01';
      const end = '2026-01-31';

      // Pattern: Unified API calls to Spring Boot backend
      // In production, these would be:
      // const [salesRes, ordersRes, custRes, itemsRes] = await Promise.all([
      //   api.dashboard.getTotalSales(start, end),
      //   api.dashboard.getTotalOrders(start, end),
      //   api.dashboard.getTotalCustomers(start, end),
      //   api.dashboard.getTotalMenuItems(start, end)
      // ]);
      // setStats({
      //   sales: salesRes.data.total_sales,
      //   orders: ordersRes.data.total_orders.toString(),
      //   customers: custRes.data.total_customers.toString(),
      //   items: itemsRes.data.total_menu_items.toString()
      // });
      
      await new Promise(r => setTimeout(r, 1000));
      console.log("Mock: Stats updated from Spring Boot API endpoints.");
    } catch (e) {
      console.error("Dashboard Fetch Error:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* System Sync Banner */}
      <div className="bg-blue-600 border border-blue-500 px-6 py-4 rounded-[1.5rem] relative flex items-center justify-between text-white shadow-xl shadow-blue-100">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center animate-pulse">
            <RefreshCw size={20} />
          </div>
          <div>
            <p className="font-black text-sm tracking-tight">Active API Synchronization</p>
            <p className="text-white/70 text-xs font-medium">Connected to Spring Boot v2.0 Production Service</p>
          </div>
        </div>
        <button 
          onClick={fetchStats}
          disabled={loading}
          className={`px-4 py-2 bg-white text-blue-600 rounded-xl text-xs font-black shadow-sm hover:bg-slate-50 transition-all ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {loading ? 'SYNCING...' : 'SYNC NOW'}
        </button>
      </div>

      {/* Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-blue-600 tracking-tight leading-none mb-2">Good Evening!</h2>
          <p className="text-slate-800 text-xl font-black">{user.name}</p>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-500 shadow-sm self-start">
           <Calendar size={16} className="text-blue-500" /> 01/01/2026 - 01/31/2026 <X size={14} className="cursor-pointer ml-1 text-slate-300 hover:text-slate-600" />
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Sales" value={stats.sales} icon={<DollarSign size={28} />} bgColor="bg-[#F84894]" />
        <StatCard title="Total Orders" value={stats.orders} icon={<Box size={28} />} bgColor="bg-[#796EFF]" />
        <StatCard title="Total Customers" value={stats.customers} icon={<Users size={28} />} bgColor="bg-[#4E81FF]" />
        <StatCard title="Total Menu Items" value={stats.items} icon={<MenuIcon size={28} />} bgColor="bg-[#B352FF]" />
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-black text-slate-800 text-lg">Sales Summary</h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Real-time performance</p>
            </div>
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl"><TrendingUp size={18} /></div>
          </div>
          
          <div className="flex gap-10 mb-8 border-b border-slate-50 pb-6">
            <div>
              <p className="text-2xl font-black text-slate-800 tracking-tight">{stats.sales}</p>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Total Revenue</p>
            </div>
            <div>
              <p className="text-2xl font-black text-slate-800 tracking-tight">$2.10</p>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Avg. Daily Sales</p>
            </div>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F84894" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#F84894" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  itemStyle={{ fontWeight: 'black', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="sales" stroke="#F84894" fillOpacity={1} fill="url(#colorSales)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-black text-slate-800 text-lg">Order Traffic</h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Hourly statistics</p>
            </div>
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl"><Box size={18} /></div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={orderStats}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="orders" fill="#4E81FF" radius={[4, 4, 0, 0]} barSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
