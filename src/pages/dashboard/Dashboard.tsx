import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Users, 
  Clock, 
  CheckCircle2,
  MoreHorizontal,
  ChevronRight,
  ArrowUpRight,
  Snowflake,
  Plus
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useStore } from '../../context/StoreContext';

export function Dashboard() {
  const { tasks, searchQuery, currentUser, addTask, activities } = useStore();
  const navigate = useNavigate();

  const filteredTasks = useMemo(() => {
    return tasks
      .filter(t => t.status !== 'done')
      .filter(task => 
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.id.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5);
  }, [tasks, searchQuery]);

  const stats = useMemo(() => {
    const activeTasks = tasks.filter(t => t.status !== 'done').length;
    const completedTasks = tasks.filter(t => t.status === 'done').length;
    const completionRate = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;
    
    return [
      { label: 'Active Tasks', value: activeTasks.toString(), trend: `+${tasks.filter(t => t.priority === 'urgent').length} urgent`, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
      { label: 'Team Members', value: '12', trend: 'Active', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
      { label: 'Avg Length', value: '3.8d', trend: '-12%', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
      { label: 'Completion', value: `${completionRate}%`, trend: '+2%', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
    ];
  }, [tasks]);

  const handleQuickAdd = () => {
    const newId = addTask({ 
      title: 'New Emergency Protocol', 
      priority: 'high', 
      status: 'todo',
      description: 'System generated emergency protocol. Needs verification.'
    });
    // Optional: navigate to boards or show a toast
    navigate('/boards');
  };

  return (
    <div className="space-y-10 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div className="space-y-1">
          <p className="text-xs font-mono font-bold text-glacial-400 uppercase tracking-widest italic">nord_system_os // dashboard</p>
          <h1 className="text-4xl font-bold tracking-tight text-glacial-900 italic">Velkommen, {currentUser?.name?.split(' ')[0] || 'Erik'}</h1>
          <p className="text-glacial-500 font-medium">Your glacial workspace is active and stable.</p>
        </div>
        <div className="flex gap-3">
           <button 
             onClick={handleQuickAdd}
             className="px-6 py-2.5 bg-glacial-100 text-glacial-900 border border-glacial-200 rounded-xl font-bold text-sm hover:bg-glacial-200 transition-all flex items-center gap-2"
           >
             Quick Add <Plus className="w-4 h-4" />
           </button>
           <button 
             onClick={() => navigate('/boards')}
             className="px-6 py-2.5 bg-glacial-900 text-white rounded-xl font-bold text-sm hover:bg-glacial-800 transition-all flex items-center gap-2"
           >
             New Task <ArrowUpRight className="w-4 h-4" />
           </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 group hover:border-glacial-400 transition-colors cursor-default"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={cn("p-2.5 rounded-lg", stat.bg)}>
                <stat.icon className={cn("w-5 h-5", stat.color)} />
              </div>
              <span className="text-[10px] font-mono font-bold text-glacial-400 uppercase italic whitespace-nowrap">{stat.trend}</span>
            </div>
            <div className="space-y-1">
              <h3 className="text-3xl font-bold italic tracking-tight">{stat.value}</h3>
              <p className="text-sm font-medium text-glacial-500">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content Sections */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Task Grid - Takes 2 cols */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold italic tracking-tight">Active Protocols</h2>
            <button 
              onClick={() => navigate('/boards')}
              className="text-sm font-bold text-glacial-400 hover:text-glacial-900 flex items-center gap-1 transition-colors"
            >
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="glass-card overflow-hidden border-glacial-100">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-glacial-100 bg-glacial-50/50">
                    <th className="px-6 py-4 text-[10px] font-mono font-bold text-glacial-400 uppercase tracking-widest">ID</th>
                    <th className="px-6 py-4 text-[10px] font-mono font-bold text-glacial-400 uppercase tracking-widest">Description</th>
                    <th className="px-6 py-4 text-[10px] font-mono font-bold text-glacial-400 uppercase tracking-widest">Status</th>
                    <th className="px-6 py-4 text-[10px] font-mono font-bold text-glacial-400 uppercase tracking-widest">Priority</th>
                    <th className="px-6 py-4 text-right"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-glacial-50 font-medium">
                  {filteredTasks.length > 0 ? filteredTasks.map((task) => (
                    <tr 
                      key={task.id} 
                      onClick={() => navigate('/boards')}
                      className="hover:bg-glacial-50/80 transition-colors group cursor-pointer"
                    >
                      <td className="px-6 py-5 text-sm font-mono text-glacial-900 italic font-bold">{task.id.slice(0, 6).toUpperCase()}</td>
                      <td className="px-6 py-5">
                        <div className="space-y-1">
                          <p className="text-sm text-glacial-900 font-bold">{task.title}</p>
                          <p className="text-xs text-glacial-400 italic">Assignee: {task.assignee.name}</p>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <span className={cn(
                          "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase",
                          task.status === 'done' ? "bg-emerald-100 text-emerald-700" :
                          task.status === 'review' ? "bg-purple-100 text-purple-700" :
                          task.status === 'in-progress' ? "bg-blue-100 text-blue-700" : "bg-glacial-100 text-glacial-600"
                        )}>
                          {task.status.replace('-', ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-5">
                         <div className="flex items-center gap-2">
                           <div className={cn(
                             "w-1.5 h-1.5 rounded-full",
                             task.priority === 'urgent' ? "bg-red-500 animate-pulse" :
                             task.priority === 'high' ? "bg-orange-500" : "bg-glacial-300"
                           )}></div>
                           <span className="text-xs text-glacial-600 capitalize">{task.priority}</span>
                         </div>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <ChevronRight className="w-4 h-4 text-glacial-200 group-hover:text-glacial-900 transition-colors inline-block" />
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={5} className="px-6 py-10 text-center text-glacial-400 italic font-mono uppercase tracking-widest text-[10px]">
                        no_active_protocols_found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Timeline - Integrated with Global Activity Ledger */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold italic tracking-tight">Activity Ledger</h2>
            <div className="w-2 h-2 bg-glacial-900 rounded-full animate-pulse"></div>
          </div>
          
          <div className="glass-card p-6 space-y-8 min-h-[300px]">
            {activities.length > 0 ? activities.slice(0, 8).map((a, i) => (
              <motion.div 
                key={a.id} 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 relative"
              >
                {i !== Math.min(activities.length, 8) - 1 && <div className="absolute left-[11px] top-6 bottom-[-20px] w-[2px] bg-glacial-100"></div>}
                <div className="w-6 h-6 rounded-full border-4 border-white shadow-sm flex-shrink-0 z-10 bg-glacial-900"></div>
                <div className="space-y-1">
                  <p className="text-[10px] font-mono font-bold text-glacial-400 uppercase tracking-tight">
                    {a.timestamp?.toDate ? a.timestamp.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'JUST NOW'}
                  </p>
                  <p className="text-sm text-glacial-900 font-bold leading-tight italic">
                    <span className="text-glacial-400">{a.userName}</span> {a.action}
                  </p>
                  <p className="text-xs text-glacial-900 font-bold italic line-clamp-1">{a.target}</p>
                </div>
              </motion.div>
            )) : (
              <div className="flex flex-col items-center justify-center h-full py-10 space-y-3 opacity-30">
                <Clock className="w-8 h-8 text-glacial-300" />
                <p className="text-[10px] font-mono font-bold text-glacial-400 uppercase tracking-widest italic">Ledger Silent</p>
              </div>
            )}
          </div>

          <div 
            onClick={() => navigate('/billing')}
            className="glass-card bg-glacial-900 p-6 text-white overflow-hidden relative group cursor-pointer shadow-xl shadow-glacial-900/20 active:scale-[0.98] transition-transform"
          >
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-all duration-500 group-hover:scale-110">
                <Snowflake className="w-24 h-24 rotate-12" />
             </div>
             <div className="relative z-10 space-y-4">
                <h3 className="text-lg font-bold italic">Upgrade System</h3>
                <p className="text-sm text-glacial-300 font-medium leading-relaxed">
                  Unlock monolithic storage and unlimited team delegates today.
                </p>
                <div className="flex items-center gap-2 text-sm font-bold bg-white text-glacial-900 w-fit px-4 py-2 rounded-lg group-hover:bg-glacial-100 transition-colors">
                  Go Pro <ArrowUpRight className="w-4 h-4" />
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
