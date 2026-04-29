import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User, Task, Project, TaskStatus, AppNotification, Invoice, Activity } from '../types';
import { 
  onAuthStateChanged, 
  signInWithPopup, 
  signOut, 
  GoogleAuthProvider,
  deleteUser
} from 'firebase/auth';
import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  onSnapshot, 
  query, 
  where, 
  orderBy, 
  addDoc, 
  updateDoc, 
  deleteDoc,
  serverTimestamp,
  getDocFromServer,
  limit
} from 'firebase/firestore';
import { auth, db, googleProvider } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/firestore-utils';

interface StoreContextType {
  currentUser: User | null;
  tasks: Task[];
  projects: Project[];
  notifications: AppNotification[];
  invoices: Invoice[];
  activities: Activity[];
  team: User[];
  loading: boolean;
  login: () => Promise<void>;
  logout: () => void;
  updateCurrentUser: (userData: Partial<User>) => Promise<void>;
  updateTask: (taskId: string, updates: Partial<Task>) => Promise<void>;
  updateTaskStatus: (taskId: string, newStatus: TaskStatus) => Promise<void>;
  addTask: (task: Partial<Task>) => Promise<string>;
  deleteTask: (taskId: string) => Promise<void>;
  inviteMember: (member: Omit<User, 'id'>) => Promise<void>;
  removeMember: (memberId: string) => Promise<void>;
  deleteAccount: () => Promise<void>;
  markNotificationAsRead: (id: string) => Promise<void>;
  markAllNotificationsAsRead: () => Promise<void>;
  addNotification: (notification: Omit<AppNotification, 'id' | 'timestamp' | 'isRead'>) => Promise<void>;
  logActivity: (action: string, target: string) => Promise<void>;
  switchPlan: (planName: string) => Promise<void>;
  updatePaymentMethod: (card: { last4: string; brand: string; expiry: string }) => Promise<void>;
  downloadInvoice: (invoiceId: string) => void;
  exportUserData: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [team, setTeam] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // 1. Initial Connection Test & Auth Observer
  useEffect(() => {
    async function testConnection() {
      try {
        await getDocFromServer(doc(db, 'system', 'connection_test'));
      } catch (error) {
        if (error instanceof Error && error.message.includes('the client is offline')) {
          console.error("Please check your Firebase configuration.");
        }
      }
    }
    testConnection();

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        // Set up real-time listener for user profile
        const userRef = doc(db, 'users', firebaseUser.uid);
        const userUnsub = onSnapshot(userRef, (snapshot) => {
          if (snapshot.exists()) {
            setCurrentUser(snapshot.data() as User);
          } else {
            // Create user profile if it doesn't exist
            const newUser: User = {
              id: firebaseUser.uid,
              name: firebaseUser.displayName || 'Nordic Delegate',
              email: firebaseUser.email || '',
              avatar: firebaseUser.photoURL || '',
              role: 'Consultant',
              status: 'Active',
              access: 'Editor',
              category: 'Engineers',
              timezone: 'UTC+1 (Oslo)',
              preferences: {
                theme: 'system',
                emailNotifications: true,
                pushNotifications: true,
                dataCollection: false
              }
            };
            setDoc(userRef, newUser).catch(err => 
              handleFirestoreError(err, OperationType.WRITE, `users/${firebaseUser.uid}`)
            );
          }
          setLoading(false);
        }, (error) => {
          handleFirestoreError(error, OperationType.GET, `users/${firebaseUser.uid}`);
          setLoading(false);
        });

        return () => userUnsub();
      } else {
        setCurrentUser(null);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  // 2. Real-time Data Sync
  useEffect(() => {
    if (!currentUser) {
      setTasks([]);
      setTeam([]);
      setNotifications([]);
      return;
    }

    // Sync Team
    const teamUnsub = onSnapshot(collection(db, 'users'), 
      (snapshot) => {
        const members: User[] = [];
        snapshot.forEach((doc) => members.push({ ...doc.data(), id: doc.id } as User));
        setTeam(members);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'users')
    );

    // Sync Tasks
    const tasksUnsub = onSnapshot(collection(db, 'tasks'), 
      (snapshot) => {
        const items: any[] = [];
        snapshot.forEach((doc) => {
          const data = doc.data();
          items.push({ 
            ...data, 
            id: doc.id 
          });
        });
        
        // Map tasks with assignee info from team state (or resolve locally)
        // Since we have the team in state, we can resolve it easily
        // Note: For large datasets, we'd store the full name/avatar in the task or use a dedicated ref resolver
        setTasks(items);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'tasks')
    );

    // Sync Notifications
    const q = query(
      collection(db, 'notifications'), 
      where('userId', '==', currentUser.id),
      orderBy('timestamp', 'desc')
    );
    const notificationsUnsub = onSnapshot(q, 
      (snapshot) => {
        const items: AppNotification[] = [];
        snapshot.forEach((doc) => items.push({ ...doc.data(), id: doc.id } as AppNotification));
        setNotifications(items);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'notifications')
    );

    // Sync Invoices
    const invoicesQ = query(
      collection(db, 'invoices'),
      where('userId', '==', currentUser.id),
      orderBy('date', 'desc')
    );
    const invoicesUnsub = onSnapshot(invoicesQ,
      (snapshot) => {
        const items: Invoice[] = [];
        snapshot.forEach((doc) => items.push({ ...doc.data(), id: doc.id } as Invoice));
        setInvoices(items);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'invoices')
    );

    // Sync Activities
    const activitiesQ = query(
      collection(db, 'activities'),
      orderBy('timestamp', 'desc'),
      limit(20)
    );
    const activitiesUnsub = onSnapshot(activitiesQ,
      (snapshot) => {
        const items: Activity[] = [];
        snapshot.forEach((doc) => items.push({ ...doc.data(), id: doc.id } as Activity));
        setActivities(items);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'activities')
    );

    return () => {
      teamUnsub();
      tasksUnsub();
      notificationsUnsub();
      invoicesUnsub();
      activitiesUnsub();
    };
  }, [currentUser]);

  // Map tasks with assignee data
  const resolvedTasks = React.useMemo(() => {
    return tasks.map(t => {
      const assigneeMatch = team.find(m => m.id === (t as any).assigneeId);
      return {
        ...t,
        assignee: assigneeMatch || { name: 'Unknown', avatar: '?' } as User
      } as Task;
    });
  }, [tasks, team]);

  const login = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const updateCurrentUser = async (userData: Partial<User>) => {
    if (!currentUser) return;
    const path = `users/${currentUser.id}`;
    try {
      await updateDoc(doc(db, path), userData);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const updateTask = async (taskId: string, updates: Partial<Task>) => {
    const path = `tasks/${taskId}`;
    try {
      // Map assignee if it's an object (coming from UI) to assigneeId for Firestore
      const firestoreUpdates: any = { ...updates };
      if (updates.assignee) {
        firestoreUpdates.assigneeId = updates.assignee.id;
        delete firestoreUpdates.assignee;
      }
      firestoreUpdates.updatedAt = serverTimestamp();
      await updateDoc(doc(db, path), firestoreUpdates);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const updateTaskStatus = async (taskId: string, newStatus: TaskStatus) => {
    await updateTask(taskId, { status: newStatus });
  };

  const addTask = async (taskData: Partial<Task>) => {
    if (!currentUser) throw new Error("No user logged in");
    const collectionPath = 'tasks';
    try {
      const docRef = doc(collection(db, collectionPath));
      await setDoc(docRef, {
        ...taskData,
        id: docRef.id,
        title: taskData.title || 'Untitled Protocol',
        description: taskData.description || '',
        status: taskData.status || 'todo',
        priority: taskData.priority || 'medium',
        assigneeId: taskData.assignee?.id || currentUser.id,
        dueDate: taskData.dueDate || new Date().toISOString().split('T')[0],
        tags: taskData.tags || [],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      await logActivity('initialized new protocol', taskData.title || 'Untitled Protocol');
      return docRef.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, collectionPath);
      return '';
    }
  };

  const deleteTask = async (taskId: string) => {
    const path = `tasks/${taskId}`;
    try {
      await deleteDoc(doc(db, path));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const inviteMember = async (m: Omit<User, 'id'>) => {
    // In this app, "inviting" might just mean creating a placeholder user
    // or adding them to a list. Since we sync all users, we just add a document.
    const collectionPath = 'users';
    try {
      await addDoc(collection(db, collectionPath), m);
      await logActivity('authorized new delegate', m.name);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, collectionPath);
    }
  };

  const removeMember = async (id: string) => {
    const path = `users/${id}`;
    try {
      // Find name before delete for logging
      const member = team.find(m => m.id === id);
      await deleteDoc(doc(db, path));
      if (member) {
        await logActivity('revoked delegate protocol for', member.name);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const deleteAccount = async () => {
    if (!auth.currentUser || !currentUser) return;
    const userPath = `users/${currentUser.id}`;
    try {
      // 1. Delete Firestore data
      await deleteDoc(doc(db, userPath));
      
      // 2. Delete Auth user
      await deleteUser(auth.currentUser);
      
      // State will update via listener
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, userPath);
    }
  };

  const markNotificationAsRead = async (id: string) => {
    const path = `notifications/${id}`;
    try {
      await updateDoc(doc(db, path), { isRead: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const markAllNotificationsAsRead = async () => {
    // Firestore doesn't support batch update via query directly in client easily without a loop
    // But for a realistic demo, we loop or use a Cloud Function. We'll loop here.
    const unread = notifications.filter(n => !n.isRead);
    for (const n of unread) {
      await markNotificationAsRead(n.id);
    }
  };

  const addNotification = async (nData: Omit<AppNotification, 'id' | 'timestamp' | 'isRead'>) => {
    if (!currentUser) return;
    const collectionPath = 'notifications';
    try {
      await addDoc(collection(db, collectionPath), {
        ...nData,
        userId: currentUser.id,
        timestamp: new Date().toISOString(),
        isRead: false
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, collectionPath);
    }
  };

  const logActivity = async (action: string, target: string) => {
    if (!currentUser) return;
    const collectionPath = 'activities';
    try {
      await addDoc(collection(db, collectionPath), {
        userId: currentUser.id,
        userName: currentUser.name,
        action,
        target,
        timestamp: serverTimestamp()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, collectionPath);
    }
  };

  const switchPlan = async (planName: string) => {
    if (!currentUser) return;
    const path = `users/${currentUser.id}`;
    try {
      await updateDoc(doc(db, path), {
        subscription: {
          plan: planName,
          status: 'active',
          nextBillingDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString().split('T')[0]
        }
      });
      await logActivity('upgraded protocol to', planName);
      await addNotification({
        title: 'Protocol Upgrade',
        message: `Your account has been migrated to ${planName}.`,
        type: 'success'
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const updatePaymentMethod = async (card: { last4: string; brand: string; expiry: string }) => {
    if (!currentUser) return;
    const path = `users/${currentUser.id}`;
    try {
      await updateDoc(doc(db, path), {
        paymentMethod: card
      });
      await logActivity('verified new payment node', card.brand);
      await addNotification({
        title: 'Security Protocol Updated',
        message: `New payment node ${card.brand} ending in ${card.last4} verified.`,
        type: 'info'
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const downloadInvoice = (invoiceId: string) => {
    const invoice = invoices.find(i => i.id === invoiceId);
    const content = `
    NORDTASK PROTOCOL INVOICE
    =========================
    Invoice ID: ${invoiceId}
    Date: ${invoice?.date || new Date().toLocaleDateString()}
    Amount: ${invoice?.amount || '$0.00'}
    Status: ${invoice?.status || 'VERIFIED'}
    
    Architect: ${currentUser?.name}
    Node: ${currentUser?.email}
    
    -------------------------
    Thank you for maintaining the glacial workflow.
    `;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `invoice-${invoiceId}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const exportUserData = () => {
    if (!currentUser) return;
    const data = {
      profile: currentUser,
      tasks: tasks.filter(t => (t as any).assigneeId === currentUser.id),
      notifications,
      invoices,
      timestamp: new Date().toISOString(),
      exportProtocol: 'NORD_GDPR_V4'
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `nordtask-protocol-${currentUser.id}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <StoreContext.Provider value={{ 
      currentUser, 
      tasks: resolvedTasks, 
      projects, 
      notifications,
      invoices,
      activities,
      team,
      loading, 
      login, 
      logout, 
      updateCurrentUser,
      updateTask,
      updateTaskStatus,
      addTask,
      deleteTask,
      inviteMember,
      removeMember,
      deleteAccount,
      markNotificationAsRead,
      markAllNotificationsAsRead,
      addNotification,
      logActivity,
      switchPlan,
      updatePaymentMethod,
      downloadInvoice,
      exportUserData,
      searchQuery,
      setSearchQuery
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}

