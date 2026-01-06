
import React from 'react';
import { Plus, Filter, FileUp, FileDown, Edit2, Trash2, Eye, ChevronLeft, ChevronRight } from 'lucide-react';

const Items: React.FC = () => {
  const items = [
    { name: 'Soda (Can)', category: 'Beverages', price: 1.50, status: 'Active' },
    { name: 'Soda (Bottle)', category: 'Beverages', price: 1.00, status: 'Active' },
    { name: 'Mojito', category: 'Beverages', price: 2.00, status: 'Active' },
    { name: 'Iced Coffee', category: 'Beverages', price: 1.50, status: 'Active' },
    { name: 'Homemade Lemonade', category: 'Beverages', price: 1.50, status: 'Active' },
    { name: 'Espresso', category: 'Beverages', price: 1.00, status: 'Active' },
    { name: 'Chai Latte', category: 'Beverages', price: 1.00, status: 'Active' },
    { name: 'Cappuccino', category: 'Beverages', price: 1.50, status: 'Active' },
    { name: 'Potato Pancakes', category: 'Side Orders', price: 1.50, status: 'Active' },
    { name: 'Onion Rings', category: 'Side Orders', price: 1.00, status: 'Active' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-slate-400 font-bold">
        <span>Dashboard</span>
        <span className="text-slate-200">/</span>
        <span className="text-slate-600">Items</span>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/20 overflow-hidden">
        <div className="p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <h3 className="text-xl font-black text-slate-800">Items</h3>
          <div className="flex flex-wrap items-center gap-3">
            <select className="px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold text-slate-600 outline-none focus:ring-1 focus:ring-blue-500">
              <option>10</option>
              <option>25</option>
              <option>50</option>
            </select>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-100 text-blue-600 font-bold rounded-xl text-xs hover:bg-blue-50 transition-all">
              <Filter size={14} /> Filter
            </button>
            <div className="flex items-center bg-white border border-slate-100 rounded-xl overflow-hidden">
               <button className="px-4 py-2.5 text-blue-600 font-bold text-xs hover:bg-blue-50 flex items-center gap-2 border-r border-slate-100 transition-all">
                 <FileUp size={14} /> Export
               </button>
               <button className="px-4 py-2.5 text-blue-600 font-bold text-xs hover:bg-blue-50 flex items-center gap-2 transition-all">
                 <FileDown size={14} /> Import
               </button>
            </div>
            <button className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-black hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">
              <Plus size={16} /> Add Item
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 border-b border-slate-100">
              <tr>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Name</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Category</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Price</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {items.map((item, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-all group">
                  <td className="px-8 py-4.5 text-sm font-bold text-slate-700">{item.name}</td>
                  <td className="px-8 py-4.5 text-sm text-slate-500 font-medium">{item.category}</td>
                  <td className="px-8 py-4.5 text-sm font-bold text-slate-800">{item.price.toFixed(2)}</td>
                  <td className="px-8 py-4.5">
                    <span className="px-3 py-1 bg-green-50 text-green-500 text-[10px] font-black rounded-lg">
                      {item.status}
                    </span>
                  </td>
                  <td className="px-8 py-4.5">
                    <div className="flex items-center gap-2">
                      <button className="p-2 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm"><Eye size={16} /></button>
                      <button className="p-2 bg-green-50 text-green-600 rounded-xl hover:bg-green-600 hover:text-white transition-all shadow-sm"><Edit2 size={16} /></button>
                      <button className="p-2 bg-pink-50 text-pink-500 rounded-xl hover:bg-pink-500 hover:text-white transition-all shadow-sm"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-8 border-t border-slate-50 flex items-center justify-between text-xs font-bold text-slate-400">
          <p>Showing 1 to 10 of 55 entries</p>
          <div className="flex items-center gap-2">
            <button className="p-2 bg-slate-50 rounded-xl text-slate-300 hover:text-slate-600 transition-all"><ChevronLeft size={18} /></button>
            <button className="w-10 h-10 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-100 flex items-center justify-center">1</button>
            <button className="w-10 h-10 bg-white border border-slate-100 text-slate-600 rounded-xl hover:bg-slate-50 flex items-center justify-center">2</button>
            <span className="px-2 text-slate-200">...</span>
            <button className="w-10 h-10 bg-white border border-slate-100 text-slate-600 rounded-xl hover:bg-slate-50 flex items-center justify-center">6</button>
            <button className="p-2 bg-slate-50 rounded-xl text-slate-300 hover:text-slate-600 transition-all"><ChevronRight size={18} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Items;
