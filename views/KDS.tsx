
import React, { useState } from 'react';
import { Search, Clock, CheckCircle2, ChevronRight, RotateCcw } from 'lucide-react';
import { OrderStatus, OrderType, Order } from '../types';

const KDS: React.FC = () => {
  const [filter, setFilter] = useState<string>('All Orders');
  
  // Initialize state with some mock data matching the screenshot/previous context
  const [orders, setOrders] = useState<any[]>([
    { id: '#1001', type: OrderType.DINE_IN, table: 'T-04', token: 'A12', time: '5m ago', status: OrderStatus.PREPARING, items: [{name: 'Signature Burger', qty: 2}, {name: 'Large Fries', qty: 1}] },
    { id: '#1002', type: OrderType.TAKEAWAY, table: null, token: 'B05', time: '2m ago', status: OrderStatus.CONFIRMED, items: [{name: 'Chicken Dumplings', qty: 1}] },
    { id: '#0998', type: OrderType.DINE_IN, table: 'T-01', token: 'A09', time: '15m ago', status: OrderStatus.READY, items: [{name: 'Iced Coffee', qty: 1}] },
    { id: '#0501262', type: OrderType.DINE_IN, table: 'Table 1', token: '0102', time: '12:00 PM', status: OrderStatus.CONFIRMED, items: [{name: 'Vegan Hum-burger', qty: 1}] },
    { id: '#0501263', type: OrderType.TAKEAWAY, table: null, token: '0103', time: '12:05 PM', status: OrderStatus.PREPARING, items: [{name: 'French Fries', qty: 2}] },
  ]);

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const filteredOrders = orders.filter(order => {
    if (filter === 'All Orders') return true;
    return order.status.toLowerCase() === filter.toLowerCase();
  });

  return (
    <div className="flex flex-col gap-6 h-[calc(100vh-140px)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
           <h2 className="text-2xl font-black text-slate-800 tracking-tight">Kitchen Dashboard</h2>
           <span className="px-3 py-1 bg-green-100 text-green-600 text-[10px] font-black uppercase rounded-full animate-pulse">Live Connection</span>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
          {['All Orders', 'Confirmed', 'Preparing', 'Ready'].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`whitespace-nowrap px-6 py-2.5 rounded-xl text-xs font-black transition-all duration-300 ${
                filter === f 
                ? 'bg-blue-600 text-white shadow-xl shadow-blue-100 translate-y-[-2px]' 
                : 'bg-white text-slate-500 border border-slate-100 hover:bg-slate-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-slate-300 bg-white rounded-[2rem] border border-slate-100 border-dashed">
          <RotateCcw size={48} className="mb-4 opacity-20" />
          <p className="font-bold uppercase tracking-widest text-sm">No orders found in "{filter}"</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 overflow-y-auto pr-2 pb-6 scrollbar-hide">
          {filteredOrders.map((order) => (
            <div key={order.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] animate-in fade-in zoom-in-95">
              <div className={`p-4 flex items-center justify-between ${
                order.status === OrderStatus.READY ? 'bg-green-500' : 
                order.status === OrderStatus.PREPARING ? 'bg-amber-500' : 'bg-blue-600'
              }`}>
                <div className="flex flex-col">
                  <span className="text-[10px] text-white/70 font-bold uppercase tracking-widest leading-none mb-1">{order.type}</span>
                  <span className="text-xl font-black text-white leading-none">{order.token}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-white/90">#{order.id}</span>
                  <div className="flex items-center justify-end gap-1 text-[10px] text-white font-medium mt-0.5">
                    <Clock size={10} /> {order.time}
                  </div>
                </div>
              </div>

              <div className="p-6 flex-1 space-y-4">
                 {order.table && (
                   <div className="flex items-center justify-between py-2 border-b border-dashed border-slate-100">
                      <span className="text-xs font-bold text-slate-400">Location</span>
                      <span className="text-sm font-black text-slate-800">{order.table}</span>
                   </div>
                 )}
                 
                 <div className="space-y-4">
                   <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Order Items</p>
                   {order.items.map((item, idx) => (
                     <div key={idx} className="flex items-start justify-between group">
                       <div className="flex items-center gap-3">
                         <span className="w-6 h-6 flex items-center justify-center bg-slate-50 text-slate-600 rounded-lg text-[11px] font-black border border-slate-100 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                           {item.qty}
                         </span>
                         <span className="text-sm font-bold text-slate-700">{item.name}</span>
                       </div>
                     </div>
                   ))}
                 </div>
              </div>

              <div className="p-4 bg-slate-50/50 flex gap-2">
                {order.status === OrderStatus.CONFIRMED && (
                  <button 
                    onClick={() => updateOrderStatus(order.id, OrderStatus.PREPARING)}
                    className="flex-1 py-4 bg-amber-500 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-amber-600 transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-100"
                  >
                    Start Preparing <ChevronRight size={14} />
                  </button>
                )}
                {order.status === OrderStatus.PREPARING && (
                  <button 
                    onClick={() => updateOrderStatus(order.id, OrderStatus.READY)}
                    className="flex-1 py-4 bg-green-500 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-green-600 transition-all flex items-center justify-center gap-2 shadow-lg shadow-green-100"
                  >
                    Mark Ready <CheckCircle2 size={14} />
                  </button>
                )}
                {order.status === OrderStatus.READY && (
                  <button 
                    disabled
                    className="flex-1 py-4 bg-slate-200 text-slate-500 text-[10px] font-black uppercase tracking-widest rounded-2xl cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    Ready to Serve
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default KDS;
