
import React from 'react';
import { Filter, FileUp, Eye, Trash2 } from 'lucide-react';

const POSOrders: React.FC = () => {
  const orders = [
    { id: '0501265', type: 'Dining Table', customer: 'Will Smith', amount: 8.50, date: '09:00 PM, 05-01-2026', status: 'Prepared' },
    { id: '0501264', type: 'Takeaway', customer: 'Walking Customer', amount: 18.73, date: '09:00 PM, 05-01-2026', status: 'Prepared' },
    { id: '0501263', type: 'Takeaway', customer: 'Will Smith', amount: 8.50, date: '09:00 PM, 05-01-2026', status: 'Preparing' },
    { id: '0501262', type: 'Dining Table', customer: 'Will Smith', amount: 8.50, date: '09:00 PM, 05-01-2026', status: 'Accept' },
    { id: '0501261', type: 'Takeaway', customer: 'Walking Customer', amount: 18.73, date: '09:00 PM, 05-01-2026', status: 'Delivered' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <span className="font-medium text-slate-400">Dashboard</span>
        <span className="text-slate-300">/</span>
        <span className="font-bold text-slate-800">POS Orders</span>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h3 className="text-xl font-bold text-slate-800">POS Orders</h3>
          <div className="flex flex-wrap items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-slate-50">
              <Filter size={16} /> Filter
            </button>
            <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-slate-50">
              <FileUp size={16} /> Export
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Order Type</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {orders.map((order, i) => (
                <tr key={i} className="hover:bg-slate-50/50">
                  <td className="px-6 py-4 text-sm font-medium text-slate-800">{order.id}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 text-[10px] font-bold rounded-md ${
                      order.type === 'Dining Table' ? 'bg-pink-50 text-pink-500' : 'bg-orange-50 text-orange-500'
                    }`}>
                      {order.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{order.customer}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-800">{order.amount.toFixed(2)}</td>
                  <td className="px-6 py-4 text-[10px] text-slate-500">{order.date}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 text-[10px] font-bold rounded-md ${
                      order.status === 'Prepared' ? 'bg-blue-50 text-blue-500' : 
                      order.status === 'Preparing' ? 'bg-orange-50 text-orange-500' :
                      order.status === 'Accept' ? 'bg-green-50 text-green-500' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100"><Eye size={14} /></button>
                      <button className="p-1.5 bg-pink-50 text-pink-600 rounded-lg hover:bg-pink-100"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 text-xs font-medium text-slate-500">
          Showing 1 to 5 of 5 entries
        </div>
      </div>
    </div>
  );
};

export default POSOrders;
