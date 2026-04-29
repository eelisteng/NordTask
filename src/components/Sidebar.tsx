import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { NAV_ITEMS, BOTTOM_NAV_ITEMS } from '../constants';
import { Snowflake, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Sidebar() {
  const { logout } = useStore();
  const navigate = useNavigate();

  const handleLogout = (e: React.MouseEvent, path: string, label: string) => {
    if (label === 'Logout') {
      e.preventDefault();
      logout();
      navigate('/login');
    }
  };

  return (
    <aside className="w-64 border-r border-glacial-200 h-screen sticky top-0 flex flex-col bg-white/50 backdrop-blur-xl">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-glacial-900 rounded-lg flex items-center justify-center">
          <Snowflake className="text-white w-5 h-5" />
        </div>
        <span className="font-bold text-xl tracking-tight text-glacial-900">NordTask</span>
      </div>

      <div className="px-4 mb-6">
        <button 
          onClick={() => navigate('/boards')}
          className="w-full bg-glacial-900 text-white rounded-xl py-3 font-bold text-sm flex items-center justify-center gap-2 hover:bg-glacial-800 transition-all shadow-lg shadow-glacial-900/10 active:scale-[0.98]"
        >
          <Plus className="w-4 h-4" /> New Task
        </button>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200 group text-sm font-medium",
                isActive 
                  ? "bg-glacial-900 text-white shadow-lg shadow-glacial-900/10" 
                  : "text-glacial-500 hover:bg-glacial-100 hover:text-glacial-900"
              )
            }
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="px-4 mb-4">
        <div className="bg-glacial-100 rounded-2xl p-4 border border-glacial-200">
          <p className="text-[10px] font-mono font-bold text-glacial-400 uppercase tracking-widest mb-1 italic">Protocol Upgrade</p>
          <p className="text-sm font-bold text-glacial-900 mb-3 italic">Unlock Monolithic Core</p>
          <button 
            onClick={() => navigate('/billing')}
            className="w-full bg-white border border-glacial-200 text-glacial-900 rounded-xl py-2 text-xs font-bold hover:bg-glacial-50 transition-all flex items-center justify-center gap-2"
          >
            Go Pro <Snowflake className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="p-4 border-t border-glacial-100">
        {BOTTOM_NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={(e) => handleLogout(e, item.path, item.label)}
            className="flex items-center gap-3 px-3 py-2 rounded-xl text-glacial-500 hover:bg-red-50 hover:text-red-600 transition-colors text-sm font-medium group"
          >
            <item.icon className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            {item.label}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}
