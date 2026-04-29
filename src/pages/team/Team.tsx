import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Mail, 
  UserPlus, 
  Trash2,
  UserMinus,
  Activity,
  Award,
  Zap,
  Globe
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useStore } from '../../context/StoreContext';

const CATEGORIES = ['All Members', 'Admin', 'Architects', 'Engineers', 'Designers'];

export function Team() {
  const { searchQuery, team, inviteMember, removeMember } = useStore();
  const [activeCategory, setActiveCategory] = useState('All Members');
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

  const filteredMembers = useMemo(() => {
    return team.filter(member => {
      const matchesSearch = 
        member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        member.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        member.role.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = 
        activeCategory === 'All Members' || 
        member.category === activeCategory || 
        (activeCategory === 'Admin' && member.access === 'Admin');

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory, team]);

  const handleInvite = () => {
    inviteMember({
      name: 'New Delegate',
      email: 'delegate@nordic.com',
      role: 'Consultant',
      status: 'Active',
      avatar: 'ND',
      access: 'Viewer',
      category: 'Architects'
    });
  };

  const handleRemove = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to revoke access for ${name}?`)) {
      removeMember(id);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div className="space-y-1">
          <p className="text-xs font-mono font-bold text-glacial-400 uppercase tracking-widest italic">nord_system_os // collective</p>
          <h1 className="text-4xl font-bold tracking-tight text-glacial-900 italic">Core Delegates</h1>
          <p className="text-glacial-500 font-medium italic">Manage and monitor your tectonic collaborators.</p>
        </div>
        <button 
          onClick={handleInvite}
          className="flex items-center gap-2 bg-glacial-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-glacial-800 transition-all shadow-lg shadow-glacial-900/10 active:scale-[0.98]"
        >
          <UserPlus className="w-5 h-5" />
          Invite Delegate
        </button>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-card p-6 space-y-6">
             <div className="space-y-2">
                <h3 className="text-xs font-mono font-bold text-glacial-400 uppercase tracking-widest italic">Filter Collective</h3>
                <div className="space-y-1">
                  {CATEGORIES.map(cat => (
                    <button 
                      key={cat} 
                      onClick={() => setActiveCategory(cat)}
                      className={cn(
                        "w-full text-left px-3 py-2 rounded-lg text-sm font-bold transition-all",
                        cat === activeCategory ? "bg-glacial-900 text-white italic" : "text-glacial-500 hover:bg-glacial-100"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
             </div>
             
             <div className="pt-4 border-t border-glacial-100 italic">
                <div className="p-4 bg-glacial-50 rounded-xl space-y-3">
                   <div className="flex items-center gap-2 mb-1">
                      <Shield className="w-4 h-4 text-glacial-900" />
                      <span className="text-xs font-bold text-glacial-900">Security Pulse</span>
                   </div>
                   <p className="text-[11px] text-glacial-500 leading-relaxed font-medium">
                     All delegates have verified biometric access and 2FA enabled.
                   </p>
                   <button className="text-[10px] font-bold text-glacial-900 underline uppercase tracking-widest">Run_Audit</button>
                </div>
             </div>
          </div>
          
          <div className="glass-card bg-glacial-100/50 p-6 space-y-4">
             <h3 className="text-xs font-mono font-bold text-glacial-400 uppercase tracking-widest italic">Active Hubs</h3>
             <div className="space-y-4">
                {[
                  { icon: Globe, label: 'Oslo Central', status: 'Operational' },
                  { icon: Zap, label: 'Stockholm Edge', status: 'Operational' },
                  { icon: Activity, label: 'Copenhagen Node', status: 'Maintenance' },
                ].map(hub => (
                  <div key={hub.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <hub.icon className="w-3 h-3 text-glacial-500" />
                      <span className="text-xs font-bold text-glacial-700 italic">{hub.label}</span>
                    </div>
                    <span className={cn(
                      "text-[9px] font-bold uppercase py-0.5 px-1.5 rounded",
                      hub.status === 'Operational' ? "text-emerald-600 bg-emerald-50" : "text-amber-600 bg-amber-50"
                    )}>{hub.status}</span>
                  </div>
                ))}
             </div>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-6">
           <div className="glass-card overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-glacial-50/50 border-b border-glacial-100">
                    <th className="px-6 py-4 text-[10px] font-mono font-bold text-glacial-400 uppercase tracking-widest italic">Delegate</th>
                    <th className="px-6 py-4 text-[10px] font-mono font-bold text-glacial-400 uppercase tracking-widest italic">Designation</th>
                    <th className="px-6 py-4 text-[10px] font-mono font-bold text-glacial-400 uppercase tracking-widest italic">Status</th>
                    <th className="px-6 py-4 text-[10px] font-mono font-bold text-glacial-400 uppercase tracking-widest italic">Privilege</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-glacial-50">
                  <AnimatePresence mode="popLayout">
                    {filteredMembers.map((member, i) => (
                      <motion.tr 
                        key={member.id}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ delay: i * 0.05 }}
                        className="group hover:bg-glacial-50/80 transition-colors"
                      >
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-glacial-900 flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-glacial-900/10">
                              {member.avatar}
                            </div>
                            <div className="space-y-0.5">
                              <p className="text-sm font-bold text-glacial-900">{member.name}</p>
                              <p className="text-xs font-medium text-glacial-400 italic">{member.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                           <div className="flex items-center gap-2">
                              <Award className="w-3 h-3 text-glacial-400" />
                              <span className="text-xs font-bold text-glacial-600">{member.role}</span>
                           </div>
                        </td>
                        <td className="px-6 py-5">
                          <span className={cn(
                            "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase",
                            member.status === 'Active' ? "text-emerald-700 bg-emerald-50" :
                            member.status === 'Deep Work' ? "text-blue-700 bg-blue-50" : "text-glacial-400 bg-glacial-100"
                          )}>
                            {member.status}
                          </span>
                        </td>
                        <td className="px-6 py-5">
                           <span className="text-xs font-mono font-bold text-glacial-900 uppercase tracking-tighter opacity-70">
                              {member.access}
                           </span>
                        </td>
                        <td className="px-6 py-5 text-right">
                           <div className="flex items-center justify-end gap-2">
                             <button className="p-2 opacity-0 group-hover:opacity-100 text-glacial-400 hover:text-glacial-900 transition-all hover:bg-glacial-100 rounded-lg">
                               <Mail className="w-4 h-4" />
                             </button>
                             <button 
                               onClick={() => handleRemove(member.id, member.name)}
                               className="p-2 opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600 transition-all hover:bg-red-50 rounded-lg"
                               title="Revoke Delegate Access"
                             >
                               <UserMinus className="w-4 h-4" />
                             </button>
                           </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                  {filteredMembers.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-10 text-center text-glacial-400 italic font-mono uppercase tracking-widest">
                        no_delegates_discovered_matching_query
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
           </div>
           
           <div className="flex justify-between items-center px-4">
              <p className="text-xs font-medium text-glacial-400 italic">Showing {filteredMembers.length} of {team.length} delegates</p>
              <div className="flex gap-2">
                 <button className="px-4 py-2 bg-white border border-glacial-200 rounded-lg text-xs font-bold text-glacial-900 hover:bg-glacial-50 transition-all disabled:opacity-50" disabled>Previous</button>
                 <button className="px-4 py-2 bg-white border border-glacial-200 rounded-lg text-xs font-bold text-glacial-900 hover:bg-glacial-50 transition-all">Next Plate</button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
