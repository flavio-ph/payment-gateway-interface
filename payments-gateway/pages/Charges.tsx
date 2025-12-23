
import React, { useState } from 'react';
import { User, Charge, ChargeStatus } from '../types';

interface ChargesProps {
  user: User;
}

const Charges: React.FC<ChargesProps> = ({ user }) => {
  const [view, setView] = useState<'received' | 'sent'>('received');
  const [showCreateModal, setShowCreateModal] = useState(false);
  
  // Mock data - would come from backend
  const [charges, setCharges] = useState<Charge[]>([
    {
      id: '1',
      originatorId: 'other-user',
      originatorName: 'João Silva',
      recipientId: user.id,
      recipientCpf: user.cpf,
      amount: 150.00,
      description: 'Aluguel Equipamento',
      status: ChargeStatus.PENDING,
      createdAt: new Date().toISOString()
    }
  ]);

  const [newCharge, setNewCharge] = useState({
    recipientCpf: '',
    amount: '',
    description: ''
  });

  const handleCreateCharge = (e: React.FormEvent) => {
    e.preventDefault();
    const mockNew: Charge = {
      id: Math.random().toString(),
      originatorId: user.id,
      originatorName: user.name,
      recipientId: 'recipient-id',
      recipientCpf: newCharge.recipientCpf,
      amount: parseFloat(newCharge.amount),
      description: newCharge.description,
      status: ChargeStatus.PENDING,
      createdAt: new Date().toISOString()
    };
    setCharges([mockNew, ...charges]);
    setShowCreateModal(false);
    setNewCharge({ recipientCpf: '', amount: '', description: '' });
  };

  const filteredCharges = charges.filter(c => 
    view === 'sent' ? c.originatorId === user.id : c.recipientId === user.id
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Gestão de Cobranças</h2>
          <p className="text-sm text-slate-500 dark:text-zinc-400">Acompanhe e crie cobranças facilmente.</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-500/20"
        >
          Nova Cobrança
        </button>
      </div>

      <div className="flex bg-slate-100 dark:bg-zinc-800 p-1 rounded-2xl w-fit">
        <button
          onClick={() => setView('received')}
          className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${view === 'received' ? 'bg-white dark:bg-zinc-700 text-indigo-600 dark:text-white shadow-sm' : 'text-slate-500 dark:text-zinc-400'}`}
        >
          Recebidas
        </button>
        <button
          onClick={() => setView('sent')}
          className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${view === 'sent' ? 'bg-white dark:bg-zinc-700 text-indigo-600 dark:text-white shadow-sm' : 'text-slate-500 dark:text-zinc-400'}`}
        >
          Enviadas
        </button>
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-zinc-800/50 border-b border-slate-200 dark:border-zinc-800">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">{view === 'sent' ? 'Destinatário' : 'Origem'}</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Descrição</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Data</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Valor</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
              {filteredCharges.length > 0 ? filteredCharges.map((charge) => (
                <tr key={charge.id} className="hover:bg-slate-50/50 dark:hover:bg-zinc-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-slate-900 dark:text-zinc-200">
                      {view === 'sent' ? charge.recipientCpf : charge.originatorName}
                    </p>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 dark:text-zinc-400">{charge.description || '-'}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{new Date(charge.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-900 dark:text-white">R$ {charge.amount.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      charge.status === ChargeStatus.PAID ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                      charge.status === ChargeStatus.PENDING ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                      'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                      {charge.status === ChargeStatus.PAID ? 'Paga' : charge.status === ChargeStatus.PENDING ? 'Pendente' : 'Cancelada'}
                    </span>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500">Nenhuma cobrança encontrada.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Simple Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 w-full max-w-md shadow-2xl border border-slate-200 dark:border-zinc-800">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Criar Nova Cobrança</h3>
            <form onSubmit={handleCreateCharge} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">CPF do Destinatário</label>
                <input
                  required
                  type="text"
                  placeholder="000.000.000-00"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-zinc-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                  value={newCharge.recipientCpf}
                  onChange={e => setNewCharge({...newCharge, recipientCpf: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Valor (R$)</label>
                <input
                  required
                  type="number"
                  step="0.01"
                  placeholder="0,00"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-zinc-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                  value={newCharge.amount}
                  onChange={e => setNewCharge({...newCharge, amount: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Descrição (Opcional)</label>
                <textarea
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-zinc-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                  rows={3}
                  placeholder="Ex: Pagamento referente ao serviço X"
                  value={newCharge.description}
                  onChange={e => setNewCharge({...newCharge, description: e.target.value})}
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 py-3 bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400 font-bold rounded-xl text-sm hover:bg-slate-200 dark:hover:bg-zinc-700 transition-all"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-indigo-600 text-white font-bold rounded-xl text-sm hover:bg-indigo-700 shadow-lg shadow-indigo-500/20 transition-all"
                >
                  Gerar Cobrança
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Charges;
