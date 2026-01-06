
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../../constants';
import { UserRole } from '../../types';
import { ChevronRight, Menu } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  userRole: UserRole;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, userRole, onToggle }) => {
  const location = useLocation();

  const filteredNavItems = NAV_ITEMS.filter(item => 
    item.roles.includes(userRole)
  );

  return (
    <aside className={`fixed inset-y-0 left-0 bg-white border-r border-slate-200 z-50 transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'}`}>
      {/* Brand */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-slate-100">
        <div className={`flex items-center gap-2 overflow-hidden transition-all duration-300 ${isOpen ? 'opacity-100 w-auto' : 'opacity-0 w-0'}`}>
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">FS</div>
          <span className="text-xl font-black text-slate-800 tracking-tighter italic">FoodScan</span>
        </div>
        <button 
          onClick={onToggle}
          className="p-2 rounded-lg hover:bg-slate-50 text-slate-400"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Nav Items */}
      <nav className="p-4 space-y-1 overflow-y-auto max-h-[calc(100vh-64px)] scrollbar-hide">
        {filteredNavItems.map((item, index) => {
          const isActive = location.pathname === `/${item.id}`;
          const isSectionHeader = item.section && (index === 0 || filteredNavItems[index - 1].section !== item.section);

          return (
            <React.Fragment key={item.id}>
              {isSectionHeader && isOpen && (
                <div className="mt-6 mb-2 px-3 text-[10px] font-bold text-slate-400 uppercase tracking-[0.15em]">
                  {item.section}
                </div>
              )}
              <Link
                to={`/${item.id}`}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group ${
                  isActive 
                    ? 'bg-blue-50 text-blue-600 shadow-sm' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`}
              >
                <span className={`${isActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`}>
                  {item.icon}
                </span>
                <span className={`text-sm font-semibold transition-opacity duration-300 whitespace-nowrap ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                  {item.label}
                </span>
              </Link>
            </React.Fragment>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
