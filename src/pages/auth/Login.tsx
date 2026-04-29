import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Snowflake, ArrowRight, Github, Chrome, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useStore } from '../../context/StoreContext';

export function LoginPage() {
  const { login } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login();
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white">
      {/* Visual Side */}
      <div className="hidden lg:flex relative bg-glacial-950 items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)] animate-pulse"></div>
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=2676&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
        </div>
        
        <div className="relative z-10 p-12 text-center max-w-lg">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-24 h-24 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl mx-auto flex items-center justify-center mb-8 shadow-2xl"
          >
            <Snowflake className="text-white w-12 h-12" />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-4xl font-bold text-white mb-4 tracking-tight italic"
          >
            Glacial Precision.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-glacial-400 text-lg font-light leading-relaxed"
          >
            Define your workflow with the stability of a tectonic plate. Minimal, focused, and powerful.
          </motion.p>
        </div>
        
        <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end border-t border-white/10 pt-8">
          <div className="font-mono text-[10px] text-white/30 tracking-widest uppercase">
            nord_system_os // ver 4.2.0
          </div>
          <div className="flex gap-4">
            <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce"></div>
            <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce delay-100"></div>
            <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce delay-200"></div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center p-8 lg:p-24 bg-glacial-50">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md space-y-8"
        >
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight text-glacial-900 italic">Sign In</h1>
            <p className="text-glacial-500 font-medium">Continue to your Nordic workspace</p>
          </div>

          <div className="space-y-4">
            <button 
              onClick={handleLogin}
              disabled={isLoading}
              className="w-full h-14 bg-white border border-glacial-200 text-glacial-900 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-glacial-50 transition-all active:scale-[0.98] shadow-sm group"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Chrome className="w-5 h-5 text-blue-500" />
                  Sign in with Google Protocol
                </>
              )}
            </button>
            <button className="w-full h-14 bg-white border border-glacial-200 text-glacial-900 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-glacial-100 transition-all opacity-50 cursor-not-allowed">
              <Github className="w-5 h-5" />
              Github Node (Offline)
            </button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-glacial-200"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-glacial-50 px-2 text-glacial-400 font-mono tracking-widest italic">Terminal Access</span>
            </div>
          </div>

          <form onSubmit={handleLogin} className="opacity-40 grayscale pointer-events-none">
            <div className="space-y-4">
              <div className="space-y-2">
                <input 
                  type="email" 
                  placeholder="erik@nordic.com"
                  className="w-full bg-white border border-glacial-200 rounded-xl px-4 py-3"
                  readOnly
                />
              </div>
            </div>
            <button className="w-full mt-4 bg-glacial-900 text-white rounded-xl py-4 font-bold opacity-50">
              Traditional Mail (Legacy)
            </button>
          </form>

          <p className="text-center text-sm text-glacial-500 font-medium italic">
            New explorer? <span className="text-glacial-900 font-bold">Protocol Invitation Only</span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

