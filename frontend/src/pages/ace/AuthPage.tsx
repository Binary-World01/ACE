import React, { useState } from 'react';
import { LogIn, ShieldCheck, UserPlus } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface AuthPageProps {
  onSuccess: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onSuccess }) => {
  const { signIn, signUp, isConfigured, user } = useAuth();
  const [tab, setTab] = useState<'signin' | 'signup'>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);
    try {
      if (tab === 'signin') {
        await signIn(email.trim(), password);
        onSuccess();
      } else {
        const res = await signUp(email.trim(), password, fullName.trim() || 'Student');
        if (res.needsEmailConfirmation) {
          setInfo(
            'Account created! Check your email to confirm, or disable "Confirm email" in Supabase Auth → Providers → Email for instant login.'
          );
        } else {
          onSuccess();
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-8">
      <div className="doom-card bifrost-border rounded-3xl p-6 md:p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-[10px] font-mono uppercase tracking-[0.2em] text-emerald-300">
            <ShieldCheck className="w-3.5 h-3.5" /> Supabase Auth
          </div>
          <h1 className="font-[var(--font-display)] text-2xl font-bold text-white">
            {tab === 'signin' ? 'Student Sign In' : 'Create Student Account'}
          </h1>
          <p className="text-xs text-[#8F9E97]">
            Sign in to unlock Live Library, Learning Space, Knowledge Graph, AI Tutor &amp; Assessments.
          </p>
        </div>

        {!isConfigured && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/40 text-xs text-red-200">
            Supabase URL or Anon Key is missing in <code>frontend/.env</code>.
          </div>
        )}

        {user && (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/40 text-xs text-emerald-200">
            Already signed in as <strong>{user.email}</strong>.
          </div>
        )}

        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-black border border-white/10">
          <button
            type="button"
            onClick={() => {
              setTab('signin');
              setError(null);
              setInfo(null);
            }}
            className={`py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition ${
              tab === 'signin'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                : 'text-[#8F9E97] hover:text-white'
            }`}
          >
            <LogIn className="w-3.5 h-3.5" /> Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('signup');
              setError(null);
              setInfo(null);
            }}
            className={`py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition ${
              tab === 'signup'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                : 'text-[#8F9E97] hover:text-white'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" /> Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {tab === 'signup' && (
            <div>
              <label className="text-[11px] font-mono text-[#8F9E97] block mb-1">Full Name</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Parth Sharma"
                className="w-full rounded-xl bg-black border border-white/15 focus:border-emerald-400/60 px-3.5 py-2.5 text-sm text-white outline-none"
              />
            </div>
          )}

          <div>
            <label className="text-[11px] font-mono text-[#8F9E97] block mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@example.com"
              className="w-full rounded-xl bg-black border border-white/15 focus:border-emerald-400/60 px-3.5 py-2.5 text-sm text-white outline-none"
            />
          </div>

          <div>
            <label className="text-[11px] font-mono text-[#8F9E97] block mb-1">Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl bg-black border border-white/15 focus:border-emerald-400/60 px-3.5 py-2.5 text-sm text-white outline-none"
            />
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/40 text-xs text-red-200">
              {error}
            </div>
          )}
          {info && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/40 text-xs text-emerald-200">
              {info}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !isConfigured}
            className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-[#05120D] font-bold text-sm transition cursor-pointer"
          >
            {loading
              ? 'Authenticating...'
              : tab === 'signin'
              ? 'Sign In with Supabase'
              : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
};
