
import React from 'react';
import { User } from '../types';
import { Link } from 'react-router-dom';

interface DashboardProps {
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Balance Card */}
        <div className="md:col-span-2 purple-gradient p-8 rounded-3xl text-white shadow-xl shadow-indigo-500/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-20 transform group-hover:scale-110 transition-transform">
            <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
            </svg>
          </div>
          <p className="text-indigo-100 font-medium mb-1 uppercase tracking-wider text-xs">Saldo disponível</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-8">R$ {user.balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h2>
          <div className="flex gap-4">
            <Link to="/wallet" className="px-6 py-2.5 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-xl font-semibold text-sm transition-all">
              Depositar
            </Link>
            <Link to="/charges" className="px-6 py-2.5 bg-white text-indigo-600 hover:bg-indigo-50 rounded-xl font-semibold text-sm transition-all">
              Criar Cobrança
            </Link>
          </div>
        </div>

        {/* Info Card */}
        <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-8 rounded-3xl shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Suas Informações</h3>
          <div className="space-y-4">
            <div>
              <p className="text-xs text-slate-500 dark:text-zinc-500 font-medium mb-1">CPF</p>
              <p className="text-sm font-semibold dark:text-zinc-300">{user.cpf}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-zinc-500 font-medium mb-1">E-MAIL</p>
              <p className="text-sm font-semibold dark:text-zinc-300">{user.email}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-900 dark:text-white">Transações Recentes</h3>
            <Link to="/charges" className="text-indigo-500 text-xs font-semibold hover:underline">Ver todas</Link>
          </div>
          <div className="space-y-4">
             {/* Simple Placeholder List */}
             {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-zinc-800/50 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">Pagamento Recebido</p>
                      <p className="text-xs text-slate-500">Hoje às 14:3{i}</p>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-emerald-600">+ R$ 150,00</p>
                </div>
             ))}
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl p-6">
          <h3 className="font-bold text-slate-900 dark:text-white mb-6">Sugestões de Segurança</h3>
          <div className="space-y-4">
            <div className="p-4 border border-indigo-100 dark:border-indigo-900/30 bg-indigo-50/30 dark:bg-indigo-900/10 rounded-2xl flex gap-4">
              <div className="p-2 bg-indigo-500 rounded-lg text-white self-start">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">Ative a Verificação em Duas Etapas</p>
                <p className="text-xs text-slate-500 dark:text-zinc-500 mt-1">Proteja sua conta com uma camada extra de segurança ao realizar pagamentos sensíveis.</p>
              </div>
            </div>
            <div className="p-4 border border-amber-100 dark:border-amber-900/30 bg-amber-50/30 dark:bg-amber-900/10 rounded-2xl flex gap-4">
               <div className="p-2 bg-amber-500 rounded-lg text-white self-start">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">Verifique os Destinatários</p>
                <p className="text-xs text-slate-500 dark:text-zinc-500 mt-1">Sempre confira o CPF antes de confirmar o envio de qualquer cobrança ou pagamento direto.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
