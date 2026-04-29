import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal, 
  MessageSquare, 
  Paperclip, 
  Clock, 
  LayoutGrid, 
  List,
  X,
  Trash2,
  AlertCircle
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { TaskStatus, Task, Priority } from '../../types';
import { useStore } from '../../context/StoreContext';

const COLUMNS: { id: TaskStatus; label: string }[] = [
  { id: 'todo', label: 'Todo' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'review', label: 'Review' },
  { id: 'done', label: 'Done' }
];

export function Board() {
  const { tasks, searchQuery, setSearchQuery, updateTaskStatus, addTask, updateTask, deleteTask, currentUser } = useStore();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => 
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [tasks, searchQuery]);

  const onDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData('taskId', taskId);
  };

  const onDrop = (e: React.DragEvent, status: TaskStatus) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    updateTaskStatus(taskId, status);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
  };

  const handleUpdateTask = (updates: Partial<Task>) => {
    if (selectedTask) {
      updateTask(selectedTask.id, updates);
      setSelectedTask({ ...selectedTask, ...updates });
    }
  };

  const handleDeleteTask = () => {
    if (selectedTask) {
      deleteTask(selectedTask.id);
      setSelectedTask(null);
    }
  };

  const handleAddTask = async (status: TaskStatus) => {
    const newId = await addTask({ status });
    if (!newId) return;
    
    const newTask = tasks.find(t => t.id === newId) || {
      id: newId,
      title: 'Untitled Protocol',
      description: '',
      status,
      priority: 'medium',
      assignee: currentUser || { id: 'default', name: 'Erik Jørgensen', avatar: 'EJ', email: '', role: '' },
      dueDate: new Date().toISOString().split('T')[0],
      tags: []
    } as Task;
    setSelectedTask(newTask);
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col gap-6">
      {/* Board Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white/50 backdrop-blur-md p-4 rounded-2xl border border-glacial-200">
        <div className="flex items-center gap-6">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold italic tracking-tight text-glacial-900">Project NordTask</h1>
            <p className="text-xs font-mono font-bold text-glacial-400 uppercase tracking-widest italic">master_sync // active</p>
          </div>
          <div className="flex -space-x-2">
            {[1,2,3].map(i => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-glacial-900 text-white flex items-center justify-center text-[10px] font-bold">U{i}</div>
            ))}
            <button className="w-8 h-8 rounded-full border-2 border-dashed border-glacial-300 flex items-center justify-center bg-white hover:bg-glacial-50 text-glacial-400 transition-colors">
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-glacial-400" />
            <input 
              type="text" 
              placeholder="Deep search..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-glacial-100/50 border border-glacial-200 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-glacial-900/10 w-48 lg:w-64 transition-all"
            />
          </div>
          <button className="p-2 bg-white border border-glacial-200 rounded-xl hover:bg-glacial-100 transition-all text-glacial-600">
            <Filter className="w-4 h-4" />
          </button>
          <div className="h-6 w-[1.5px] bg-glacial-200 mx-2 hidden md:block"></div>
          <div className="hidden md:flex bg-glacial-100 p-1 rounded-xl">
             <button className="p-1.5 bg-white text-glacial-900 rounded-lg shadow-sm">
               <LayoutGrid className="w-4 h-4" />
             </button>
             <button className="p-1.5 text-glacial-400 hover:text-glacial-600 transition-all">
               <List className="w-4 h-4" />
             </button>
          </div>
        </div>
      </div>

      {/* Board Content */}
      <div className="flex-1 flex gap-6 overflow-x-auto pb-4 px-1 scrollbar-hide">
        {COLUMNS.map((col) => (
          <div 
            key={col.id} 
            className="flex-shrink-0 w-80 flex flex-col gap-4"
            onDrop={(e) => onDrop(e, col.id)}
            onDragOver={onDragOver}
          >
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold italic text-glacial-900">{col.label}</span>
                <span className="bg-glacial-100 text-glacial-500 px-2 py-0.5 rounded-full text-[10px] font-bold font-mono">
                  {filteredTasks.filter(t => t.status === col.id).length}
                </span>
              </div>
              <button 
                onClick={() => handleAddTask(col.id)}
                className="p-1 text-glacial-400 hover:text-glacial-900 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto pr-1">
              {filteredTasks.filter(t => t.status === col.id).map((task, i) => (
                <motion.div 
                  key={task.id}
                  layoutId={task.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  draggable
                  onDragStart={(e) => onDragStart(e, task.id)}
                  onClick={() => handleTaskClick(task)}
                  className="glass-card p-4 hover:border-glacial-400 transition-all cursor-grab active:cursor-grabbing group shadow-sm hover:shadow-md"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[10px] font-bold uppercase font-mono",
                      task.priority === 'urgent' ? "bg-red-50 text-red-600" :
                      task.priority === 'high' ? "bg-orange-50 text-orange-600" : "bg-glacial-50 text-glacial-600"
                    )}>
                      {task.priority}
                    </span>
                    <button className="p-1 text-glacial-300 hover:text-glacial-900 transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <h3 className="text-sm font-bold text-glacial-900 leading-snug mb-2 italic tracking-tight">{task.title}</h3>
                  <p className="text-xs text-glacial-400 line-clamp-2 mb-4 leading-relaxed font-medium italic">
                    {task.description || 'No description provided.'}
                  </p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-glacial-50">
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-1">
                        <div className="w-6 h-6 rounded-full border-2 border-white bg-glacial-900 flex items-center justify-center text-white text-[8px] font-bold">
                          {task.assignee.avatar}
                        </div>
                      </div>
                      <div className="flex gap-2 text-glacial-400">
                         <div className="flex items-center gap-0.5">
                            <MessageSquare className="w-3 h-3" />
                            <span className="text-[10px] font-bold font-mono italic">4</span>
                          </div>
                          <div className="flex items-center gap-0.5">
                            <Paperclip className="w-3 h-3" />
                            <span className="text-[10px] font-bold font-mono italic">2</span>
                          </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-glacial-400">
                      <Clock className="w-3 h-3" />
                      <span className="text-[10px] font-bold font-mono italic">{task.dueDate.split('-').slice(1).join('/')}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
              <button 
                onClick={() => handleAddTask(col.id)}
                className="w-full py-3 border-2 border-dashed border-glacial-200 rounded-xl text-glacial-400 hover:text-glacial-900 hover:border-glacial-300 transition-all text-xs font-bold font-mono italic flex items-center justify-center gap-2 group"
              >
                <Plus className="w-4 h-4 group-hover:scale-110 transition-transform" /> 
                Add_Protocol
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Task Detail Modal */}
      <AnimatePresence mode="wait">
        {selectedTask && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTask(null)}
              className="absolute inset-0 bg-glacial-900/60 backdrop-blur-sm"
            />
            <motion.div 
              layoutId={selectedTask.id}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-glacial-200"
            >
              <div className="p-8 space-y-8">
                {/* Modal Header */}
                <div className="flex justify-between items-start">
                  <div className="space-y-1 w-full">
                    <p className="text-[10px] font-mono font-bold text-glacial-400 uppercase tracking-widest italic">{selectedTask.id} // task_detail</p>
                    <input 
                      type="text"
                      value={selectedTask.title}
                      onChange={(e) => handleUpdateTask({ title: e.target.value })}
                      className="text-3xl font-bold italic tracking-tight text-glacial-900 bg-transparent border-none p-0 focus:outline-none focus:ring-0 w-full"
                    />
                  </div>
                  <button 
                    onClick={() => setSelectedTask(null)}
                    className="p-2 hover:bg-glacial-100 rounded-xl transition-all text-glacial-400 hover:text-glacial-900"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  {/* Content */}
                  <div className="md:col-span-2 space-y-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-mono font-bold text-glacial-400 uppercase tracking-widest italic">Protocol Description</label>
                       <textarea 
                         rows={5}
                         value={selectedTask.description}
                         onChange={(e) => handleUpdateTask({ description: e.target.value })}
                         placeholder="Enter detailed protocol instructions..."
                         className="w-full bg-glacial-50 border border-glacial-200 rounded-2xl px-4 py-3 text-sm font-medium text-glacial-900 focus:outline-none focus:ring-2 focus:ring-glacial-900/10 transition-all font-mono italic resize-none leading-relaxed"
                       />
                    </div>
                    
                    <div className="flex items-center gap-4">
                       <div className="flex -space-x-2">
                          <div className="w-10 h-10 rounded-full border-2 border-white bg-glacial-900 text-white flex items-center justify-center text-xs font-bold shadow-lg">
                            {selectedTask.assignee.avatar}
                          </div>
                       </div>
                       <div>
                          <p className="text-[10px] font-mono font-bold text-glacial-400 uppercase tracking-widest italic leading-none">Assignee</p>
                          <p className="text-sm font-bold text-glacial-900 italic">{selectedTask.assignee.name}</p>
                       </div>
                    </div>
                  </div>

                  {/* Sidebar/Attributes */}
                  <div className="space-y-6 bg-glacial-50 p-6 rounded-2xl border border-glacial-100">
                    <div className="space-y-4">
                      <div className="space-y-2 text-left">
                        <label className="text-[10px] font-mono font-bold text-glacial-400 uppercase tracking-widest italic">Priority_Tier</label>
                        <div className="flex flex-wrap gap-2">
                          {(['low', 'medium', 'high', 'urgent'] as Priority[]).map((p) => (
                            <button
                              key={p}
                              onClick={() => handleUpdateTask({ priority: p })}
                              className={cn(
                                "px-3 py-1 rounded-lg text-[10px] font-bold uppercase transition-all",
                                selectedTask.priority === p 
                                  ? (p === 'urgent' ? "bg-red-500 text-white shadow-lg shadow-red-500/20" : p === 'high' ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20" : "bg-glacial-900 text-white shadow-lg shadow-glacial-900/20")
                                  : "bg-white text-glacial-400 border border-glacial-200 hover:border-glacial-400"
                              )}
                            >
                              {p}
                            </button>
                          ))}
                        </div>
                      </div>
                      
                      <div className="space-y-2 text-left">
                        <label className="text-[10px] font-mono font-bold text-glacial-400 uppercase tracking-widest italic">Due_Plate</label>
                        <div className="flex items-center gap-2 text-glacial-900 font-bold italic text-sm">
                           <Clock className="w-4 h-4 text-glacial-400" />
                           {selectedTask.dueDate}
                        </div>
                      </div>

                      <div className="space-y-2 text-left">
                        <label className="text-[10px] font-mono font-bold text-glacial-400 uppercase tracking-widest italic">Status_State</label>
                        <select 
                          value={selectedTask.status}
                          onChange={(e) => handleUpdateTask({ status: e.target.value as TaskStatus })}
                          className="w-full bg-white border border-glacial-200 rounded-xl px-3 py-2 text-xs font-bold text-glacial-900 focus:outline-none focus:ring-2 focus:ring-glacial-900/10 transition-all italic font-mono"
                        >
                          {COLUMNS.map(col => (
                            <option key={col.id} value={col.id}>{col.label.toUpperCase()}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-glacial-200 space-y-4">
                       <button 
                         onClick={handleDeleteTask}
                         className="w-full flex items-center justify-center gap-2 text-red-500 hover:text-red-700 transition-colors text-xs font-bold font-mono italic group"
                       >
                         <Trash2 className="w-4 h-4 group-hover:rotate-12 transition-transform" /> 
                         Terminate_Protocol
                       </button>
                       <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl flex gap-3 text-left">
                          <AlertCircle className="w-5 h-5 text-blue-500 shrink-0" />
                          <p className="text-[10px] text-blue-600 font-medium italic leading-relaxed">System syncing all changes to monolithic core automatically.</p>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
