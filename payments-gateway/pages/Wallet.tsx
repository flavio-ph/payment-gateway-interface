
import React, { useState } from 'react';
import { User } from '../types';

interface WalletProps {
  user: User;
}

const Wallet: React.FC<WalletProps> = ({ user }) => {
  const [depositAmount, setDepositAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleDeposit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call to authorizer
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setDepositAmount('');
      setTimeout(() => setSuccess(false), 5000);
    }, 2000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in slide-in-from-bottom duration-500">
      <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl p-8 shadow-sm">
        <div className="flex items-center gap-4 mb-8">
           <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center text-indigo-600">
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
           </div>
           <div>
             <h2 className="text-xl font-bold text-slate-900 dark:text-white">Depositar Saldo</h2>
             <p className="text-sm text-slate-500">Adicione fundos à sua conta de forma rápida.</p>
           </div>
        </div>

        <form onSubmit={handleDeposit} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-500 uppercase">Valor do Depósito</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">R$</span>
              <input
                required
                type="number"
                step="0.01"
                min="1"
                placeholder="0,00"
                value={depositAmount}
                onChange={e => setDepositAmount(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-zinc-800 border-none rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
              />
            </div>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-zinc-800 rounded-2xl border border-slate-200 dark:border-zinc-700">
            <div className="flex items-start gap-3">
              <input type="checkbox" required className="mt-1 w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500" />
              <p className="text-xs text-slate-500 leading-relaxed">
                Ao prosseguir, você concorda que esta operação passará por um autorizador externo para validação imediata.
              </p>
            </div>
          </div>

          <button
            disabled={loading}
            className={`w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl text-base shadow-lg shadow-indigo-500/20 transition-all flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-indigo-700 hover:-translate-y-0.5'}`}
          >
            {loading ? (
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : 'Confirmar Depósito'}
          </button>
        </form>

        {success && (
          <div className="mt-6 p-4 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-2xl border border-emerald-100 dark:border-emerald-900/30 text-sm font-bold flex items-center gap-2 animate-in fade-in slide-in-from-top-4">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" /></svg>
             Depósito realizado com sucesso! Seu saldo será atualizado.
          </div>
        )}
      </div>

      <div className="bg-slate-50 dark:bg-zinc-900/50 rounded-3xl p-8 border-2 border-dashed border-slate-200 dark:border-zinc-800 text-center">
        <h3 className="font-bold text-slate-900 dark:text-white mb-2">Pagamento por Cartão de Crédito</h3>
        <p className="text-sm text-slate-500 mb-6">Em breve: integre seu cartão para pagar cobranças diretamente sem precisar de saldo em conta.</p>
        <div className="flex justify-center gap-4 grayscale opacity-40">
           <div className="w-12 h-8 bg-slate-200 rounded"></div>
           <div className="w-12 h-8 bg-slate-200 rounded"></div>
           <div className="w-12 h-8 bg-slate-200 rounded"></div>
        </div>
      </div>
    </div>
  );
};

export default Wallet;
