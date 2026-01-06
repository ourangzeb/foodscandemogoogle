
import React from 'react';
import { Plus, Filter, FileUp, Edit2, Eye, Grid } from 'lucide-react';

const DiningTables: React.FC = () => {
  const tables = [
    { name: 'Table 2', size: 8, status: 'Active' },
    { name: 'Table 1', size: 6, status: 'Active' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <span className="font-medium text-slate-400">Dashboard</span>
        <span className="text-slate-300">/</span>
        <span className="font-bold text-slate-800">Dining Tables</span>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h3 className="text-xl font-bold text-slate-800">Dining Tables</h3>
          <div className="flex flex-wrap items-center gap-2">
            <select className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm">
              <option>10</option>
            </select>
            <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-slate-50">
              <Filter size={16} /> Filter
            </button>
            <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-slate-50">
              <FileUp size={16} /> Export
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700">
              <Plus size={16} /> Add Tables
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Name</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Size</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {tables.map((table, i) => (
                <tr key={i} className="hover:bg-slate-50/50">
                  <td className="px-6 py-4 text-sm font-medium text-slate-800">{table.name}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{table.size}</td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-green-100 text-green-600 text-[10px] font-bold rounded-md">
                      {table.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-100"><Grid size={14} /></button>
                      <button className="p-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100"><Eye size={14} /></button>
                      <button className="p-1.5 bg-green-50 text-green-600 rounded-lg hover:bg-green-100"><Edit2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 text-xs font-medium text-slate-500">
          Showing 1 to 2 of 2 entries
        </div>
      </div>
    </div>
  );
};

export default DiningTables;
