
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Charges from './pages/Charges';
import Wallet from './pages/Wallet';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { AuthState, User } from './types';


interface ProtectedRouteProps {
  children: React.ReactNode;
  isAuthenticated: boolean;
  logout: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  user: User | null;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  isAuthenticated, 
  logout, 
  theme, 
  toggleTheme, 
  user 
}) => {
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-zinc-950">
      <Sidebar onLogout={logout} />
      <div className="flex-1 flex flex-col min-w-0">
        <Header theme={theme} onToggleTheme={toggleTheme} user={user} />
        <main className="p-4 md:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    return (saved as 'light' | 'dark') || 'dark';
  });

  const [auth, setAuth] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const login = (user: User, token: string) => {
    setAuth({ user, token, isAuthenticated: true });
  };

  const logout = () => {
    setAuth({ user: null, token: null, isAuthenticated: false });
  };

  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={<Login onLogin={login} />} />
        <Route path="/register" element={<Register />} />
        {/* Fixed error: ProtectedRoute moved outside and explicitly passed props to resolve children type missing error */}
        <Route 
          path="/" 
          element={
            <ProtectedRoute 
              isAuthenticated={auth.isAuthenticated} 
              logout={logout} 
              theme={theme} 
              toggleTheme={toggleTheme} 
              user={auth.user}
            >
              <Dashboard user={auth.user!} />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/charges" 
          element={
            <ProtectedRoute 
              isAuthenticated={auth.isAuthenticated} 
              logout={logout} 
              theme={theme} 
              toggleTheme={toggleTheme} 
              user={auth.user}
            >
              <Charges user={auth.user!} />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/wallet" 
          element={
            <ProtectedRoute 
              isAuthenticated={auth.isAuthenticated} 
              logout={logout} 
              theme={theme} 
              toggleTheme={toggleTheme} 
              user={auth.user}
            >
              <Wallet user={auth.user!} />
            </ProtectedRoute>
          } 
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
