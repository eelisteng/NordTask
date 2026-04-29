import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Loader2 } from 'lucide-react';

export function ProtectedRoute() {
  const { currentUser, loading } = useStore();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-glacial-50 font-mono text-glacial-400 animate-pulse">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-glacial-900" />
          <p className="text-xs uppercase tracking-widest italic font-bold">handshaking_with_nord_os</p>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
