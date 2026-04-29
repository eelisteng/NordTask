export type TaskStatus = 'todo' | 'in-progress' | 'review' | 'done';
export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  status?: string;
  access?: 'Admin' | 'Editor' | 'Viewer';
  category?: string;
  bio?: string;
  timezone?: string;
  preferences?: {
    theme: 'light' | 'dark' | 'system';
    emailNotifications: boolean;
    pushNotifications: boolean;
    dataCollection: boolean;
  };
  subscription?: {
    plan: string;
    status: string;
    nextBillingDate: string;
  };
  paymentMethod?: {
    last4: string;
    brand: string;
    expiry: string;
  };
}

export interface Invoice {
  id: string;
  date: string;
  amount: string;
  status: string;
  url?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  assignee: User;
  dueDate: string;
  tags: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'archived' | 'completed';
  members: User[];
  tasks: Task[];
  ownerId: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  isRead: boolean;
}

export interface Activity {
  id: string;
  userId: string;
  userName: string;
  action: string;
  target: string;
  timestamp: any; // Firestore Timestamp
}
