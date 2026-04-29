import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, Check, Info, AlertTriangle, CheckCircle2, Clock, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { AppNotification } from '../../types';
import { cn } from '../../lib/utils';

interface NotificationDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationDropdown({ isOpen, onClose }: NotificationDropdownProps) {
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead } = useStore();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const getIcon = (type: AppNotification['type']) => {
    switch (type) {
      case 'success': return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-orange-500" />;
      case 'error': return <AlertCircle className="w-5 h-5 text-red-500" />;
      default: return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          ref={dropdownRef}
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="absolute right-0 top-12 w-96 bg-white rounded-2xl shadow-2xl border border-glacial-200 z-50 overflow-hidden"
        >
          <div className="p-4 border-b border-glacial-100 flex items-center justify-between bg-glacial-50/50">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold italic tracking-tight text-glacial-900">Notifications</span>
              {unreadCount > 0 && (
                <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {unreadCount}
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button 
                onClick={() => markAllNotificationsAsRead()}
                className="text-[10px] font-bold font-mono text-glacial-400 hover:text-glacial-900 uppercase tracking-widest transition-colors flex items-center gap-1"
              >
                <Check className="w-3 h-3" /> Mark all read
              </button>
            )}
          </div>

          <div className="max-h-[400px] overflow-y-auto">
            {notifications.length > 0 ? (
              <div className="divide-y divide-glacial-50">
                {notifications.map((n) => (
                  <div 
                    key={n.id}
                    onClick={() => markNotificationAsRead(n.id)}
                    className={cn(
                      "p-4 flex gap-4 hover:bg-glacial-50 transition-colors cursor-pointer group",
                      !n.isRead && "bg-blue-50/30"
                    )}
                  >
                    <div className="shrink-0 pt-1">
                      {getIcon(n.type)}
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between items-start">
                        <h4 className="text-sm font-bold text-glacial-900 leading-tight italic">{n.title}</h4>
                        {!n.isRead && <div className="w-2 h-2 bg-blue-500 rounded-full shrink-0 mt-1.5"></div>}
                      </div>
                      <p className="text-xs text-glacial-500 font-medium italic leading-relaxed">{n.message}</p>
                      <div className="flex items-center gap-1.5 pt-1">
                        <Clock className="w-3 h-3 text-glacial-300" />
                        <span className="text-[10px] font-mono font-bold text-glacial-300 uppercase italic">
                          {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center space-y-3">
                <div className="w-12 h-12 bg-glacial-50 rounded-full flex items-center justify-center mx-auto">
                   <Bell className="w-6 h-6 text-glacial-200" />
                </div>
                <p className="text-xs font-bold font-mono text-glacial-300 uppercase tracking-widest italic">All systems clear</p>
              </div>
            )}
          </div>

          <div className="p-3 bg-glacial-50 border-t border-glacial-100 text-center">
            <button className="text-[10px] font-bold font-mono text-glacial-400 hover:text-glacial-900 uppercase tracking-widest transition-colors">
              Oversight History
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function AlertCircle(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}
