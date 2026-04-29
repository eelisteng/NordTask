import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { useStore } from './context/StoreContext';

// Real Screen Implementations
import { Dashboard } from './pages/dashboard/Dashboard';
import { Board } from './pages/boards/Board';
import { Team } from './pages/team/Team';
import { Billing } from './pages/billing/Billing';
import { Settings } from './pages/settings/Settings';
import { LoginPage } from './pages/auth/Login';
import { RegisterPage } from './pages/auth/Register';
import { Onboarding } from './pages/onboarding/Onboarding';

export default function App() {
  const { currentUser } = useStore();

  useEffect(() => {
    if (currentUser?.preferences?.theme) {
      const theme = currentUser.preferences.theme;
      const root = window.document.documentElement;
      
      if (theme === 'dark') {
        root.classList.add('dark');
      } else if (theme === 'light') {
        root.classList.remove('dark');
      } else {
        const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (systemTheme) root.classList.add('dark');
        else root.classList.remove('dark');
      }
    }
  }, [currentUser?.preferences?.theme]);

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/onboarding" element={<Onboarding />} />
      
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/boards" element={<Board />} />
          <Route path="/team" element={<Team />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>
      
      {/* Catch-all to root */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
