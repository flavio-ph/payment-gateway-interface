
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    cpf: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API registration
    setTimeout(() => {
      setLoading(false);
      navigate('/login');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-xl space-y-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 mb-6">
            <svg className="w-10 h-10 text-indigo-500" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 12l10 10 10-10L12 2zM4 12l8-8 8 8-8 8-8-8z" />
            </svg>
            <span className="text-3xl font-bold tracking-tighter text-indigo-600 dark:text-indigo-400">Payment Gateway</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Crie sua conta</h2>
          <p className="text-slate-500 dark:text-zinc-400 mt-2">Junte-se ao gateway de pagamentos mais moderno do mercado.</p>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-8 md:p-12 rounded-[40px] shadow-xl border border-slate-100 dark:border-zinc-800">
          <form onSubmit={handleRegister} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Nome Completo</label>
              <input
                required
                type="text"
                placeholder="Como quer ser chamado?"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-zinc-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">CPF</label>
              <input
                required
                type="text"
                placeholder="000.000.000-00"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-zinc-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                value={formData.cpf}
                onChange={e => setFormData({...formData, cpf: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">E-mail</label>
              <input
                required
                type="email"
                placeholder="voce@exemplo.com"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-zinc-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Senha</label>
              <input
                required
                type="password"
                placeholder="Mínimo 6 caracteres"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-zinc-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Confirmar Senha</label>
              <input
                required
                type="password"
                placeholder="Repita sua senha"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-zinc-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                value={formData.confirmPassword}
                onChange={e => setFormData({...formData, confirmPassword: e.target.value})}
              />
            </div>
            <div className="md:col-span-2 pt-4">
              <button
                disabled={loading}
                className={`w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl text-sm shadow-lg shadow-indigo-500/20 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 ${loading ? 'opacity-70' : ''}`}
              >
                {loading ? (
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : 'Finalizar Cadastro'}
              </button>
            </div>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-slate-500 dark:text-zinc-500">
              Já tem uma conta?{' '}
              <Link to="/login" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">
                Faça login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
