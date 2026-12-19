import React, { useState } from 'react';
import { BookOpen, Calendar, CheckCircle2, HelpCircle, Layers, RotateCw } from 'lucide-react';
import { useProofLoop } from '../../contexts/ProofLoopContext';
import { INITIAL_FLASHCARDS, INITIAL_QUIZ_QUESTIONS } from '../../data/aceData';

type StudioTab = 'summary' | 'flashcards' | 'quiz' | 'planner';

export const StudyStudioPage: React.FC = () => {
  const { concepts, conceptMastery, recordLearningQuiz } = useProofLoop();
  const [tab, setTab] = useState<StudioTab>('summary');

  // Flashcards state
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  // Planner state
  const [dailyMins, setDailyMins] = useState(60);
  const [daysLeft, setDaysLeft] = useState(7);

  const card = INITIAL_FLASHCARDS[cardIdx];

  const rankedForPlan = [...concepts].sort(
    (a, b) => (conceptMastery[a.id] ?? 0) - (conceptMastery[b.id] ?? 0)
  );

  return (
    <div className="space-y-6">
      <div>
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-sky-400">
          Connected Learning Outputs
        </div>
        <h1 className="font-[var(--font-display)] text-2xl md:text-3xl font-bold text-white mt-1">
          Study Studio
        </h1>
      </div>

      {/* 4 Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['summary', 'Smart Summary', BookOpen],
            ['flashcards', '3D Flashcards', Layers],
            ['quiz', 'Adaptive Quiz', HelpCircle],
            ['planner', 'Revision Planner', Calendar],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium border flex items-center gap-2 transition cursor-pointer ${
              tab === id
                ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
                : 'bg-black/40 border-white/10 text-[#8F9E97] hover:text-white'
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {tab === 'summary' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {concepts.map((c) => (
            <div key={c.id} className="doom-card rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between text-[10px] font-mono text-emerald-400">
                <span>{c.unit}</span>
                <span>{c.sourcePages}</span>
              </div>
              <h3 className="text-base font-bold text-white">{c.title}</h3>
              <p className="text-xs text-[#C6D3CC] leading-relaxed">{c.summary}</p>
              <ul className="space-y-1 text-xs text-[#9BB0A6] list-disc list-inside pt-1 border-t border-white/10">
                {c.importantPoints.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {tab === 'flashcards' && (
        <div className="max-w-xl mx-auto space-y-4">
          <div className="flex items-center justify-between text-xs font-mono text-[#8F9E97]">
            <span>
              Card {cardIdx + 1} of {INITIAL_FLASHCARDS.length} · {card.unit}
            </span>
            <span className="uppercase text-emerald-400">{card.difficulty}</span>
          </div>

          <div
            onClick={() => setFlipped((f) => !f)}
            className="perspective-1000 h-64 cursor-pointer"
          >
            <div
              className={`relative w-full h-full transition-transform duration-500 preserve-3d ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front */}
              <div className="absolute inset-0 backface-hidden doom-card bifrost-border rounded-3xl p-8 flex flex-col items-center justify-center text-center">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-emerald-400 mb-3">
                  Question · Click to Flip
                </span>
                <p className="text-lg font-semibold text-white">{card.front}</p>
              </div>
              {/* Back */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 odin-card rounded-3xl p-8 flex flex-col items-center justify-center text-center">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-amber-400 mb-3">
                  Answer
                </span>
                <p className="text-base text-[#F1F5F3] leading-relaxed">{card.back}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              onClick={() => {
                setFlipped(false);
                setCardIdx((i) => (i - 1 + INITIAL_FLASHCARDS.length) % INITIAL_FLASHCARDS.length);
              }}
              className="px-4 py-2 rounded-xl border border-white/15 text-xs text-white hover:bg-white/5 cursor-pointer"
            >
              Previous
            </button>
            <button
              onClick={() => setFlipped((f) => !f)}
              className="px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" /> Flip Card
            </button>
            <button
              onClick={() => {
                setFlipped(false);
                setCardIdx((i) => (i + 1) % INITIAL_FLASHCARDS.length);
              }}
              className="px-4 py-2 rounded-xl bg-emerald-500 text-[#05120D] font-semibold text-xs cursor-pointer"
            >
              Next Card
            </button>
          </div>
        </div>
      )}

      {tab === 'quiz' && (
        <div className="space-y-4">
          {INITIAL_QUIZ_QUESTIONS.map((q, idx) => {
            const picked = quizAnswers[q.id];
            const answered = picked !== undefined;
            return (
              <div key={q.id} className="doom-card rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-emerald-400">
                    Q{idx + 1} · {q.unit} · {q.type.toUpperCase()}
                  </span>
                  <span className="text-[#8F9E97] uppercase">{q.difficulty}</span>
                </div>
                <p className="text-sm font-medium text-white">{q.question}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {q.options.map((opt, i) => {
                    const isCorrect = i === q.correctIndex;
                    const isPicked = i === picked;
                    let cls = 'bg-black/40 border-white/10 text-white hover:border-emerald-400/40';
                    if (answered && isCorrect) cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-200';
                    else if (answered && isPicked && !isCorrect) cls = 'bg-red-500/20 border-red-400 text-red-200';
                    return (
                      <button
                        key={i}
                        disabled={answered}
                        onClick={() => {
                          setQuizAnswers((p) => ({ ...p, [q.id]: i }));
                          recordLearningQuiz(q.conceptId, i === q.correctIndex);
                        }}
                        className={`p-2.5 rounded-xl border text-left text-xs transition cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <div className="text-xs text-[#C6D3CC] bg-black/50 p-3 rounded-xl border border-white/10">
                    <strong>Explanation:</strong> {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {tab === 'planner' && (
        <div className="doom-card rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center gap-6">
            <div>
              <label className="text-[11px] font-mono text-[#8F9E97] block mb-1.5">
                Daily study time (minutes)
              </label>
              <div className="flex gap-2">
                {[30, 60, 90, 120].map((m) => (
                  <button
                    key={m}
                    onClick={() => setDailyMins(m)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono border cursor-pointer ${
                      dailyMins === m
                        ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                        : 'bg-black/40 border-white/10 text-[#8F9E97]'
                    }`}
                  >
                    {m}m
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-[11px] font-mono text-[#8F9E97] block mb-1.5">
                Days until exam
              </label>
              <input
                type="number"
                min={1}
                max={60}
                value={daysLeft}
                onChange={(e) => setDaysLeft(Math.max(1, Number(e.target.value) || 1))}
                className="w-24 px-3 py-1.5 rounded-lg bg-black/50 border border-white/15 text-sm text-white font-mono outline-none"
              />
            </div>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-white/10">
            <div className="text-xs font-mono text-emerald-400 uppercase">
              Priority Schedule (Weakest Concepts First · {dailyMins * daysLeft} Total Minutes)
            </div>
            {rankedForPlan.map((c, i) => {
              const mastery = conceptMastery[c.id] ?? 0;
              const alloc = Math.round((dailyMins * (100 - mastery)) / Math.max(1, rankedForPlan.reduce((s, x) => s + (100 - (conceptMastery[x.id] ?? 0)), 0)));
              return (
                <div
                  key={c.id}
                  className="rounded-xl p-3.5 bg-black/45 border border-white/10 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <div>
                      <div className="text-sm font-semibold text-white">
                        Priority {i + 1}: {c.title}
                      </div>
                      <div className="text-[11px] text-[#8F9E97]">
                        {c.unit} · Current mastery {mastery}% · Weightage {c.weightageMarks} marks
                      </div>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 font-mono text-xs">
                    {alloc} min / day
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
