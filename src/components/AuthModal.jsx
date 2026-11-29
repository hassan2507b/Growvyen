import React, { useState, useEffect } from 'react';
import { X, Lock, Mail, User, Phone, ShieldCheck, ArrowRight, Eye, EyeOff, Loader2 } from 'lucide-react';
import { loginAdmin, loginClient } from '../lib/api';

export default function AuthModal({
  isOpen,
  initialTab = 'client',
  onClose,
  onAuthSuccess,
  onShowToast,
}) {
  const [tab, setTab] = useState(initialTab);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
      setError('');
      setPassword('');
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (tab === 'admin') {
        const res = await loginAdmin({ email, password });
        if (onShowToast) onShowToast('Welcome back, Admin! Opening Admin Panel.', 'success');
        onAuthSuccess(res.user);
      } else {
        const res = await loginClient({ email, name, phone });
        if (onShowToast) onShowToast(`Signed in as ${res.user.email}`, 'success');
        onAuthSuccess(res.user);
      }
    } catch (err) {
      if (err.data?.requiresAdminPassword) {
        setTab('admin');
      }
      setError(err.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="fixed inset-0 -z-10" onClick={onClose} />

      <div className="relative w-full max-w-md rounded-2xl bg-gradient-to-b from-[#141520] to-[#0a0b10] border border-[#f5a623]/40 p-6 sm:p-7 shadow-[0_25px_70px_rgba(0,0,0,0.95)]">
        <button
          onClick={onClose}
          aria-label="Close login modal"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-[#f5a623] hover:text-black flex items-center justify-center text-neutral-300 transition-all cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="mb-5">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#f5a623]/15 border border-[#f5a623]/30 text-[#f5a623] text-[11px] font-semibold mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{tab === 'admin' ? 'Restricted Admin Access' : 'Client Portal Access'}</span>
          </div>
          <h2 className="font-heading font-black text-2xl text-white">
            {tab === 'admin' ? (
              <>
                Admin <span className="text-[#f5a623]">Panel Login</span>
              </>
            ) : (
              <>
                Client <span className="text-[#f5a623]">Email Login</span>
              </>
            )}
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            {tab === 'admin'
              ? 'Sign in with your fixed admin email and password to manage requests & clients.'
              : 'Sign in with your email to submit project requests and track progress.'}
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-black/40 border border-white/10 mb-5">
          <button
            type="button"
            onClick={() => {
              setTab('client');
              setError('');
            }}
            className={`py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              tab === 'client'
                ? 'bg-[#f5a623] text-black shadow-[0_0_15px_rgba(245,166,35,0.35)]'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Client Login
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('admin');
              setError('');
            }}
            className={`py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              tab === 'admin'
                ? 'bg-[#f5a623] text-black shadow-[0_0_15px_rgba(245,166,35,0.35)]'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Admin Login
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
          <div>
            <label className="block text-[11px] font-medium text-neutral-400 mb-1">
              {tab === 'admin' ? 'Admin Email' : 'Your Email Address'}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#f5a623] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={tab === 'admin' ? 'Enter admin email' : 'you@example.com'}
                className="w-full bg-[#161722] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#f5a623] transition-all"
              />
            </div>
          </div>

          {tab === 'client' ? (
            <>
              <div>
                <label className="block text-[11px] font-medium text-neutral-400 mb-1">
                  Your Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#f5a623] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ali Raza"
                    className="w-full bg-[#161722] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#f5a623] transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-neutral-400 mb-1">
                  WhatsApp / Phone <span className="text-neutral-500">(Optional)</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#f5a623] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+92 300 0000000"
                    className="w-full bg-[#161722] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#f5a623] transition-all"
                  />
                </div>
              </div>
            </>
          ) : (
            <div>
              <label className="block text-[11px] font-medium text-neutral-400 mb-1">
                Admin Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#f5a623] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter fixed admin password"
                  className="w-full bg-[#161722] border border-white/10 rounded-xl pl-10 pr-10 py-2.5 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#f5a623] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 flex items-center justify-center gap-2 bg-[#f5a623] hover:bg-[#ffb830] disabled:opacity-60 text-black font-bold text-xs sm:text-sm py-3 rounded-xl transition-all shadow-[0_0_25px_rgba(245,166,35,0.35)] cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Verifying...</span>
              </>
            ) : (
              <>
                <span>{tab === 'admin' ? 'Open Admin Panel' : 'Login with Email'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
