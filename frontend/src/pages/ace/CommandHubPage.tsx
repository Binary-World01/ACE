import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Brain,
  Shield,
  GraduationCap,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import { useProofLoop } from '../../contexts/ProofLoopContext';
import type { AceRoute } from '../../components/ace/AceShell';

interface CommandHubProps {
  onNavigate: (route: AceRoute) => void;
}

export const CommandHubPage: React.FC<CommandHubProps> = ({ onNavigate }) => {
  const { setMode, concepts, conceptMastery, docs, answerEvaluations, mockExamHistory } =
    useProofLoop();

  const avgMastery = Math.round(
    concepts.reduce((sum, c) => sum + (conceptMastery[c.id] ?? 0), 0) / concepts.length
  );
  const masteredCount = concepts.filter((c) => (conceptMastery[c.id] ?? 0) >= 75).length;

  const latestMock = mockExamHistory[0];
  const avgAnswerPct = answerEvaluations.length
    ? Math.round(
        (answerEvaluations.reduce((s, r) => s + r.marksAwarded / r.maxMarks, 0) /
          answerEvaluations.length) *
          100
      )
    : 0;

  return (
    <div className="space-y-8">
      {/* Hero Section with Pure Black Seamless ACE Emblem */}
      <section className="relative overflow-hidden rounded-3xl bg-black border border-emerald-500/20 bifrost-border p-6 md:p-10">
        <div
          className="absolute -right-24 -top-24 w-72 h-72 rounded-full blur-3xl opacity-25 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #10b981, transparent 70%)' }}
        />
        <div
          className="absolute -left-20 -bottom-24 w-64 h-64 rounded-full blur-3xl opacity-15 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #e5b85c, transparent 70%)' }}
        />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-[11px] font-mono uppercase tracking-[0.18em] text-emerald-300">
              <Sparkles className="w-3 h-3" />
              Team Doom · ProofLoop Engine
            </div>
            <h1 className="font-[var(--font-display)] text-2xl md:text-4xl font-bold tracking-wide text-white leading-tight">
              Don’t just read it.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300">
                Prove you understand it.
              </span>
            </h1>
            <p className="text-sm md:text-base text-[#A8B6AF] leading-relaxed">
              Dual-protocol AI learning &amp; exam-performance citadel. Master concepts step by
              step in <span className="text-emerald-300 font-medium">Learning Mode</span> or train
              for maximum marks with rubric-based marking in{' '}
              <span className="text-amber-300 font-medium">Revision Mode</span> — with completely
              separate tracking.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => {
                  setMode('learning');
                  onNavigate('proofloop');
                }}
                className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#05120D] font-semibold text-sm flex items-center gap-2 transition cursor-pointer shadow-[0_0_24px_-6px_rgba(16,185,129,0.7)]"
              >
                Enter Learning Mode <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setMode('revision');
                  onNavigate('proofloop');
                }}
                className="px-5 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/50 text-amber-300 font-semibold text-sm flex items-center gap-2 transition cursor-pointer"
              >
                Enter Revision Mode <Target className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive ProofLoop Pipeline Visual (replaces duplicate logo) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="w-full lg:w-72 shrink-0 rounded-2xl bg-[#050706]/90 border border-white/10 p-4 space-y-2.5"
          >
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8F9E97] mb-1">
              Active Loop · 4 Stages
            </div>
            {[
              { step: '01', label: 'Upload & Shield', sub: '7-layer vault scan', color: 'text-emerald-400', dot: 'bg-emerald-400' },
              { step: '02', label: 'Learn / Blueprint', sub: 'Dual-mode engine', color: 'text-sky-400', dot: 'bg-sky-400' },
              { step: '03', label: 'Explain-Back / Write', sub: 'AI evaluation', color: 'text-amber-400', dot: 'bg-amber-400' },
              { step: '04', label: 'Prove Mastery', sub: 'Separate tracking', color: 'text-purple-400', dot: 'bg-purple-400' },
            ].map((item) => (
              <div
                key={item.step}
                className="flex items-center gap-3 px-3 py-2 rounded-xl bg-black/70 border border-white/[0.06]"
              >
                <span className={`w-2 h-2 rounded-full ${item.dot} shrink-0`} />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-white">{item.label}</div>
                  <div className="text-[10px] text-[#8F9E97]">{item.sub}</div>
                </div>
                <span className={`text-[10px] font-mono ${item.color}`}>{item.step}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Dual Separate Tracking Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Learning Mode Card */}
        <div
          onClick={() => {
            setMode('learning');
            onNavigate('learning-stats');
          }}
          className="doom-card rounded-2xl p-6 cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-emerald-400">
                  Separate Tracking · 01
                </div>
                <h2 className="text-lg font-bold text-white">Learning Mode Mastery</h2>
              </div>
            </div>
            <Brain className="w-5 h-5 text-emerald-400/60 group-hover:text-emerald-300 transition" />
          </div>

          <div className="flex items-end gap-6 my-4">
            <div>
              <div className="text-3xl font-extrabold text-emerald-300 font-[var(--font-display)]">
                {avgMastery}%
              </div>
              <div className="text-xs text-[#8F9E97]">Concept understanding</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-white font-[var(--font-display)]">
                {masteredCount}/{concepts.length}
              </div>
              <div className="text-xs text-[#8F9E97]">Concepts mastered</div>
            </div>
          </div>

          <p className="text-xs text-[#8F9E97] leading-relaxed">
            Measures true comprehension through step-by-step teaching, optional Explain-Back
            evaluations, and untimed concept checks.
          </p>
        </div>

        {/* Revision Mode Card */}
        <div
          onClick={() => {
            setMode('revision');
            onNavigate('revision-stats');
          }}
          className="odin-card rounded-2xl p-6 cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/35 flex items-center justify-center">
                <Target className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-amber-400">
                  Separate Tracking · 02
                </div>
                <h2 className="text-lg font-bold text-white">Revision Exam Readiness</h2>
              </div>
            </div>
            <Trophy className="w-5 h-5 text-amber-400/60 group-hover:text-amber-300 transition" />
          </div>

          <div className="flex items-end gap-6 my-4">
            <div>
              <div className="text-3xl font-extrabold text-amber-300 font-[var(--font-display)]">
                {latestMock ? `${Math.round((latestMock.score / latestMock.maxMarks) * 100)}%` : '—'}
              </div>
              <div className="text-xs text-[#8F9E97]">Latest mock exam</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-white font-[var(--font-display)]">
                {answerEvaluations.length > 0 ? `${avgAnswerPct}%` : 'Ready'}
              </div>
              <div className="text-xs text-[#8F9E97]">
                {answerEvaluations.length} rubric checks logged
              </div>
            </div>
          </div>

          <p className="text-xs text-[#8F9E97] leading-relaxed">
            Measures exam-scoring ability using syllabus weightage, keyword accuracy, AI examiner
            rubrics, and timed mock examinations.
          </p>
        </div>
      </section>

      {/* Quick Action Modules */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <button
          onClick={() => onNavigate('vault')}
          className="doom-card rounded-2xl p-5 text-left flex flex-col justify-between gap-4 cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <Shield className="w-5 h-5 text-emerald-400" />
            <span className="text-[10px] font-mono text-emerald-300 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
              {docs.filter((d) => d.status === 'approved').length} Verified
            </span>
          </div>
          <div>
            <div className="font-semibold text-white">Secure Upload Vault</div>
            <div className="text-xs text-[#8F9E97] mt-1">
              7-layer validation: MIME, magic bytes, ClamAV, PDF &amp; prompt-injection shield.
            </div>
          </div>
        </button>

        <button
          onClick={() => onNavigate('studio')}
          className="doom-card rounded-2xl p-5 text-left flex flex-col justify-between gap-4 cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <Layers className="w-5 h-5 text-sky-400" />
            <span className="text-[10px] font-mono text-sky-300 px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/30">
              4-in-1 Studio
            </span>
          </div>
          <div>
            <div className="font-semibold text-white">Study Studio</div>
            <div className="text-xs text-[#8F9E97] mt-1">
              Smart summaries, 3D flip flashcards, adaptive quiz &amp; dynamic revision planner.
            </div>
          </div>
        </button>

        <button
          onClick={() => {
            setMode('revision');
            onNavigate('proofloop');
          }}
          className="odin-card rounded-2xl p-5 text-left flex flex-col justify-between gap-4 cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
            <span className="text-[10px] font-mono text-amber-300 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
              50 Marks · Timed
            </span>
          </div>
          <div>
            <div className="font-semibold text-white">Mock Exam Simulator</div>
            <div className="text-xs text-[#8F9E97] mt-1">
              Generate a blueprint-grounded paper with live timer &amp; AI examiner scoring.
            </div>
          </div>
        </button>
      </section>
    </div>
  );
};
