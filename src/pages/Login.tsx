import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn } from 'lucide-react';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const success = await login(email, password);

    if (success) {
      navigate('/dashboard');
    } else {
      setError('Invalid email or password');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 dark:from-gray-900 dark:via-purple-900 dark:to-pink-900 px-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-white/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-purple-400/20 rounded-full blur-3xl top-1/2 right-0 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-pink-400/20 rounded-full blur-3xl bottom-0 left-1/2 animate-pulse"></div>
      </div>
      
      <div className="max-w-md w-full space-y-8 relative z-10">
        <div className="text-center">
          <div className="inline-block bg-white/20 backdrop-blur-lg p-4 rounded-3xl mb-6 shadow-2xl">
            <img 
              src="/FFFFFF-1.png" 
              alt="Slooze Logo" 
              className="h-20 w-auto drop-shadow-2xl"
            />
          </div>
          <h2 className="text-4xl font-extrabold text-white mb-2">
            Welcome Back! ✨
          </h2>
          <p className="text-lg font-medium text-white/90">
            Commodities Management System
          </p>
          <p className="mt-2 text-sm text-white/70">
            Sign in to access your dashboard
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 space-y-6 border border-white/20">
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="manager@slooze.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl text-base font-bold text-white bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 hover:from-purple-700 hover:via-pink-700 hover:to-blue-700 focus:outline-none focus:ring-4 focus:ring-purple-300 dark:focus:ring-purple-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              <LogIn size={20} />
              {loading ? '✨ Signing in...' : '🚀 Sign In Now'}
            </button>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-2">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-600 to-transparent"></div>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">DEMO ACCOUNTS</p>
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-600 to-transparent"></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 p-4 rounded-2xl border border-purple-200 dark:border-purple-800">
                  <p className="text-xs font-bold text-purple-600 dark:text-purple-400 mb-2">👨‍💼 MANAGER</p>
                  <p className="text-xs text-gray-700 dark:text-gray-300 font-mono break-all">manager@slooze.com</p>
                  <p className="text-xs text-gray-700 dark:text-gray-300 font-mono">manager123</p>
                </div>
                <div className="bg-gradient-to-br from-pink-50 to-orange-50 dark:from-gray-800 dark:to-gray-700 p-4 rounded-2xl border border-pink-200 dark:border-pink-800">
                  <p className="text-xs font-bold text-pink-600 dark:text-pink-400 mb-2">👤 KEEPER</p>
                  <p className="text-xs text-gray-700 dark:text-gray-300 font-mono break-all">keeper@slooze.com</p>
                  <p className="text-xs text-gray-700 dark:text-gray-300 font-mono">keeper123</p>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
