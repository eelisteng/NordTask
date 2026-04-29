import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Snowflake, ArrowRight, Check, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useStore } from '../../context/StoreContext';

export function RegisterPage() {
  const { login } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    try {
      await login(email);
      navigate('/onboarding');
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white">
      {/* Visual Side */}
      <div className="hidden lg:flex relative bg-white items-center justify-center overflow-hidden border-r border-glacial-100">
        <div className="absolute inset-0 bg-glacial-50">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-glacial-200/50 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-100/30 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="relative z-10 p-12 max-w-lg space-y-12">
          <div className="space-y-4">
             <div className="w-12 h-12 bg-glacial-900 rounded-2xl flex items-center justify-center shadow-lg transform -rotate-12">
                <Snowflake className="text-white w-7 h-7" />
             </div>
             <h2 className="text-4xl font-bold text-glacial-900 italic tracking-tight leading-tight">
               Craft your legacy in a glacial digital world.
             </h2>
          </div>

          <div className="space-y-6">
            {[
              "Glacial Tectonic Grid Architecture",
              "Sub-zero latency collaboration",
              "Monolithic data integrity",
              "Premium Nordic Interface design"
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 + 0.3 }}
                className="flex items-center gap-4 group"
              >
                <div className="w-6 h-6 rounded-full border border-glacial-200 flex items-center justify-center group-hover:bg-glacial-900 group-hover:border-glacial-900 transition-all">
                  <Check className="w-4 h-4 text-glacial-400 group-hover:text-white" />
                </div>
                <span className="text-glacial-600 font-medium">{feature}</span>
              </motion.div>
            ))}
          </div>
          
          <div className="pt-12 border-t border-glacial-200">
            <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-glacial-100 flex items-center justify-center text-[10px] font-bold text-glacial-400">
                   {i === 4 ? '+12k' : 'U'+i}
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs font-mono text-glacial-400 uppercase tracking-widest leading-loose">
              Join the collective of 12,000+ <br /> architects & engineers.
            </p>
          </div>
        </div>
      </div>

      {/* Form Side */}
      <div className="flex items-center justify-center p-8 lg:p-24 bg-white">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md space-y-8"
        >
          <div className="space-y-2 text-center lg:text-left">
            <h1 className="text-4xl font-bold tracking-tight text-glacial-900 italic">Get Started</h1>
            <p className="text-glacial-500 font-medium italic">Create your Nordic identity today.</p>
          </div>

          <form className="space-y-4" onSubmit={handleRegister}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-glacial-400 uppercase tracking-widest font-mono pl-1">First Name</label>
                <input type="text" placeholder="Erik" required className="w-full bg-glacial-50 border border-glacial-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-glacial-900/10 transition-all shadow-inner" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-glacial-400 uppercase tracking-widest font-mono pl-1">Last Name</label>
                <input type="text" placeholder="Jørgensen" required className="w-full bg-glacial-50 border border-glacial-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-glacial-900/10 transition-all shadow-inner" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-glacial-400 uppercase tracking-widest font-mono pl-1">Corporate Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="erik@nordic.com" 
                required
                className="w-full bg-glacial-50 border border-glacial-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-glacial-900/10 transition-all shadow-inner" 
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-glacial-400 uppercase tracking-widest font-mono pl-1">Password</label>
              <input type="password" placeholder="••••••••" required className="w-full bg-glacial-50 border border-glacial-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-glacial-900/10 transition-all shadow-inner" />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <input type="checkbox" id="terms" required className="w-5 h-5 rounded-lg border-glacial-200" />
              <label htmlFor="terms" className="text-sm text-glacial-500 font-medium italic">
                I accept the <button type="button" className="text-glacial-900 font-bold hover:underline">Nordic Ethics & Protocols</button>.
              </label>
            </div>

            <button 
              disabled={isLoading}
              className="w-full bg-glacial-900 text-white rounded-xl py-4 font-bold flex items-center justify-center gap-2 hover:bg-glacial-800 transition-all active:scale-[0.98] shadow-xl shadow-glacial-900/20 group animate-in slide-in-from-bottom-2 duration-700 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Create NordTask ID
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-glacial-500 font-medium italic">
            Already have an ID? <Link to="/login" className="text-glacial-900 font-bold hover:underline">Verify Identity</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
