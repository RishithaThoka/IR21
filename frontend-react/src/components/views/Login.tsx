import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { KeyRound, User, AlertCircle } from 'lucide-react';
import { MobileumLogo } from '../common/MobileumLogo';

export const Login: React.FC = () => {
  const { login, setActiveTab } = useStore();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const success = await login(username, password);
      if (!success) {
        setError('Invalid credentials. Please try again.');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during authentication.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F6FA] dark:bg-[#0B131E] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background soft gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#1769AA]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#43C6DB]/10 blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-2xl p-8 shadow-xl relative z-10 space-y-7 animate-in fade-in zoom-in-95 duration-300">

        {/* Brand Header */}
        <div className="text-center space-y-3">
          <div className="mx-auto w-12 h-12 rounded-xl bg-[#EFF8FC] dark:bg-[#172437] border border-[#DCEAF2] dark:border-[#1F334A] p-2.5 shadow-sm flex items-center justify-center">
            <MobileumLogo className="w-full h-full" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#142D43] dark:text-[#F0F6FA] block">
              MOBILEUM PORTAL
            </h1>
            <p className="text-[10px] text-[#1769AA] dark:text-[#43C6DB] font-mono tracking-wider">
              ROAMING AUTOMATION CONTROL CENTER
            </p>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3.5 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/40 rounded-xl flex items-center space-x-3 text-xs text-[#D9535D] animate-pulse">
              <AlertCircle className="w-4 h-4 shrink-0 text-[#D9535D]" />
              <span className="font-medium">{error}</span>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-[11px] font-medium text-[#4A657A] dark:text-[#8EA4B8] block">
              Username
            </label>
            <div className="relative">
              <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#63798B] dark:text-[#8EA4B8]" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-9 pr-4 py-2.5 bg-[#EFF8FC]/50 dark:bg-[#0B131E] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl text-xs text-[#142D43] dark:text-[#F0F6FA] placeholder-[#8EA4B8] focus:outline-none focus:border-[#1769AA] focus:ring-1 focus:ring-[#1769AA] transition-all font-mono"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-medium text-[#4A657A] dark:text-[#8EA4B8] block">
              Password
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#63798B] dark:text-[#8EA4B8]" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-4 py-2.5 bg-[#EFF8FC]/50 dark:bg-[#0B131E] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl text-xs text-[#142D43] dark:text-[#F0F6FA] placeholder-[#8EA4B8] focus:outline-none focus:border-[#1769AA] focus:ring-1 focus:ring-[#1769AA] transition-all font-mono"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-[#1769AA] hover:bg-[#13568c] text-white rounded-xl text-xs font-semibold shadow-sm transition-all flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <KeyRound className="w-4 h-4" />
                <span>Verify Credentials & Enter</span>
              </>
            )}
          </button>
        </form>

        <div className="text-center pt-2 flex flex-col items-center space-y-2 border-t border-[#DCEAF2] dark:border-[#1F334A]">
          <p className="text-[10px] text-[#63798B] dark:text-[#8EA4B8] font-mono">
            Secure Admin Access Gate • Session v14.2-GSMA
          </p>
          <button
            type="button"
            onClick={() => setActiveTab('landing')}
            className="text-[11px] text-[#1769AA] dark:text-[#43C6DB] hover:underline font-medium transition-colors"
          >
            ← Back to Home
          </button>
        </div>

      </div>
    </div>
  );
};
