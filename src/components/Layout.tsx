import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Bell, Search, User as UserIcon } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { NotificationDropdown } from './layout/NotificationDropdown';

export function AppLayout() {
  const { searchQuery, setSearchQuery, currentUser, notifications } = useStore();
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="flex min-h-screen bg-glacial-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <header className="h-16 border-b border-glacial-200 px-8 flex items-center justify-between bg-white/30 backdrop-blur-md sticky top-0 z-10">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-glacial-400" />
            <input 
              type="text" 
              placeholder="Search projects, tasks..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-glacial-100/50 border border-glacial-200 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-glacial-900/10 transition-all"
            />
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <button 
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="p-2 text-glacial-500 hover:bg-glacial-100 rounded-full transition-colors relative"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                )}
              </button>
              <NotificationDropdown 
                isOpen={isNotificationsOpen} 
                onClose={() => setIsNotificationsOpen(false)} 
              />
            </div>
            <div className="h-8 w-[1px] bg-glacial-200 mx-2"></div>
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right">
                <p className="text-sm font-semibold text-glacial-900">{currentUser?.name || 'Erik Jørgensen'}</p>
                <p className="text-xs text-glacial-500 font-mono">{currentUser?.role || 'Lead Architect'}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-glacial-900 border-2 border-white shadow-lg flex items-center justify-center overflow-hidden text-white font-bold text-xs">
                {currentUser?.avatar || <UserIcon className="text-white w-6 h-6" />}
              </div>
            </div>
          </div>
        </header>
        
        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
