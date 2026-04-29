import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Snowflake, 
  ArrowRight, 
  Trello, 
  Layers, 
  Cpu, 
  Check,
  Sparkles,
  ChevronLeft
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useNavigate } from 'react-router-dom';

const STEPS = [
  { id: 0, title: 'Define Core', icon: Cpu, desc: 'Identify your mission name.' },
  { id: 1, title: 'Structural Hub', icon: Trello, desc: 'Adopt a tectonic grid template.' },
  { id: 2, title: 'Engine Ignition', icon: Layers, desc: 'Finalize and launch system.' },
];

export function Onboarding() {
  const [step, setStep] = React.useState(0);
  const [projectData, setProjectData] = React.useState({ name: '', template: 'Kanban' });
  const navigate = useNavigate();

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(step + 1);
    else navigate('/dashboard');
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  return (
    <div className="min-h-screen bg-glacial-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-glacial-900 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-950 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-4xl flex flex-col gap-12 relative z-10">
        {/* Progress Tracker */}
        <div className="flex justify-center gap-12">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex flex-col items-center gap-3 group relative">
              <div className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-xl",
                step >= s.id 
                  ? "bg-glacial-900 text-white shadow-glacial-900/20" 
                  : "bg-white text-glacial-300 border border-glacial-200"
              )}>
                {step > s.id ? <Check className="w-6 h-6" /> : <s.icon className="w-6 h-6" />}
              </div>
              <div className="text-center absolute -bottom-10 w-32">
                <p className={cn(
                  "text-[10px] font-mono font-bold uppercase tracking-[0.2em] italic mb-1",
                  step >= s.id ? "text-glacial-900" : "text-glacial-300"
                )}>{s.title}</p>
                <p className={cn(
                  "text-[9px] italic font-medium leading-tight",
                  step >= s.id ? "text-glacial-500" : "text-glacial-200"
                )}>{s.desc}</p>
              </div>
              {i < STEPS.length - 1 && (
                <div className={cn(
                  "absolute top-[28px] left-[68px] w-12 h-[2px] transition-colors duration-500",
                  step > i ? "bg-glacial-900" : "bg-glacial-200"
                )}></div>
              )}
            </div>
          ))}
        </div>

        {/* Wizard Card */}
        <div className="glass-card mt-8 p-12 min-h-[480px] flex flex-col shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-700">
           {/* Step Content */}
           <div className="flex-1">
             <AnimatePresence mode="wait">
               {step === 0 && (
                 <motion.div 
                   key="step0"
                   initial={{ opacity: 0, scale: 0.98, y: 10 }}
                   animate={{ opacity: 1, scale: 1, y: 0 }}
                   exit={{ opacity: 0, scale: 1.02, y: -10 }}
                   className="space-y-10"
                 >
                   <div className="space-y-2">
                     <h2 className="text-4xl font-bold tracking-tight text-glacial-900 italic">Initialize your hub.</h2>
                     <p className="text-glacial-500 font-medium italic">What is the designation of your first monolithic project?</p>
                   </div>
                   
                   <div className="space-y-4">
                     <label className="text-[10px] font-mono font-bold text-glacial-400 uppercase tracking-widest italic pl-1">Collective Designation</label>
                     <input 
                       type="text" 
                       value={projectData.name}
                       onChange={e => setProjectData({...projectData, name: e.target.value})}
                       placeholder="e.g. Project NordTask v2" 
                       className="w-full bg-glacial-50 border border-glacial-200 rounded-2xl px-8 py-6 text-2xl font-bold text-glacial-900 focus:outline-none focus:ring-4 focus:ring-glacial-900/5 group italic"
                     />
                     <div className="flex gap-2">
                       {['Apollo', 'Zephyr', 'Nova', 'Apex'].map(suggested => (
                         <button 
                           key={suggested} 
                           onClick={() => setProjectData({...projectData, name: suggested})}
                           className="px-3 py-1 bg-glacial-100 rounded-lg text-[10px] font-bold font-mono text-glacial-500 uppercase hover:bg-glacial-900 hover:text-white transition-all italic"
                         >
                            {suggested}
                         </button>
                       ))}
                     </div>
                   </div>
                 </motion.div>
               )}

               {step === 1 && (
                 <motion.div 
                   key="step1"
                   initial={{ opacity: 0, scale: 0.98, y: 10 }}
                   animate={{ opacity: 1, scale: 1, y: 0 }}
                   exit={{ opacity: 0, scale: 1.02, y: -10 }}
                   className="space-y-8"
                 >
                   <div className="space-y-2 text-center lg:text-left">
                     <h2 className="text-4xl font-bold tracking-tight text-glacial-900 italic">Structural Tectonic Plates.</h2>
                     <p className="text-glacial-500 font-medium italic">Select a grid architecture to stabilize your workflow.</p>
                   </div>

                   <div className="grid md:grid-cols-3 gap-6">
                      {[
                        { title: 'Kanban', icon: Trello, desc: 'Agile flow design.' },
                        { title: 'Matrix', icon: Layers, desc: 'High density oversight.' },
                        { title: 'Timeline', icon: Sparkles, desc: 'Chronological precision.' },
                      ].map((tpl) => (
                        <button 
                          key={tpl.title}
                          onClick={() => setProjectData({...projectData, template: tpl.title})}
                          className={cn(
                            "p-6 rounded-2xl flex flex-col items-center gap-4 border-2 transition-all group",
                            projectData.template === tpl.title ? "border-glacial-900 bg-glacial-900 text-white shadow-xl" : "bg-white border-glacial-100 hover:border-glacial-300"
                          )}
                        >
                           <tpl.icon className={cn("w-10 h-10 mb-2 transition-transform", projectData.template === tpl.title ? "scale-110" : "group-hover:scale-105 text-glacial-400")} />
                           <div className="text-center">
                              <h3 className="text-base font-bold italic tracking-tight">{tpl.title}</h3>
                              <p className={cn("text-[10px] font-medium italic leading-relaxed", projectData.template === tpl.title ? "text-white/60" : "text-glacial-400")}>{tpl.desc}</p>
                           </div>
                        </button>
                      ))}
                   </div>
                 </motion.div>
               )}

               {step === 2 && (
                 <motion.div 
                   key="step2"
                   initial={{ opacity: 0, scale: 0.98, y: 10 }}
                   animate={{ opacity: 1, scale: 1, y: 0 }}
                   exit={{ opacity: 0, scale: 1.02, y: -10 }}
                   className="flex flex-col items-center justify-center py-6 text-center space-y-8"
                 >
                   <div className="w-48 h-48 bg-glacial-900 rounded-[4rem] flex items-center justify-center text-white relative shadow-2xl animate-spin-slow">
                      <div className="absolute inset-0 bg-white/10 rounded-[4rem] animate-pulse"></div>
                      <Snowflake className="w-24 h-24 relative z-10" />
                   </div>
                   
                   <div className="space-y-3">
                     <h2 className="text-4xl font-bold tracking-tight text-glacial-900 italic">Engines Stabilized.</h2>
                     <p className="text-glacial-500 font-medium italic max-w-sm">
                       Architecture <span className="text-glacial-900 font-bold">{projectData.template}</span> has been deployed to hub <span className="text-glacial-900 font-bold">{projectData.name}</span>.
                     </p>
                   </div>
                   
                   <div className="flex gap-2">
                     <div className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded text-[10px] font-bold font-mono tracking-widest italic">STATUS: READY</div>
                     <div className="px-3 py-1 bg-blue-50 text-blue-600 rounded text-[10px] font-bold font-mono tracking-widest italic">LATENCY: 0.4ms</div>
                   </div>
                 </motion.div>
               )}
             </AnimatePresence>
           </div>

           {/* Footer Actions */}
           <div className="flex justify-between items-center pt-8 border-t border-glacial-100 italic">
              <button 
                onClick={handleBack}
                disabled={step === 0}
                className="flex items-center gap-2 text-glacial-400 font-bold hover:text-glacial-900 transition-colors disabled:opacity-0"
              >
                 <ChevronLeft className="w-5 h-5" /> Previous Core
              </button>
              
              <button 
                onClick={handleNext}
                disabled={step === 0 && !projectData.name}
                className="bg-glacial-900 text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-glacial-800 transition-all shadow-xl shadow-glacial-900/20 active:scale-[0.98] disabled:opacity-50"
              >
                 {step === STEPS.length - 1 ? 'Enter Workspace' : 'Advance Logic'} 
                 <ArrowRight className="w-5 h-5" />
              </button>
           </div>
        </div>

        <div className="text-center font-mono text-[9px] text-glacial-300 uppercase tracking-[0.4em] italic">
          nord_os // monolith_provisioning_subsystem
        </div>
      </div>
    </div>
  );
}
