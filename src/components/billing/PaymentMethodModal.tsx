import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, ShieldCheck, Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';

interface PaymentMethodModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (card: { last4: string; brand: string; expiry: string }) => Promise<void>;
}

export function PaymentMethodModal({ isOpen, onClose, onSave }: PaymentMethodModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    number: '',
    expiry: '',
    cvc: '',
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Simulate validation and processing
    setTimeout(async () => {
      const last4 = formData.number.slice(-4) || '4421';
      // Basic heuristic for card brand
      const brand = formData.number.startsWith('4') ? 'Visa' : 'Mastercard';
      
      await onSave({
        last4,
        brand,
        expiry: formData.expiry
      });
      setIsSaving(false);
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-glacial-950/40 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-[101] p-6"
          >
            <div className="glass-card p-8 bg-white shadow-2xl space-y-8">
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <h2 className="text-xl font-bold italic tracking-tight text-glacial-900">Update Payment Node</h2>
                  <p className="text-xs font-medium text-glacial-400 italic">Secure Protocol Verification</p>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 hover:bg-glacial-50 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-glacial-400" />
                </button>
              </div>

              <div className="bg-glacial-950 rounded-2xl p-6 text-white aspect-[1.6/1] flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-20">
                  <CreditCard className="w-12 h-12" />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/40">Architect Card</p>
                  <p className="text-sm font-bold tracking-tight italic">{formData.name || 'DELEGATE_NAME'}</p>
                </div>
                <div className="space-y-4">
                  <p className="text-2xl font-mono tracking-[0.2em] italic">
                    {formData.number ? formData.number.replace(/(\d{4})/g, '$1 ').trim() : '•••• •••• •••• ••••'}
                  </p>
                  <div className="flex justify-between items-end">
                    <p className="text-sm font-mono text-white/60">{formData.expiry || 'MM/YY'}</p>
                    <ShieldCheck className="w-6 h-6 text-white/20" />
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-glacial-400 uppercase tracking-widest font-mono">Cardholder Name</label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-glacial-50 border border-glacial-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-glacial-900/5 focus:border-glacial-900 transition-all outline-none"
                      placeholder="ERIK JØRGENSEN"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-glacial-400 uppercase tracking-widest font-mono">Card Number</label>
                    <input
                      required
                      type="text"
                      maxLength={16}
                      value={formData.number}
                      onChange={e => setFormData({ ...formData, number: e.target.value.replace(/\D/g, '') })}
                      className="w-full bg-glacial-50 border border-glacial-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-glacial-900/5 focus:border-glacial-900 transition-all outline-none"
                      placeholder="0000 0000 0000 0000"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-glacial-400 uppercase tracking-widest font-mono">Expiry</label>
                      <input
                        required
                        type="text"
                        maxLength={5}
                        value={formData.expiry}
                        onChange={e => setFormData({ ...formData, expiry: e.target.value })}
                        className="w-full bg-glacial-50 border border-glacial-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-glacial-900/5 focus:border-glacial-900 transition-all outline-none"
                        placeholder="MM/YY"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-glacial-400 uppercase tracking-widest font-mono">CVC</label>
                      <input
                        required
                        type="password"
                        maxLength={3}
                        value={formData.cvc}
                        onChange={e => setFormData({ ...formData, cvc: e.target.value.replace(/\D/g, '') })}
                        className="w-full bg-glacial-50 border border-glacial-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-glacial-900/5 focus:border-glacial-900 transition-all outline-none"
                        placeholder="•••"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 py-4 text-sm font-bold text-glacial-500 hover:bg-glacial-50 rounded-xl transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    disabled={isSaving}
                    type="submit"
                    className="flex-1 py-4 bg-glacial-900 text-white rounded-xl text-sm font-bold shadow-xl shadow-glacial-900/10 hover:bg-glacial-800 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                  >
                    {isSaving ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      'Apply Protocol'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
