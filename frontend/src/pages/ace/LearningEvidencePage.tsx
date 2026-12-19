import React from 'react';
import { Brain, CheckCircle2, MessageSquare } from 'lucide-react';
import { useProofLoop } from '../../contexts/ProofLoopContext';

export const LearningEvidencePage: React.FC = () => {
  const { concepts, conceptMastery, explainBackHistory } = useProofLoop();
  const avg = Math.round(
    concepts.reduce((s, c) => s + (conceptMastery[c.id] ?? 0), 0) / concepts.length
  );
  const mastered = concepts.filter((c) => (conceptMastery[c.id] ?? 0) >= 75).length;

  return (
    <div className="space-y-6">
      <div>
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-emerald-400">
          Separate Tracking · Learning Mode Only
        </div>
        <h1 className="font-[var(--font-display)] text-2xl md:text-3xl font-bold text-white mt-1">
          Learning Evidence Dashboard
        </h1>
        <p className="text-sm text-[#8F9E97] mt-1">
          Measures true conceptual understanding — completely separate from Revision Mode exam marks.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="doom-card rounded-2xl p-5">
          <div className="text-xs font-mono text-emerald-400 uppercase">Overall Mastery</div>
          <div className="text-3xl font-extrabold text-white font-[var(--font-display)] mt-2">
            {avg}%
          </div>
        </div>
        <div className="doom-card rounded-2xl p-5">
          <div className="text-xs font-mono text-emerald-400 uppercase">Concepts Mastered</div>
          <div className="text-3xl font-extrabold text-white font-[var(--font-display)] mt-2">
            {mastered} / {concepts.length}
          </div>
        </div>
        <div className="doom-card rounded-2xl p-5">
          <div className="text-xs font-mono text-emerald-400 uppercase">Explain-Back Checks</div>
          <div className="text-3xl font-extrabold text-white font-[var(--font-display)] mt-2">
            {explainBackHistory.length}
          </div>
        </div>
      </div>

      {/* Concept Mastery Bars */}
      <div className="doom-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Brain className="w-4 h-4 text-emerald-400" /> Concept-Level Understanding Evidence
        </div>
        <div className="space-y-3.5">
          {concepts.map((c) => {
            const val = conceptMastery[c.id] ?? 0;
            const status = val >= 75 ? 'Mastered' : val >= 45 ? 'Developing' : 'Needs Attention';
            return (
              <div key={c.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white font-medium">
                    {c.unit} · {c.title}
                  </span>
                  <span className="font-mono text-emerald-300">
                    {val}% · {status}
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-black/60 border border-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${val}%`,
                      background:
                        val >= 75
                          ? 'linear-gradient(90deg, #10b981, #34d399)'
                          : val >= 45
                          ? 'linear-gradient(90deg, #0ea5e9, #38bdf8)'
                          : 'linear-gradient(90deg, #f59e0b, #ef4444)',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Explain-Back Log */}
      <div className="doom-card rounded-2xl p-6 space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <MessageSquare className="w-4 h-4 text-emerald-400" /> Recent Explain-Back History
        </div>
        {explainBackHistory.length === 0 ? (
          <p className="text-xs text-[#8F9E97]">
            No Explain-Back attempts logged yet. Open ProofLoop in Learning Mode to test your understanding.
          </p>
        ) : (
          <div className="space-y-2.5">
            {explainBackHistory.map((r, i) => (
              <div
                key={i}
                className="rounded-xl p-3.5 bg-black/45 border border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-white font-medium">{r.conceptTitle}</span>
                  <span className="text-[#8F9E97]">{r.timestamp}</span>
                </div>
                <span className="font-mono text-emerald-300">
                  {r.score} / {r.maxScore}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
