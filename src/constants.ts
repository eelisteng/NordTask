import { 
  LayoutDashboard, 
  Trello, 
  Users, 
  Settings, 
  CreditCard, 
  LogOut,
  Bell,
  Search,
  Plus
} from 'lucide-react';

export const NAV_ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { label: 'Boards', icon: Trello, path: '/boards' },
  { label: 'Team', icon: Users, path: '/team' },
  { label: 'Billing', icon: CreditCard, path: '/billing' },
  { label: 'Settings', icon: Settings, path: '/settings' },
];

export const BOTTOM_NAV_ITEMS = [
  { label: 'Logout', icon: LogOut, path: '/login' },
];
