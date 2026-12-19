import React from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  FolderOpen,
  GraduationCap,
  Layers,
  LayoutDashboard,
  LogIn,
  LogOut,
  MessageSquare,
  Network,
  PenTool,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import { useProofLoop } from '../../contexts/ProofLoopContext';
import { useAuth } from '../../contexts/AuthContext';

export type AceRoute =
  | 'hub'
  | 'proofloop'
  | 'vault'
  | 'studio'
  | 'learning-stats'
  | 'revision-stats'
  | 'library'
  | 'learning-space'
  | 'knowledge-network'
  | 'tutor'
  | 'assessments'
  | 'diagrams'
  | 'auth';

interface AceShellProps {
  activeRoute: AceRoute;
  onNavigate: (route: AceRoute) => void;
  children: React.ReactNode;
}

const UNIFIED_NAV_ITEMS: { id: AceRoute; label: string; tag: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'hub', label: 'Command Hub', tag: 'HOME', icon: LayoutDashboard },
  { id: 'proofloop', label: 'ProofLoop', tag: 'CORE', icon: Sparkles },
  { id: 'library', label: 'Document Library', tag: '7-LAYER', icon: FolderOpen },
  { id: 'studio', label: 'Study Studio', tag: '4-IN-1', icon: Layers },
  { id: 'knowledge-network', label: 'Knowledge Graph', tag: 'AI', icon: Network },
  { id: 'tutor', label: 'AI Tutor', tag: 'LIVE', icon: MessageSquare },
  { id: 'diagrams', label: 'Diagram Practice', tag: 'LAB', icon: PenTool },
  { id: 'learning-stats', label: 'Learning Evidence', tag: 'MASTERY', icon: Brain },
  { id: 'revision-stats', label: 'Exam Performance', tag: 'MARKS', icon: Trophy },
];

export const AceShell: React.FC<AceShellProps> = ({ activeRoute, onNavigate, children }) => {
  const { mode, setMode, backendStatus, backendError } = useProofLoop();
  const { user, signOut } = useAuth();
  const isLearning = mode === 'learning';

  return (
    <div className="min-h-screen flex flex-col lg:flex-row doom-grid-bg relative">
      {/* Ambient top Bifrost shimmer bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none"
        style={{
          background: isLearning
            ? 'linear-gradient(90deg, transparent, #10b981, #38bdf8, #10b981, transparent)'
            : 'linear-gradient(90deg, transparent, #e5b85c, #f97316, #e5b85c, transparent)',
        }}
      />

      {/* Sidebar */}
      <aside className="lg:w-72 w-full lg:min-h-screen doom-glass border-b lg:border-b-0 lg:border-r border-emerald-500/15 flex flex-col shrink-0 z-30">
        {/* Brand Header — Seamless Avengers-style ACE Logo (no duplicate text) */}
        <div className="px-5 pt-5 pb-4 flex flex-col items-center border-b border-white/[0.06]">
          <button
            onClick={() => onNavigate('hub')}
            className="w-full flex items-center justify-center cursor-pointer group"
            aria-label="ACE Home"
          >
            <img
              src="/ace-logo.jpg"
              alt="ACE"
              className="w-44 h-20 object-contain transition-opacity duration-300 group-hover:opacity-90"
            />
          </button>
          <div className="text-[10px] font-mono uppercase tracking-[0.28em] text-emerald-400/80 -mt-1">
            Team Doom · V1.0
          </div>
        </div>

        {/* Bifrost Mode Toggle (Persistent) */}
        <div className="p-4">
          <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#8F9E97] mb-2 px-1">
            ProofLoop Mode Switch
          </div>
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-black/60 border border-white/10 bifrost-border">
            <button
              onClick={() => setMode('learning')}
              className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                isLearning
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/50 shadow-[0_0_16px_-4px_rgba(16,185,129,0.55)]'
                  : 'text-[#8F9E97] hover:text-white'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              Learn
            </button>
            <button
              onClick={() => setMode('revision')}
              className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                !isLearning
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-400/50 shadow-[0_0_16px_-4px_rgba(229,184,92,0.55)]'
                  : 'text-[#8F9E97] hover:text-white'
              }`}
            >
              <Target className="w-3.5 h-3.5" />
              Revision
            </button>
          </div>
          <p className="text-[11px] text-[#8F9E97] mt-2 px-1 leading-relaxed">
            {isLearning
              ? 'Emerald Protocol: Step-by-step mastery, optional Explain-Back, untimed tests.'
              : 'Odinforce Protocol: Exam weightage, rubric marking, timed mock papers.'}
          </p>
        </div>

        {/* Unified Navigation */}
        <nav className="flex-1 px-3 pb-4 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">
          {UNIFIED_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeRoute === item.id;
            const activeClasses = isLearning
              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40'
              : 'bg-amber-500/15 text-amber-300 border-amber-400/40';

            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`group flex items-center justify-between gap-2.5 px-3.5 py-2 rounded-xl border text-left transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? activeClasses
                    : 'border-transparent text-[#A8B6AF] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <span className="flex items-center gap-2.5 text-sm font-medium">
                  <Icon className="w-4 h-4 shrink-0" />
                  {item.label}
                </span>
                <span
                  className={`hidden lg:inline-block text-[9px] font-mono px-1.5 py-0.5 rounded border ${
                    active
                      ? isLearning
                        ? 'border-emerald-400/40 text-emerald-300'
                        : 'border-amber-400/40 text-amber-300'
                      : 'border-white/10 text-[#6F7E77]'
                  }`}
                >
                  {item.tag}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Account & Security Seal */}
        <div className="hidden lg:block p-4 border-t border-white/5 space-y-2.5">
          {user ? (
            <div className="rounded-xl p-3 bg-white/[0.03] border border-white/10 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase text-emerald-400">Signed In</div>
                <div className="text-xs text-white truncate">{user.email}</div>
              </div>
              <button
                onClick={() => void signOut()}
                title="Sign Out"
                className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 text-[#8F9E97] hover:text-red-300 transition cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => onNavigate('auth')}
              className="w-full py-2.5 px-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-300 text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" /> Student Sign In / Sign Up
            </button>
          )}
          <div className="rounded-xl p-3 bg-emerald-500/[0.06] border border-emerald-500/20 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-semibold text-emerald-300">7-Layer Shield Active</div>
              <div className="text-[11px] text-[#8F9E97] leading-snug mt-0.5">
                Uploads scanned &amp; isolated before AI processing.
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 relative">
        <motion.div
          key={`${activeRoute}-${mode}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="p-5 md:p-8 max-w-6xl mx-auto"
        >
          {backendStatus === 'error' && (
            <div className="mb-5 rounded-xl px-4 py-3 bg-red-500/10 border border-red-500/40 text-xs text-red-200 flex items-center justify-between gap-3">
              <span>
                <strong className="font-mono uppercase text-red-300 mr-2">Live Backend Offline:</strong>
                {backendError}
              </span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-red-500/20 border border-red-400/30 text-red-300 shrink-0">
                NO DEMO FALLBACK
              </span>
            </div>
          )}
          {backendStatus === 'connected' && (
            <div className="mb-5 rounded-xl px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-200 flex items-center justify-between gap-3">
              <span className="font-mono text-[11px]">LIVE BACKEND &amp; ENV CONNECTED</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>
          )}
          {children}
        </motion.div>
      </main>
    </div>
  );
};
