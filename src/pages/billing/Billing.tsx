import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Check, 
  CreditCard, 
  Zap, 
  ShieldCheck, 
  History,
  Download,
  AlertCircle,
  Snowflake,
  Loader2
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useStore } from '../../context/StoreContext';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { PaymentMethodModal } from '../../components/billing/PaymentMethodModal';

const PLANS = [
  { 
    name: 'Glacial Individual', 
    price: 'Free', 
    desc: 'For lone explorers.', 
    features: ['3 Active Boards', 'Unlimited Tasks', '1GB Storage', 'Community Protocol'],
    isCurrent: false 
  },
  { 
    name: 'Tectonic Pro', 
    price: '$24', 
    desc: 'For power architects.', 
    features: ['Unlimited Boards', 'Custom Automations', '25GB Monolithic Storage', 'Priority Support', 'Team Delegates (up to 10)'],
    isCurrent: true,
    highlight: true
  },
  { 
    name: 'Monolithic Org', 
    price: 'Custom', 
    desc: 'For global systems.', 
    features: ['SSO & Biometrics', 'Admin Control Node', 'Unlimited Storage', 'Dedicated Support Hub', 'API Full Access'],
    isCurrent: false 
  },
];

export function Billing() {
  const { currentUser, switchPlan, updatePaymentMethod, downloadInvoice, invoices, addNotification } = useStore();
  const [isUpdating, setIsUpdating] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Generate mock invoices if none exist for demo purposes
    if (currentUser && invoices.length === 0) {
      const mockInvoices = [
        { id: 'INV-4421', date: '2026-10-01', amount: '$24.00', status: 'Paid', userId: currentUser.id },
        { id: 'INV-4402', date: '2026-09-01', amount: '$24.00', status: 'Paid', userId: currentUser.id },
        { id: 'INV-4385', date: '2026-08-01', amount: '$24.00', status: 'Paid', userId: currentUser.id },
      ];
      mockInvoices.forEach(inv => {
        addDoc(collection(db, 'invoices'), inv);
      });
    }
  }, [currentUser, invoices.length]);

  const handleSwitchPlan = async (planName: string) => {
    setIsUpdating(planName);
    try {
      await switchPlan(planName);
    } catch (err) {
      console.error(err);
    } finally {
      setIsUpdating(null);
    }
  };

  const currentPlan = currentUser?.subscription?.plan || 'Glacial Individual';

  const handleDownload = (id: string) => {
    addNotification({
      title: 'Data Trail Extraction',
      message: `Generating certificate for ${id}...`,
      type: 'info'
    });
    
    setTimeout(() => {
      downloadInvoice(id);
      addNotification({
        title: 'Download Initialized',
        message: `Protocol ${id} has been transmitted to your local node.`,
        type: 'success'
      });
    }, 1500);
  };

  const handleDownloadComplete = (id: string) => {
    handleDownload(id);
  };

  return (
    <div className="space-y-12 max-w-7xl mx-auto">
      <PaymentMethodModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={updatePaymentMethod}
      />
      <div className="space-y-1">
        <p className="text-xs font-mono font-bold text-glacial-400 uppercase tracking-widest italic">nord_system_os // billing</p>
        <h1 className="text-4xl font-bold tracking-tight text-glacial-900 italic">Financial Protocols</h1>
        <p className="text-glacial-500 font-medium italic">Monitor your subscription energy and invoice trails.</p>
      </div>

      {/* Subscription Cards */}
      <div className="grid lg:grid-cols-3 gap-8">
        {PLANS.map((plan, i) => {
          const isCurrent = plan.name === currentPlan;
          return (
            <motion.div 
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "glass-card p-8 flex flex-col relative overflow-hidden",
                plan.highlight ? "border-glacial-900 ring-2 ring-glacial-900/10 shadow-2xl scale-[1.02]" : "hover:scale-[1.01] transition-transform"
              )}
            >
              {plan.highlight && (
                <div className="absolute top-0 right-0 p-3">
                   <div className="bg-glacial-900 text-white text-[10px] font-bold font-mono px-3 py-1 rounded-full uppercase italic animate-pulse">Master_Plan</div>
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-bold italic tracking-tight text-glacial-900 mb-2">{plan.name}</h3>
                <p className="text-sm font-medium text-glacial-500 italic mb-6">{plan.desc}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold italic tracking-tighter text-glacial-900">{plan.price}</span>
                  {plan.price !== 'Free' && plan.price !== 'Custom' && <span className="text-glacial-400 font-mono text-sm tracking-widest">/mo</span>}
                </div>
              </div>

              <div className="space-y-4 flex-1 mb-10">
                <p className="text-[10px] font-mono font-bold text-glacial-400 uppercase tracking-widest italic mb-2">Enabled Features</p>
                {plan.features.map(feature => (
                  <div key={feature} className="flex items-start gap-3">
                    <div className="mt-1 w-4 h-4 rounded-full bg-glacial-900 flex items-center justify-center flex-shrink-0">
                       <Check className="text-white w-2.5 h-2.5" />
                    </div>
                    <span className="text-sm font-medium text-glacial-600">{feature}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => !isCurrent && handleSwitchPlan(plan.name)}
                disabled={isUpdating === plan.name}
                className={cn(
                  "w-full py-4 rounded-xl font-bold transition-all active:scale-[0.98] shadow-sm flex items-center justify-center gap-2",
                  isCurrent ? "bg-glacial-100 text-glacial-400 cursor-default" : 
                  plan.highlight ? "bg-glacial-900 text-white hover:bg-glacial-800" : "bg-white border border-glacial-200 text-glacial-900 hover:bg-glacial-100"
                )}
              >
                {isUpdating === plan.name ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                {isCurrent ? 'Current Protocol' : 'Switch Plan'}
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Payment & History Section */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Payment Method */}
        <div className="space-y-6">
           <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold italic tracking-tight flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-glacial-900" /> Payment Node
              </h2>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="text-xs font-bold text-glacial-900 hover:underline underline-offset-4"
              >
                Update Method
              </button>
           </div>
           <div className="glass-card p-8 bg-glacial-950 text-white relative group overflow-hidden">
              <div className="absolute top-0 right-0 opacity-10 p-6 group-hover:scale-110 transition-transform">
                 <Zap className="w-48 h-48" />
              </div>
              <div className="relative z-10 space-y-12">
                 <div className="flex justify-between items-start">
                    <div className="italic font-bold tracking-tight opacity-50 uppercase text-xs font-mono">tectonic_card_v1</div>
                    <div className="w-12 h-12 bg-white/10 rounded-xl backdrop-blur-xl flex items-center justify-center border border-white/20">
                       <Snowflake className="text-white w-6 h-6" />
                    </div>
                 </div>
                 
                  <div className="space-y-4">
                    <p className="text-2xl font-mono tracking-[0.2em] font-medium italic text-left">
                      •••• •••• •••• {currentUser?.paymentMethod?.last4 || '4421'}
                    </p>
                    <div className="flex justify-between items-end">
                       <div>
                          <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-1 text-left">Architect</p>
                          <p className="text-base font-bold italic tracking-tight uppercase text-left">{currentUser?.name || 'ERIK JØRGENSEN'}</p>
                       </div>
                       <div>
                          <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-1 text-left">Expiry</p>
                          <p className="text-base font-bold italic tracking-tight">{currentUser?.paymentMethod?.expiry || '10/28'}</p>
                       </div>
                    </div>
                  </div>
              </div>
           </div>
           
           <div className="p-6 bg-amber-50 rounded-2xl border border-amber-100 flex gap-4 items-start italic">
              <div className="p-2 bg-amber-100 rounded-lg text-amber-600">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                 <p className="text-sm font-bold text-amber-800 tracking-tight">Upcoming Protocol Change</p>
                 <p className="text-xs font-medium text-amber-600 leading-relaxed">
                   Your current billing cycle resets on {currentUser?.subscription?.nextBillingDate || '2026-11-01'}. The {currentPlan} engine will be applied automatically.
                 </p>
              </div>
           </div>
        </div>

        {/* Invoice Trail */}
        <div className="space-y-6">
           <h2 className="text-xl font-bold italic tracking-tight flex items-center gap-2">
              <History className="w-5 h-5 text-glacial-900" /> Invoice Trail
           </h2>
           <div className="glass-card overflow-hidden">
              <div className="divide-y divide-glacial-50 min-h-[200px]">
                 {invoices.length > 0 ? invoices.map(tx => (
                   <div key={tx.id} className="p-5 flex items-center justify-between group hover:bg-glacial-50 transition-colors">
                      <div className="flex items-center gap-4">
                         <button 
                           onClick={() => handleDownload(tx.id)}
                           className="p-3 bg-glacial-100 rounded-xl group-hover:bg-white transition-colors"
                         >
                            <Download className="w-4 h-4 text-glacial-400 group-hover:text-glacial-900 transition-colors" />
                         </button>
                         <div className="space-y-0.5">
                            <p className="text-sm font-bold text-glacial-900">{tx.id}</p>
                            <p className="text-xs font-mono font-medium text-glacial-400 italic uppercase">
                              {new Date(tx.date).toLocaleDateString()}
                            </p>
                         </div>
                      </div>
                      <div className="text-right space-y-0.5">
                         <p className="text-sm font-bold text-glacial-900 italic tracking-tight">{tx.amount}</p>
                         <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest flex items-center gap-1 justify-end font-mono">
                            <ShieldCheck className="w-3 h-3" /> {tx.status.toUpperCase()}
                         </p>
                      </div>
                   </div>
                 )) : (
                   <div className="p-12 text-center">
                     <p className="text-sm text-glacial-400 italic font-medium">No financial trails detected in this node.</p>
                   </div>
                 )}
              </div>
              <button className="w-full py-4 bg-glacial-50 text-[10px] font-bold text-glacial-400 uppercase tracking-[0.2em] italic hover:bg-glacial-100 transition-colors">
                View_Complete_Ledger
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
