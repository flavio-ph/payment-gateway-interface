
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User, token: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      const mockUser: User = {
        id: 'user-123',
        name: 'Anderson Cruz',
        email: 'anderson@example.com',
        cpf: '123.456.789-00',
        balance: 2450.75
      };
      onLogin(mockUser, 'fake-jwt-token');
      navigate('/');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 mb-6">
            <svg className="w-10 h-10 text-indigo-500" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 12l10 10 10-10L12 2zM4 12l8-8 8 8-8 8-8-8z" />
            </svg>
            <span className="text-3xl font-bold tracking-tighter text-indigo-600 dark:text-indigo-400">Payment Gateway</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Bem-vindo de volta</h2>
          <p className="text-slate-500 dark:text-zinc-400 mt-2">Entre com sua conta para gerenciar seus pagamentos.</p>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-zinc-800">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">E-mail ou CPF</label>
              <input
                required
                type="text"
                placeholder="Seu e-mail ou CPF"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-zinc-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                value={identifier}
                onChange={e => setIdentifier(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Senha</label>
              <input
                required
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-zinc-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
            <button
              disabled={loading}
              className={`w-full py-4 bg-indigo-600 text-white font-bold rounded-xl text-sm shadow-lg shadow-indigo-500/20 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 ${loading ? 'opacity-70' : ''}`}
            >
              {loading ? (
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : 'Entrar na conta'}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-100 dark:border-zinc-800 text-center">
            <p className="text-sm text-slate-500 dark:text-zinc-500">
              Não tem uma conta?{' '}
              <Link to="/register" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">
                Cadastre-se agora
              </Link>
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 dark:text-zinc-600">
          © 2024 Nimble Soluções em Banking e Meios de Pagamento Ltda.
        </p>
      </div>
    </div>
  );
};

export default Login;
