
import React from 'react';
import { Maximize2, Monitor, LayoutGrid, Info } from 'lucide-react';

const OSS: React.FC = () => {
  const preparing = ['0103', '0107', '0108'];
  const ready = ['0104', '0105', '0106'];

  return (
    <div className="space-y-8 h-full flex flex-col animate-in fade-in duration-700">
      <div className="flex items-center justify-between">
         <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-100">
              <Monitor size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-800 tracking-tight leading-none">Order Status Screen</h2>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-[0.2em] mt-2">Public Announcement Board</p>
            </div>
         </div>
         <div className="flex gap-2">
           <button className="p-3 bg-white text-slate-400 border border-slate-100 rounded-xl hover:text-blue-600 transition-all shadow-sm"><Maximize2 size={20} /></button>
           <button className="p-3 bg-white text-slate-400 border border-slate-100 rounded-xl hover:text-blue-600 transition-all shadow-sm"><LayoutGrid size={20} /></button>
         </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 flex-1 min-h-[600px]">
        {/* Popular Items (Visual Board) */}
        <div className="xl:col-span-1 bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl overflow-y-auto max-h-[80vh] scrollbar-hide">
          <div className="flex items-center justify-between mb-8 border-b border-slate-50 pb-6">
            <h3 className="text-xl font-black text-slate-800">Popular Menu Items</h3>
            <span className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Info size={16} /></span>
          </div>
          <div className="grid grid-cols-2 gap-8">
            {[
              { name: 'Mojito', price: 2.00, img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400' },
              { name: 'Mashed Potato', price: 1.50, img: 'https://images.unsplash.com/photo-1621510456681-23a228f74197?w=400' },
              { name: 'French Fries', price: 1.00, img: 'https://images.unsplash.com/photo-1630384066251-4034b9f57d34?w=400' },
              { name: 'Baked Potato', price: 1.50, img: 'https://images.unsplash.com/photo-1518977676601-b53f02ac6d31?w=400' },
              { name: 'Vegan Burger', price: 2.50, img: 'https://images.unsplash.com/photo-1525059696034-4767759ad7ba?w=400' },
              { name: 'Cappuccino', price: 1.50, img: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400' },
            ].map((item, i) => (
              <div key={i} className="text-center group cursor-pointer">
                <div className="aspect-square rounded-full overflow-hidden border-4 border-white shadow-xl group-hover:scale-105 transition-all mb-4">
                  <img src={item.img} className="w-full h-full object-cover" alt="" />
                </div>
                <p className="text-sm font-black text-slate-800 leading-tight mb-1">{item.name}</p>
                <p className="text-blue-600 font-black text-xs">${item.price.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Status Columns */}
        <div className="xl:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
          {/* Preparing */}
          <div className="flex flex-col bg-white rounded-[3rem] border border-slate-100 shadow-2xl overflow-hidden group">
            <div className="bg-blue-600 py-6 text-center shadow-lg">
              <h4 className="text-xl font-black text-white uppercase tracking-[0.3em]">Preparing</h4>
            </div>
            <div className="flex-1 p-12 flex flex-col items-center gap-12 overflow-y-auto scrollbar-hide">
              {preparing.map(token => (
                <div key={token} className="relative group/token">
                   <span className="text-8xl font-black text-slate-200 absolute -inset-2 scale-110 opacity-0 group-hover/token:opacity-20 transition-opacity blur-xl">{token}</span>
                   <span className="text-8xl font-black text-slate-800 relative z-10 animate-pulse">{token}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Ready */}
          <div className="flex flex-col bg-white rounded-[3rem] border border-slate-100 shadow-2xl overflow-hidden">
            <div className="bg-green-500 py-6 text-center shadow-lg">
              <h4 className="text-xl font-black text-white uppercase tracking-[0.3em]">Ready</h4>
            </div>
            <div className="flex-1 p-12 flex flex-col items-center gap-12 overflow-y-auto scrollbar-hide">
              {ready.map(token => (
                <div key={token} className="relative">
                   <div className="absolute -inset-8 bg-green-50 rounded-full scale-0 opacity-0 animate-ping duration-[3000ms]"></div>
                   <span className="text-8xl font-black text-green-500 relative z-10">{token}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer Branding */}
      <div className="flex items-center justify-center gap-4 py-6 text-slate-300 font-black uppercase tracking-widest text-[10px]">
         <div className="h-px w-20 bg-slate-100"></div>
         <span>Powered by FoodScan Pro Intelligence</span>
         <div className="h-px w-20 bg-slate-100"></div>
      </div>
    </div>
  );
};

export default OSS;
