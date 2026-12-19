import React from 'react';
import { Award, Clock, Target, Trophy } from 'lucide-react';
import { useProofLoop } from '../../contexts/ProofLoopContext';

export const ExamPerformancePage: React.FC = () => {
  const { answerEvaluations, mockExamHistory } = useProofLoop();
  const latestMock = mockExamHistory[0];
  const avgAnswerPct = answerEvaluations.length
    ? Math.round(
        (answerEvaluations.reduce((s, r) => s + r.marksAwarded / r.maxMarks, 0) /
          answerEvaluations.length) *
          100
      )
    : 0;

  return (
    <div className="space-y-6">
      <div>
        <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-amber-400">
          Separate Tracking · Revision Mode Only
        </div>
        <h1 className="font-[var(--font-display)] text-2xl md:text-3xl font-bold text-white mt-1">
          Exam Performance Dashboard
        </h1>
        <p className="text-sm text-[#8F9E97] mt-1">
          Tracks written exam answers, keyword accuracy, and timed mock paper scores — kept strictly separate from Learning Mode mastery.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="odin-card rounded-2xl p-5">
          <div className="text-xs font-mono text-amber-400 uppercase">Latest Mock Score</div>
          <div className="text-3xl font-extrabold text-white font-[var(--font-display)] mt-2">
            {latestMock ? `${latestMock.score}/${latestMock.maxMarks}` : '—'}
          </div>
        </div>
        <div className="odin-card rounded-2xl p-5">
          <div className="text-xs font-mono text-amber-400 uppercase">Answer Rubric Avg</div>
          <div className="text-3xl font-extrabold text-white font-[var(--font-display)] mt-2">
            {answerEvaluations.length ? `${avgAnswerPct}%` : '—'}
          </div>
        </div>
        <div className="odin-card rounded-2xl p-5">
          <div className="text-xs font-mono text-amber-400 uppercase">Mock Papers Taken</div>
          <div className="text-3xl font-extrabold text-white font-[var(--font-display)] mt-2">
            {mockExamHistory.length}
          </div>
        </div>
      </div>

      {/* Rubric Answer Evaluations */}
      <div className="odin-card rounded-2xl p-6 space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Award className="w-4 h-4 text-amber-400" /> AI Examiner Answer Evaluations
        </div>
        {answerEvaluations.length === 0 ? (
          <p className="text-xs text-[#8F9E97]">
            No written exam answers evaluated yet. Switch to Revision Mode in ProofLoop to practice rubric-graded answers.
          </p>
        ) : (
          <div className="space-y-2.5">
            {answerEvaluations.map((ev, i) => (
              <div
                key={i}
                className="rounded-xl p-3.5 bg-black/45 border border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <div>
                  <div className="text-white font-medium flex items-center gap-2">
                    <Target className="w-3.5 h-3.5 text-amber-400" />
                    {ev.unit} · {ev.conceptTitle}
                  </div>
                  <div className="text-[11px] text-[#8F9E97] mt-0.5">
                    Keywords matched: {ev.matchedKeywords.length} · Missing:{' '}
                    {ev.missingKeywords.length ? ev.missingKeywords.join(', ') : 'None'}
                  </div>
                </div>
                <span className="font-mono text-amber-300 text-sm font-bold">
                  {ev.marksAwarded} / {ev.maxMarks}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Mock Exam History */}
      <div className="odin-card rounded-2xl p-6 space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Trophy className="w-4 h-4 text-amber-400" /> Mock Examination History
        </div>
        {mockExamHistory.length === 0 ? (
          <p className="text-xs text-[#8F9E97]">
            No timed mock papers submitted yet. Start one from ProofLoop → Revision Mode.
          </p>
        ) : (
          <div className="space-y-2.5">
            {mockExamHistory.map((m) => (
              <div
                key={m.id}
                className="rounded-xl p-3.5 bg-black/45 border border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <div className="flex items-center gap-2 text-[#C6D3CC]">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span>Submitted {m.timestamp}</span>
                  <span className="text-[#8F9E97]">
                    · Used {Math.floor(m.durationUsedSec / 60)}m {m.durationUsedSec % 60}s
                  </span>
                </div>
                <span className="font-mono text-amber-300 font-bold">
                  {m.score} / {m.maxMarks} Marks
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
