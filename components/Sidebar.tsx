
import React from 'react';
import { LayoutDashboard, ShoppingBag, Package, Sparkles, LogOut, Store } from 'lucide-react';
import { SidebarItem } from '../types';

interface SidebarProps {
  activeItem: SidebarItem;
  onNavigate: (item: SidebarItem) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeItem, onNavigate, onLogout }) => {
  const menuItems = [
    { id: SidebarItem.Dashboard, icon: LayoutDashboard, label: 'Dashboard' },
    { id: SidebarItem.Orders, icon: ShoppingBag, label: 'Orders' },
    { id: SidebarItem.Inventory, icon: Package, label: 'Inventory' },
    { id: SidebarItem.AITools, icon: Sparkles, label: 'AI Tools' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-slate-200 flex flex-col z-50">
      <div className="p-6 flex items-center gap-3 border-b border-slate-50">
        <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
          <Store className="text-white" size={24} />
        </div>
        <div>
          <h1 className="font-bold text-slate-800 leading-tight">All My Stores</h1>
          <p className="text-xs text-slate-400 font-medium tracking-wide">SELLER HUB</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
        >
          <LogOut size={20} />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
