
import React, { useState } from 'react';
import { Search, Plus, ShoppingCart, Trash2, ChevronDown, QrCode } from 'lucide-react';
import { CATEGORIES } from '../constants';
import { User, MenuItem, CartItem, OrderType } from '../types';

const MOCK_ITEMS: MenuItem[] = [
  { id: '1', name: 'Chicken Dumplings', category: 'Appetizers', price: 2.50, status: 'Active', image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?q=80&w=400&auto=format&fit=crop' },
  { id: '2', name: 'Egg Roll', category: 'Appetizers', price: 1.50, status: 'Active', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=400&auto=format&fit=crop' },
  { id: '3', name: 'Fried Cheese Wonton', category: 'Appetizers', price: 2.00, status: 'Active', image: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=400&auto=format&fit=crop' },
  { id: '4', name: 'Vegetable Dumplings', category: 'Appetizers', price: 2.50, status: 'Active', image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?q=80&w=400&auto=format&fit=crop' },
  { id: '5', name: 'American BBQ Double', category: 'Burgers', price: 5.23, status: 'Active', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400&auto=format&fit=crop' },
];

const POS: React.FC<{ user: User }> = ({ user }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderType, setOrderType] = useState<OrderType>(OrderType.DINE_IN);
  const [showQR, setShowQR] = useState(false);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const subTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-140px)]">
      {/* Menu Area */}
      <div className="flex-1 flex flex-col gap-6 overflow-hidden">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by Menu Item" 
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm outline-none focus:ring-2 focus:ring-blue-500 font-medium transition-all"
            />
          </div>
          <button 
            onClick={() => setShowQR(true)}
            className="px-6 py-4 bg-blue-600 text-white rounded-2xl shadow-lg flex items-center gap-2 font-bold hover:bg-blue-700 transition-all"
          >
            <QrCode size={20} /> <span className="hidden sm:inline">Table QR</span>
          </button>
        </div>

        {/* Categories */}
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex flex-col items-center justify-center min-w-[110px] p-4 rounded-2xl border transition-all ${
                selectedCategory === cat.id 
                  ? 'bg-blue-50 border-blue-500 shadow-md scale-105' 
                  : 'bg-white border-slate-100 text-slate-500 hover:border-blue-200'
              }`}
            >
              <span className="text-2xl mb-2">{cat.icon}</span>
              <span className="text-[10px] font-black uppercase text-center leading-tight tracking-wider">{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto pr-2 pb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {MOCK_ITEMS.map(item => (
              <div key={item.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden group">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={item.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={item.name} />
                </div>
                <div className="p-6">
                  <p className="text-sm font-black text-slate-800 mb-4 h-5 overflow-hidden">{item.name}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-black text-blue-600">${item.price.toFixed(2)}</span>
                    <button 
                      onClick={() => addToCart(item)}
                      className="p-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-md shadow-blue-100"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cart Sidebar */}
      <div className="w-full lg:w-[400px] bg-white rounded-[2.5rem] border border-slate-200 shadow-2xl overflow-hidden flex flex-col">
        <div className="p-8 border-b border-slate-50 space-y-6 bg-slate-50/50">
          <div className="flex items-center justify-between">
            <h4 className="font-black text-slate-800">New Order</h4>
            <div className="flex gap-2">
              <button className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${orderType === OrderType.DINE_IN ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-500'}`} onClick={() => setOrderType(OrderType.DINE_IN)}>Dine-In</button>
              <button className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${orderType === OrderType.TAKEAWAY ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-500'}`} onClick={() => setOrderType(OrderType.TAKEAWAY)}>Takeaway</button>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="relative">
               <select className="w-full pl-4 pr-10 py-4 bg-white border border-slate-200 rounded-2xl text-sm font-bold appearance-none outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Walking Customer</option>
                  <option>Will Smith</option>
                  <option>Sarah Parker</option>
               </select>
               <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
            </div>
            {orderType === OrderType.DINE_IN && (
              <div className="relative">
                <select className="w-full pl-4 pr-10 py-4 bg-white border border-slate-200 rounded-2xl text-sm font-bold appearance-none outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Select Table</option>
                    <option>Table 1</option>
                    <option>Table 2</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-300 opacity-60">
              <ShoppingCart size={48} className="mb-4" />
              <p className="font-bold text-sm uppercase tracking-widest">Cart is empty</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex items-center gap-4 bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-white">
                  <img src={item.image} className="w-full h-full object-cover" alt="" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-black text-slate-800 leading-none mb-1">{item.name}</p>
                  <p className="text-xs font-bold text-blue-600">${item.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-black w-6 text-center">x{item.quantity}</span>
                  <button className="text-pink-400 hover:text-pink-600 p-1 transition-all"><Trash2 size={16} /></button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-8 bg-white border-t border-slate-100 shadow-2xl">
          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-sm font-bold text-slate-500"><span>Sub Total</span><span className="text-slate-800">${subTotal.toFixed(2)}</span></div>
            <div className="flex justify-between text-sm font-bold text-slate-500"><span>Tax (5%)</span><span className="text-slate-800">${(subTotal * 0.05).toFixed(2)}</span></div>
            <div className="h-px bg-slate-100 my-2"></div>
            <div className="flex justify-between items-end">
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Payable Total</span>
              <span className="text-3xl font-black text-blue-600">${(subTotal * 1.05).toFixed(2)}</span>
            </div>
          </div>
          <button className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl shadow-xl shadow-blue-100 transition-all flex items-center justify-center gap-3">
             Complete Order
          </button>
        </div>
      </div>

      {/* QR Modal Simulation */}
      {showQR && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6" onClick={() => setShowQR(false)}>
           <div className="bg-white rounded-[3rem] p-12 max-w-sm w-full text-center space-y-6 shadow-2xl" onClick={e => e.stopPropagation()}>
              <div className="p-8 bg-slate-50 rounded-[2.5rem] inline-block border-8 border-white shadow-inner">
                 <QrCode size={180} className="text-slate-800" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-800 mb-2">Table 01 QR</h3>
                <p className="text-sm text-slate-500 font-medium">Scan to start customer self-ordering session.</p>
              </div>
              <button className="w-full py-4 bg-slate-100 text-slate-800 font-bold rounded-2xl hover:bg-slate-200 transition-all" onClick={() => setShowQR(false)}>Close</button>
           </div>
        </div>
      )}
    </div>
  );
};

export default POS;
