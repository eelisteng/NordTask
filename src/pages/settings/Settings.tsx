import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Bell, 
  Shield, 
  Monitor, 
  Save,
  Camera,
  ChevronRight,
  ExternalLink,
  Check,
  Settings as SettingsIcon,
  Loader2,
  LogOut,
  Trash2,
  AlertTriangle,
  Download,
  Info,
  Smartphone,
  Mail,
  Eye,
  Database
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useStore } from '../../context/StoreContext';

const SETTINGS_SECTIONS = [
  { id: 'profile', label: 'Glacial Identity', icon: User },
  { id: 'notifications', label: 'Signal Protocols', icon: Bell },
  { id: 'security', label: 'Security & Privacy', icon: Shield },
  { id: 'interface', label: 'Display & Core', icon: Monitor },
];

export function Settings() {
  const { currentUser, updateCurrentUser, logout, deleteAccount, exportUserData } = useStore();
  const [activeSection, setActiveSection] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [showSaved, setShowSaved] = useState(false);

  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    role: currentUser?.role || '',
    bio: currentUser?.bio || '',
    timezone: currentUser?.timezone || 'UTC+1 (Oslo)',
    emailNotifications: currentUser?.preferences?.emailNotifications ?? true,
    pushNotifications: currentUser?.preferences?.pushNotifications ?? true,
    dataCollection: currentUser?.preferences?.dataCollection ?? false,
    theme: currentUser?.preferences?.theme || 'system'
  });

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await updateCurrentUser({
        name: formData.name,
        role: formData.role,
        bio: formData.bio,
        timezone: formData.timezone,
        preferences: {
          theme: formData.theme as any,
          emailNotifications: formData.emailNotifications,
          pushNotifications: formData.pushNotifications,
          dataCollection: formData.dataCollection
        }
      });
      setShowSaved(true);
      setTimeout(() => setShowSaved(false), 3000);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteAccount = () => {
    if (window.confirm('CRITICAL: This will permanently purge your monolithic node. All data protocols will be terminated. Proceed?')) {
      deleteAccount();
    }
  };

  const toggleField = (field: keyof typeof formData) => {
    setFormData(prev => ({ ...prev, [field]: !prev[field] }));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div className="space-y-1 text-left">
          <p className="text-xs font-mono font-bold text-glacial-400 uppercase tracking-widest italic">nord_system_os // settings</p>
          <h1 className="text-4xl font-bold tracking-tight text-glacial-900 italic">User Config</h1>
          <p className="text-glacial-500 font-medium italic">Fine-tune your tectonic experience.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 bg-glacial-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-glacial-800 transition-all shadow-lg shadow-glacial-900/10 disabled:opacity-70"
        >
          {isSaving ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : showSaved ? (
            <Check className="w-5 h-5" />
          ) : (
            <Save className="w-5 h-5" />
          )}
          {isSaving ? 'Syncing...' : showSaved ? 'Protocol_Stabilized' : 'Synchronize Changes'}
        </button>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Navigation */}
        <div className="lg:col-span-1 space-y-2">
          {SETTINGS_SECTIONS.map(section => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={cn(
                "w-full flex items-center justify-between p-3 rounded-xl transition-all group",
                activeSection === section.id 
                  ? "bg-white text-glacial-900 shadow-md border border-glacial-200" 
                  : "text-glacial-500 hover:bg-glacial-100"
              )}
            >
              <div className="flex items-center gap-3">
                <section.icon className={cn("w-5 h-5 transition-transform", activeSection === section.id ? "scale-110" : "group-hover:scale-105")} />
                <span className="text-sm font-bold italic tracking-tight">{section.label}</span>
              </div>
              <ChevronRight className={cn("w-4 h-4 transition-transform", activeSection === section.id ? "rotate-90 opacity-100" : "opacity-0 group-hover:opacity-40")} />
            </button>
          ))}
          
          <div className="pt-8 space-y-4">
             <div className="p-4 bg-glacial-950 rounded-2xl text-white space-y-3 relative overflow-hidden text-left">
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-white/10 rounded-full blur-xl"></div>
                <h4 className="text-[10px] font-mono font-bold text-white/40 uppercase tracking-widest italic">API Integration</h4>
                <p className="text-[11px] text-white/70 italic leading-relaxed font-medium">Link your code with our monolithic engine.</p>
                <button className="text-[10px] font-bold text-white flex items-center gap-1 hover:underline underline-offset-4 uppercase tracking-widest">
                  Docs <ExternalLink className="w-2.5 h-2.5" />
                </button>
             </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3 space-y-8">
           <motion.div 
             key={activeSection}
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             className="glass-card p-10 space-y-10"
           >
              {activeSection === 'profile' && (
                <>
                  <div className="flex flex-col md:flex-row gap-10 items-start">
                    <div className="relative group cursor-pointer">
                       <div className="w-32 h-32 rounded-3xl bg-glacial-900 flex items-center justify-center text-white text-4xl font-bold italic shadow-2xl relative overflow-hidden">
                          {currentUser?.avatar || 'EJ'}
                          <div className="absolute inset-0 bg-glacial-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                             <Camera className="w-8 h-8 text-white" />
                          </div>
                       </div>
                       <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-white border border-glacial-200 rounded-xl shadow-lg flex items-center justify-center">
                          <Check className="w-5 h-5 text-emerald-600" />
                       </div>
                    </div>
                    
                    <div className="flex-1 grid md:grid-cols-2 gap-6 w-full text-left">
                       <div className="space-y-2">
                          <label className="text-[10px] font-mono font-bold text-glacial-400 uppercase tracking-widest italic pl-1">Full Identity</label>
                          <input 
                            type="text" 
                            value={formData.name} 
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            className="w-full bg-glacial-50 border border-glacial-200 rounded-xl px-4 py-3 text-sm font-bold text-glacial-900 focus:outline-none focus:ring-2 focus:ring-glacial-900/10 transition-all font-mono italic" 
                          />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[10px] font-mono font-bold text-glacial-400 uppercase tracking-widest italic pl-1">Monolithic Title</label>
                          <input 
                            type="text" 
                            value={formData.role} 
                            onChange={(e) => setFormData({...formData, role: e.target.value})}
                            className="w-full bg-glacial-50 border border-glacial-200 rounded-xl px-4 py-3 text-sm font-bold text-glacial-900 focus:outline-none focus:ring-2 focus:ring-glacial-900/10 transition-all font-mono italic" 
                          />
                       </div>
                       <div className="space-y-2 md:col-span-2">
                          <label className="text-[10px] font-mono font-bold text-glacial-400 uppercase tracking-widest italic pl-1">Protocol Bio</label>
                          <textarea 
                            rows={3} 
                            placeholder="Sculpting the next generation of glacial digital interfaces..."
                            value={formData.bio}
                            onChange={(e) => setFormData({...formData, bio: e.target.value})}
                            className="w-full bg-glacial-50 border border-glacial-200 rounded-xl px-4 py-3 text-sm font-bold text-glacial-900 focus:outline-none focus:ring-2 focus:ring-glacial-900/10 transition-all font-mono italic resize-none"
                          ></textarea>
                       </div>
                    </div>
                  </div>

                  <div className="pt-10 border-t border-glacial-100 space-y-6 text-left">
                     <h3 className="text-xl font-bold italic tracking-tight text-glacial-900 flex items-center gap-2">
                       Personalized Engine
                     </h3>
                     <div className="grid md:grid-cols-2 gap-4 font-mono italic">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-bold text-glacial-400 tracking-wider pl-1">Timezone</label>
                          <select 
                            value={formData.timezone}
                            onChange={e => setFormData({...formData, timezone: e.target.value})}
                            className="w-full bg-glacial-100 border-none rounded-xl px-4 py-3 text-xs font-bold text-glacial-900 italic"
                          >
                            <option>UTC+1 (Oslo)</option>
                            <option>UTC+0 (London)</option>
                            <option>UTC-5 (New York)</option>
                            <option>UTC+9 (Tokyo)</option>
                          </select>
                        </div>
                        <div className="space-y-1.5 opacity-50">
                          <label className="text-[10px] uppercase font-bold text-glacial-400 tracking-wider pl-1">Interface Lang</label>
                          <div className="w-full bg-glacial-100 rounded-xl px-4 py-3 text-xs font-bold text-glacial-600 italic">Nordic English</div>
                        </div>
                     </div>
                  </div>
                </>
              )}

              {activeSection === 'notifications' && (
                <div className="space-y-10 text-left">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold italic tracking-tight text-glacial-900 flex items-center gap-2">
                       <Bell className="w-6 h-6 text-glacial-900" /> Signal Protocols
                    </h3>
                    <p className="text-sm text-glacial-400 italic font-medium leading-relaxed">
                      Calibrate how alerts are transmitted across your network.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {[
                      { id: 'emailNotifications' as const, label: 'Mail Dispatch', sub: 'Receive daily monolithic digest via SMTP protocol.', icon: Mail },
                      { id: 'pushNotifications' as const, label: 'Direct Push', sub: 'Real-time tectonic alerts on your primary device.', icon: Smartphone },
                    ].map(protocol => (
                      <div key={protocol.id} className="p-6 bg-glacial-50 border border-glacial-100 rounded-2xl flex items-center justify-between group hover:border-glacial-200 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-white rounded-xl shadow-sm">
                            <protocol.icon className="w-5 h-5 text-glacial-900" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-glacial-900 italic">{protocol.label}</p>
                            <p className="text-xs text-glacial-400 italic">{protocol.sub}</p>
                          </div>
                        </div>
                        <button 
                          onClick={() => toggleField(protocol.id)}
                          className={cn(
                            "w-12 h-6 rounded-full relative transition-colors duration-300",
                            formData[protocol.id] ? "bg-glacial-900" : "bg-glacial-200"
                          )}
                        >
                          <div className={cn(
                            "absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300",
                            formData[protocol.id] ? "left-7" : "left-1"
                          )}></div>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {activeSection === 'security' && (
                <div className="space-y-10 text-left">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold italic tracking-tight text-glacial-900 flex items-center gap-2">
                       <Shield className="w-6 h-6 text-glacial-900" /> Security & Privacy nodes
                    </h3>
                    <p className="text-sm text-glacial-400 italic font-medium leading-relaxed">
                      Manage your authorization nodes and data integrity settings.
                    </p>
                  </div>

                  <div className="space-y-6">
                    <div className="divide-y divide-glacial-100 border border-glacial-100 rounded-2xl overflow-hidden">
                       <div className="p-6 bg-white flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <Eye className="w-5 h-5 text-glacial-400" />
                             <div>
                                <p className="text-sm font-bold text-glacial-900 italic">Analytical Collection</p>
                                <p className="text-xs text-glacial-400 italic">Allow us to monitor system stability for optimization.</p>
                             </div>
                          </div>
                          <button 
                            onClick={() => toggleField('dataCollection')}
                            className={cn(
                              "w-12 h-6 rounded-full relative transition-colors duration-300",
                              formData.dataCollection ? "bg-glacial-900" : "bg-glacial-200"
                            )}
                          >
                            <div className={cn(
                              "absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300",
                              formData.dataCollection ? "left-7" : "left-1"
                            )}></div>
                          </button>
                       </div>
                       
                       <div className="p-6 bg-white flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <Database className="w-5 h-5 text-glacial-400" />
                             <div>
                                <p className="text-sm font-bold text-glacial-900 italic">Data Portability (GDPR)</p>
                                <p className="text-xs text-glacial-400 italic">Export your entire protocol history as a monolithic JSON.</p>
                             </div>
                          </div>
                          <button 
                            onClick={exportUserData}
                            className="text-[10px] font-bold font-mono text-glacial-900 border border-glacial-200 px-3 py-1.5 rounded-lg hover:bg-glacial-100 whitespace-nowrap flex items-center gap-2"
                          >
                            <Download className="w-3.5 h-3.5" /> Export Data
                          </button>
                       </div>
                    </div>

                    <div className="p-6 border border-red-100 bg-red-50/30 rounded-2xl space-y-6">
                       <div className="space-y-1">
                          <h4 className="text-sm font-bold text-red-600 flex items-center gap-2 italic">
                            <AlertTriangle className="w-4 h-4" /> Danger Zone
                          </h4>
                          <p className="text-xs text-red-400 font-medium italic">Terminating your account is permanent and irreversible.</p>
                       </div>
                       
                       <div className="flex flex-col sm:flex-row gap-3">
                          <button 
                            onClick={() => logout()}
                            className="flex-1 px-4 py-3 bg-white border border-glacial-200 text-glacial-900 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-glacial-50 transition-colors"
                          >
                            <LogOut className="w-4 h-4" /> Exit Session
                          </button>
                          <button 
                            onClick={handleDeleteAccount}
                            className="flex-1 px-4 py-3 bg-red-600 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-red-700 transition-colors shadow-lg shadow-red-600/10"
                          >
                            <Trash2 className="w-4 h-4" /> Delete Delegate
                          </button>
                       </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'interface' && (
                <div className="space-y-10 text-left">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold italic tracking-tight text-glacial-900 flex items-center gap-2">
                       <Monitor className="w-6 h-6 text-glacial-900" /> Display & Core
                    </h3>
                    <p className="text-sm text-glacial-400 italic font-medium leading-relaxed">
                      Sculpt how the glacial engine presents itself.
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { id: 'light', label: 'Albedo (Light)', active: formData.theme === 'light' },
                      { id: 'dark', label: 'Abyssal (Dark)', active: formData.theme === 'dark' },
                      { id: 'system', label: 'Tectonic (System)', active: formData.theme === 'system' },
                    ].map(theme => (
                      <button 
                        key={theme.id}
                        onClick={() => setFormData({...formData, theme: theme.id as any})}
                        className={cn(
                          "p-4 border-2 rounded-2xl text-left space-y-4 transition-all group",
                          theme.active ? "border-glacial-900 bg-glacial-900/5 shadow-xl" : "border-glacial-100 hover:border-glacial-200"
                        )}
                      >
                        <div className={cn(
                          "w-full h-16 rounded-lg mb-4",
                          theme.id === 'light' ? "bg-white border border-glacial-200" : 
                          theme.id === 'dark' ? "bg-glacial-950" : "bg-gradient-to-br from-white to-glacial-900"
                        )}></div>
                        <div className="flex justify-between items-center">
                          <p className="text-xs font-bold text-glacial-900 italic">{theme.label}</p>
                          {theme.active && <div className="w-2 h-2 bg-glacial-900 rounded-full"></div>}
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="p-6 bg-glacial-50 border border-glacial-100 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white rounded-xl shadow-sm">
                        <Info className="w-5 h-5 text-glacial-900" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-glacial-900 italic">Advanced Stability Overlay</p>
                        <p className="text-xs text-glacial-400 italic">Display real-time performance metrics in the header.</p>
                      </div>
                    </div>
                    <div className="w-12 h-6 bg-glacial-200 rounded-full relative cursor-not-allowed opacity-40">
                      <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              )}
           </motion.div>
        </div>
      </div>
    </div>
  );
}
