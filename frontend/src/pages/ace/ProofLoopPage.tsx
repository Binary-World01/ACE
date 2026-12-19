import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  GraduationCap,
  HelpCircle,
  MessageSquare,
  Play,
  RotateCcw,
  Sparkles,
  Target,
} from 'lucide-react';
import { useProofLoop } from '../../contexts/ProofLoopContext';
import { MOCK_EXAM_QUESTIONS } from '../../data/aceData';

export const ProofLoopPage: React.FC = () => {
  const {
    mode,
    setMode,
    concepts,
    activeConceptId,
    setActiveConceptId,
    conceptMastery,
    docs,
    recordExplainBack,
    recordLearningQuiz,
    recordAnswerEvaluation,
    recordMockExam,
  } = useProofLoop();

  const isLearning = mode === 'learning';
  const concept = concepts.find((c) => c.id === activeConceptId) ?? concepts[0];
  const conceptIndex = concepts.findIndex((c) => c.id === concept.id);

  // Learning mode optional panels
  const [learningAction, setLearningAction] = useState<'none' | 'explain' | 'quiz'>('none');
  const [explainText, setExplainText] = useState('');
  const [explainResult, setExplainResult] = useState<{
    score: number;
    maxScore: number;
    matched: string[];
    missing: string[];
  } | null>(null);
  const [selectedQuizOpt, setSelectedQuizOpt] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Revision mode panels
  const [examAnswerText, setExamAnswerText] = useState('');
  const [examEval, setExamEval] = useState<{
    marksAwarded: number;
    maxMarks: number;
    matched: string[];
    missing: string[];
    structureScore: number;
  } | null>(null);
  const [showModelAnswer, setShowModelAnswer] = useState(false);

  // Mock Exam Simulator
  const [mockOpen, setMockOpen] = useState(false);
  const [mockAnswers, setMockAnswers] = useState<Record<string, string>>({});
  const [mockSecondsLeft, setMockSecondsLeft] = useState(15 * 60);
  const [mockResult, setMockResult] = useState<{
    total: number;
    max: number;
    breakdown: Record<string, { awarded: number; max: number }>;
  } | null>(null);

  useEffect(() => {
    setLearningAction('none');
    setExplainText('');
    setExplainResult(null);
    setSelectedQuizOpt(null);
    setQuizSubmitted(false);
    setExamAnswerText('');
    setExamEval(null);
    setShowModelAnswer(false);
  }, [activeConceptId, mode]);

  useEffect(() => {
    if (!mockOpen || mockResult) return;
    const t = setInterval(() => {
      setMockSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [mockOpen, mockResult]);

  const handleEvaluateExplainBack = () => {
    const lower = explainText.toLowerCase();
    const matched = concept.coreKeywords.filter((k) => lower.includes(k.toLowerCase()));
    const missing = concept.coreKeywords.filter((k) => !lower.includes(k.toLowerCase()));
    const score = Math.max(1, Math.min(4, Math.round((matched.length / concept.coreKeywords.length) * 4)));
    setExplainResult({ score, maxScore: 4, matched, missing });
    recordExplainBack({
      conceptId: concept.id,
      conceptTitle: concept.title,
      score,
      maxScore: 4,
      matchedKeywords: matched,
      missingKeywords: missing,
      timestamp: new Date().toLocaleTimeString(),
    });
  };

  const handleSubmitQuickQuiz = () => {
    if (selectedQuizOpt === null) return;
    setQuizSubmitted(true);
    recordLearningQuiz(concept.id, selectedQuizOpt === concept.quickQuestion.correctIndex);
  };

  const handleEvaluateExamAnswer = () => {
    const lower = examAnswerText.toLowerCase();
    const matched = concept.examKeywords.filter((k) => lower.includes(k.toLowerCase()));
    const missing = concept.examKeywords.filter((k) => !lower.includes(k.toLowerCase()));
    const keywordMarks = Math.round((matched.length / concept.examKeywords.length) * (concept.examMarks - 2));
    const structureScore = examAnswerText.trim().length >= 90 ? 2 : examAnswerText.trim().length >= 40 ? 1 : 0;
    const marksAwarded = Math.min(concept.examMarks, Math.max(0, keywordMarks + structureScore));
    setExamEval({
      marksAwarded,
      maxMarks: concept.examMarks,
      matched,
      missing,
      structureScore,
    });
    recordAnswerEvaluation({
      conceptId: concept.id,
      conceptTitle: concept.title,
      unit: concept.unit,
      marksAwarded,
      maxMarks: concept.examMarks,
      matchedKeywords: matched,
      missingKeywords: missing,
      timestamp: new Date().toLocaleTimeString(),
    });
  };

  const handleSubmitMockExam = () => {
    let total = 0;
    let max = 0;
    const breakdown: Record<string, { awarded: number; max: number }> = {};

    MOCK_EXAM_QUESTIONS.forEach((q) => {
      max += q.marks;
      const ans = (mockAnswers[q.id] ?? '').toLowerCase();
      const hits = q.requiredKeywords.filter((k) => ans.includes(k.toLowerCase())).length;
      const ratio = q.requiredKeywords.length ? hits / q.requiredKeywords.length : 0;
      const awarded = ans.trim().length < 10 ? 0 : Math.round(ratio * q.marks);
      total += awarded;
      breakdown[q.unit] = {
        awarded: (breakdown[q.unit]?.awarded ?? 0) + awarded,
        max: (breakdown[q.unit]?.max ?? 0) + q.marks,
      };
    });

    setMockResult({ total, max, breakdown });
    recordMockExam({
      id: `mock-${Date.now()}`,
      score: total,
      maxMarks: max,
      durationUsedSec: 15 * 60 - mockSecondsLeft,
      unitBreakdown: breakdown,
      timestamp: new Date().toLocaleTimeString(),
    });
  };

  const nextConcept = () => {
    const next = concepts[(conceptIndex + 1) % concepts.length];
    setActiveConceptId(next.id);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const hasSyllabus = docs.some((d) => d.type === 'syllabus');
  const hasPYQ = docs.some((d) => d.type === 'pyq');

  return (
    <div className="space-y-6">
      {/* Header + Mode Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div
            className={`text-[11px] font-mono uppercase tracking-[0.2em] ${
              isLearning ? 'text-emerald-400' : 'text-amber-400'
            }`}
          >
            {isLearning ? 'ProofLoop · Learning Mode (Untimed)' : 'ProofLoop · Revision Mode (Exam-Focused)'}
          </div>
          <h1 className="font-[var(--font-display)] text-2xl md:text-3xl font-bold text-white mt-1">
            {isLearning ? 'Master Concepts Step by Step' : 'Exam Intelligence & Answer Coaching'}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setMode(isLearning ? 'revision' : 'learning')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              isLearning
                ? 'border-amber-400/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20'
                : 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
            }`}
          >
            Switch to {isLearning ? 'Revision Mode' : 'Learning Mode'}
          </button>
          {!isLearning && (
            <button
              onClick={() => {
                setMockOpen(true);
                setMockResult(null);
                setMockSecondsLeft(15 * 60);
              }}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-black flex items-center gap-1.5 transition cursor-pointer odin-pulse"
            >
              <Play className="w-3.5 h-3.5" /> Start Mock Paper
            </button>
          )}
        </div>
      </div>

      {/* Revision Mode: Exam Intelligence Status Bar */}
      {!isLearning && (
        <div className="odin-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Syllabus {hasSyllabus ? 'Uploaded' : 'Missing'}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
              <CheckCircle2 className="w-3.5 h-3.5" />
              PYQs {hasPYQ ? 'Analyzed' : 'Optional'}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-400/30 text-amber-300">
              <FileText className="w-3.5 h-3.5" />
              Total Weightage: 54 Marks
            </span>
          </div>
          <span className="text-[11px] text-[#8F9E97]">
            Historical frequency is guidance, not a guaranteed exam question.
          </span>
        </div>
      )}

      {/* Subject & Topic Selector Bar */}
      <div className="doom-card rounded-2xl p-4 flex flex-wrap items-center gap-4">
        <div className="flex-1 min-w-[200px]">
          <label className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#8F9E97] block mb-1">
            Select Subject
          </label>
          <select
            className="w-full rounded-xl bg-black border border-white/15 focus:border-emerald-400/60 px-3 py-2 text-sm text-white outline-none cursor-pointer"
            defaultValue="cn"
          >
            <option value="cn">Computer Networks (Active Blueprint)</option>
          </select>
        </div>
        <div className="flex-1 min-w-[220px]">
          <label className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#8F9E97] block mb-1">
            Select Topic / Unit
          </label>
          <select
            value={concept.id}
            onChange={(e) => setActiveConceptId(e.target.value)}
            className="w-full rounded-xl bg-black border border-white/15 focus:border-emerald-400/60 px-3 py-2 text-sm text-white outline-none cursor-pointer"
          >
            {concepts.map((c) => (
              <option key={c.id} value={c.id}>
                {c.unit} — {c.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Concept Selector Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {concepts.map((c) => {
          const active = c.id === concept.id;
          const mastery = conceptMastery[c.id] ?? 0;
          return (
            <button
              key={c.id}
              onClick={() => setActiveConceptId(c.id)}
              className={`rounded-xl p-3.5 text-left border transition cursor-pointer ${
                active
                  ? isLearning
                    ? 'bg-emerald-500/15 border-emerald-400/60 shadow-[0_0_20px_-6px_rgba(16,185,129,0.45)]'
                    : 'bg-amber-500/15 border-amber-400/60 shadow-[0_0_20px_-6px_rgba(229,184,92,0.45)]'
                  : 'bg-[#0E1512]/80 border-white/10 hover:border-white/25'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className={isLearning ? 'text-emerald-400' : 'text-amber-400'}>{c.unit}</span>
                {isLearning ? (
                  <span className="text-[#8F9E97]">{mastery}% mastery</span>
                ) : (
                  <span className="text-amber-300">{c.weightageMarks} marks</span>
                )}
              </div>
              <div className="text-sm font-semibold text-white mt-1 truncate">{c.title}</div>
              {!isLearning && (
                <div className="text-[10px] text-[#8F9E97] mt-1">PYQ: {c.pyqFrequency}</div>
              )}
            </button>
          );
        })}
      </div>

      {/* Mock Exam Modal/View */}
      {mockOpen ? (
        <div className="odin-card rounded-2xl p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-amber-400">
                Full-Length Blueprint Simulation · Computer Networks
              </div>
              <h2 className="text-xl font-bold text-white mt-1">Timed Mock Examination (50 Marks)</h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-3.5 py-2 rounded-xl bg-black/70 border border-amber-400/40 font-mono text-amber-300 flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4" />
                {formatTimer(mockSecondsLeft)}
              </div>
              <button
                onClick={() => setMockOpen(false)}
                className="px-3 py-2 rounded-xl border border-white/15 text-xs text-[#A8B6AF] hover:text-white cursor-pointer"
              >
                Exit
              </button>
            </div>
          </div>

          {!mockResult ? (
            <div className="space-y-5">
              {MOCK_EXAM_QUESTIONS.map((q, idx) => (
                <div key={q.id} className="rounded-xl p-4 bg-black/40 border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-amber-400">
                      Q{idx + 1} · {q.unit} ({q.topic})
                    </span>
                    <span className="font-mono text-white bg-amber-500/20 px-2 py-0.5 rounded border border-amber-400/30">
                      {q.marks} Marks
                    </span>
                  </div>
                  <p className="text-sm text-white font-medium">{q.question}</p>
                  <p className="text-[11px] text-[#8F9E97]">Structure hint: {q.suggestedStructure}</p>
                  <textarea
                    rows={3}
                    value={mockAnswers[q.id] ?? ''}
                    onChange={(e) => setMockAnswers((p) => ({ ...p, [q.id]: e.target.value }))}
                    placeholder="Write your structured exam answer with technical keywords..."
                    className="w-full rounded-xl bg-[#0A0F0D] border border-white/15 focus:border-amber-400/60 p-3 text-sm text-white outline-none resize-y"
                  />
                </div>
              ))}
              <button
                onClick={handleSubmitMockExam}
                className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm transition cursor-pointer"
              >
                Submit Mock Paper for AI Examiner Evaluation
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="rounded-2xl p-5 bg-amber-500/10 border border-amber-400/40 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-mono text-amber-300 uppercase">AI Examiner Result</div>
                  <div className="text-3xl font-extrabold text-white font-[var(--font-display)] mt-1">
                    {mockResult.total} / {mockResult.max} Marks
                  </div>
                </div>
                <button
                  onClick={() => {
                    setMockResult(null);
                    setMockAnswers({});
                    setMockSecondsLeft(15 * 60);
                  }}
                  className="px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Retake Mock Paper
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {Object.entries(mockResult.breakdown).map(([unit, stats]) => (
                  <div key={unit} className="rounded-xl p-3 bg-black/50 border border-white/10">
                    <div className="text-xs font-mono text-amber-400">{unit}</div>
                    <div className="text-lg font-bold text-white mt-1">
                      {stats.awarded}/{stats.max}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : isLearning ? (
        /* ================= LEARNING MODE ================= */
        <div className="space-y-6">
          <div className="doom-card rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-emerald-400">
                  {concept.unit} · {concept.unitTitle} · {concept.sourcePages}
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-white mt-1">{concept.title}</h2>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/15 border border-emerald-400/35 text-emerald-300">
                Mastery: {conceptMastery[concept.id] ?? 0}%
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl p-4 bg-black/40 border border-white/10">
                <div className="text-xs font-mono text-emerald-400 uppercase mb-1.5">What is it?</div>
                <p className="text-sm text-[#D7E2DC] leading-relaxed">{concept.summary}</p>
              </div>
              <div className="rounded-xl p-4 bg-black/40 border border-white/10">
                <div className="text-xs font-mono text-emerald-400 uppercase mb-1.5">Why do we need it?</div>
                <p className="text-sm text-[#D7E2DC] leading-relaxed">{concept.whyNeeded}</p>
              </div>
            </div>

            <div className="rounded-xl p-4 bg-black/40 border border-white/10">
              <div className="text-xs font-mono text-emerald-400 uppercase mb-2">How it works (step by step)</div>
              <ol className="space-y-1.5 text-sm text-[#D7E2DC] list-decimal list-inside">
                {concept.howItWorks.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>

            <div className="rounded-xl p-4 bg-emerald-500/[0.06] border border-emerald-500/20">
              <div className="text-xs font-mono text-emerald-300 uppercase mb-1">Practical Example</div>
              <p className="text-sm text-white/90">{concept.example}</p>
            </div>

            {/* Optional 3-action bar */}
            <div className="pt-2 border-t border-white/10">
              <div className="text-xs text-[#8F9E97] mb-3">
                You completed this explanation. Neither Explain-Back nor testing is compulsory — choose your next step:
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setLearningAction('explain')}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#05120D] font-semibold text-sm flex items-center gap-2 cursor-pointer transition"
                >
                  <MessageSquare className="w-4 h-4" /> Explain It Back
                </button>
                <button
                  onClick={() => setLearningAction('quiz')}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-300 font-semibold text-sm flex items-center gap-2 cursor-pointer transition"
                >
                  <HelpCircle className="w-4 h-4" /> Test This Concept (Untimed)
                </button>
                <button
                  onClick={nextConcept}
                  className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-medium text-sm flex items-center gap-2 cursor-pointer transition"
                >
                  Next Concept <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Explain-Back Engine */}
          {learningAction === 'explain' && (
            <div className="doom-card bifrost-border rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-emerald-300 font-semibold">
                <Sparkles className="w-4 h-4" /> Explain-Back Engine
              </div>
              <p className="text-sm text-white/90">{concept.explainBackPrompt}</p>
              <textarea
                rows={4}
                value={explainText}
                onChange={(e) => setExplainText(e.target.value)}
                placeholder="Teach this concept back in your own words..."
                className="w-full rounded-xl bg-black/60 border border-emerald-500/30 focus:border-emerald-400 p-3.5 text-sm text-white outline-none resize-y"
              />
              <button
                onClick={handleEvaluateExplainBack}
                disabled={!explainText.trim()}
                className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-[#05120D] font-semibold text-sm cursor-pointer transition"
              >
                Evaluate My Understanding
              </button>

              {explainResult && (
                <div className="rounded-xl p-4 bg-black/55 border border-emerald-400/35 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white">
                      Understanding Score: {explainResult.score} / {explainResult.maxScore}
                    </span>
                    <span className="text-xs font-mono text-emerald-300">
                      {explainResult.score >= 3 ? 'Strong grasp' : 'Needs reinforcement'}
                    </span>
                  </div>
                  <div className="text-xs text-emerald-300">
                    <strong>Covered:</strong>{' '}
                    {explainResult.matched.length ? explainResult.matched.join(', ') : 'None yet'}
                  </div>
                  {explainResult.missing.length > 0 && (
                    <div className="text-xs text-amber-300">
                      <strong>Missing concepts:</strong> {explainResult.missing.join(', ')}
                    </div>
                  )}
                  <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-[#D7E2DC]">
                    <strong>Targeted Tip:</strong> {concept.remediationTip}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Untimed Concept Quick Test */}
          {learningAction === 'quiz' && (
            <div className="doom-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-emerald-300 font-semibold">
                <GraduationCap className="w-4 h-4" /> Untimed Concept Check
              </div>
              <p className="text-sm text-white font-medium">{concept.quickQuestion.prompt}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {concept.quickQuestion.options.map((opt, idx) => {
                  const selected = selectedQuizOpt === idx;
                  const isCorrect = idx === concept.quickQuestion.correctIndex;
                  let cls = 'bg-black/45 border-white/10 text-white hover:border-emerald-400/40';
                  if (quizSubmitted && isCorrect) {
                    cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-200';
                  } else if (quizSubmitted && selected && !isCorrect) {
                    cls = 'bg-red-500/20 border-red-400 text-red-200';
                  } else if (selected) {
                    cls = 'bg-emerald-500/15 border-emerald-400/60 text-white';
                  }
                  return (
                    <button
                      key={idx}
                      disabled={quizSubmitted}
                      onClick={() => setSelectedQuizOpt(idx)}
                      className={`p-3 rounded-xl border text-left text-sm transition cursor-pointer ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {!quizSubmitted ? (
                <button
                  onClick={handleSubmitQuickQuiz}
                  disabled={selectedQuizOpt === null}
                  className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-[#05120D] font-semibold text-sm cursor-pointer"
                >
                  Check Answer
                </button>
              ) : (
                <div className="p-3 rounded-xl bg-black/50 border border-emerald-400/30 text-xs text-[#D7E2DC]">
                  <strong>Explanation:</strong> {concept.quickQuestion.explanation}
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        /* ================= REVISION MODE ================= */
        <div className="space-y-6">
          <div className="odin-card rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-amber-400">
                  {concept.unit} · Weightage: {concept.weightageMarks} Marks · PYQ: {concept.pyqFrequency}
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-white mt-1">{concept.title}</h2>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-amber-500/15 border border-amber-400/35 text-amber-300">
                Exam Target: {concept.examMarks} Marks
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl p-4 bg-black/45 border border-white/10">
                <div className="text-xs font-mono text-amber-400 uppercase mb-2">
                  Scoring Keywords (Include These)
                </div>
                <div className="flex flex-wrap gap-2">
                  {concept.examKeywords.map((kw) => (
                    <span
                      key={kw}
                      className="px-2.5 py-1 rounded-lg text-xs bg-amber-500/10 border border-amber-400/30 text-amber-200"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-xl p-4 bg-black/45 border border-white/10">
                <div className="text-xs font-mono text-amber-400 uppercase mb-2">
                  Recommended Answer Structure
                </div>
                <ol className="space-y-1 text-xs text-[#D7E2DC] list-decimal list-inside">
                  {concept.answerStructure.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="rounded-xl p-3.5 bg-red-500/[0.08] border border-red-400/25 flex items-start gap-2.5 text-xs text-red-200">
              <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>
                <strong>Common Mark-Loss Trap:</strong> {concept.commonMarkLoss}
              </span>
            </div>

            <div className="pt-2 border-t border-white/10 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-sm font-semibold text-white flex items-center gap-2">
                  <Target className="w-4 h-4 text-amber-400" />
                  Examiner Practice Question ({concept.examMarks} Marks)
                </div>
                <button
                  onClick={() => setShowModelAnswer((v) => !v)}
                  className="text-xs text-amber-300 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  {showModelAnswer ? 'Hide Model Answer' : 'View Model Answer'}
                </button>
              </div>
              <p className="text-sm text-[#E5E9E7]">{concept.examQuestion}</p>

              {showModelAnswer && (
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-400/35 text-xs text-[#F5EFE0] leading-relaxed">
                  <strong className="text-amber-300 block mb-1">Model Answer Blueprint:</strong>
                  {concept.modelAnswer}
                </div>
              )}

              <textarea
                rows={4}
                value={examAnswerText}
                onChange={(e) => setExamAnswerText(e.target.value)}
                placeholder="Write a proper exam-style answer including definitions, keywords, and example..."
                className="w-full rounded-xl bg-black/60 border border-amber-500/30 focus:border-amber-400 p-3.5 text-sm text-white outline-none resize-y"
              />
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={handleEvaluateExamAnswer}
                  disabled={!examAnswerText.trim()}
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-black font-semibold text-sm cursor-pointer transition"
                >
                  Evaluate as AI Examiner
                </button>
                <button
                  onClick={nextConcept}
                  className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white text-sm flex items-center gap-2 cursor-pointer"
                >
                  Next Topic <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {examEval && (
                <div className="rounded-xl p-4 bg-black/60 border border-amber-400/40 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-base font-bold text-white flex items-center gap-2">
                      <Award className="w-4 h-4 text-amber-400" />
                      AI Examiner Score: {examEval.marksAwarded} / {examEval.maxMarks}
                    </span>
                    <span className="text-[11px] font-mono text-amber-300">
                      Structure: {examEval.structureScore}/2
                    </span>
                  </div>
                  <div className="text-xs text-emerald-300">
                    <strong>Keywords Earned:</strong>{' '}
                    {examEval.matched.length ? examEval.matched.join(', ') : 'None yet'}
                  </div>
                  {examEval.missing.length > 0 && (
                    <div className="text-xs text-red-300">
                      <strong>Missing Keywords:</strong> {examEval.missing.join(', ')}
                    </div>
                  )}
                  <div className="text-[11px] text-[#8F9E97]">
                    AI examiner-style evaluation logged to your separate Exam Performance dashboard.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
