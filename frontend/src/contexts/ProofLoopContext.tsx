import React, { createContext, useContext, useState } from 'react';
import {
  SAMPLE_CONCEPTS,
  type ConceptNode,
  type ProofMode,
  type UploadedDoc,
} from '../data/aceData';
import { useAuth } from './AuthContext';

export interface ExplainBackRecord {
  conceptId: string;
  conceptTitle: string;
  score: number;
  maxScore: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  timestamp: string;
}

export interface AnswerEvaluationRecord {
  conceptId: string;
  conceptTitle: string;
  unit: string;
  marksAwarded: number;
  maxMarks: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  timestamp: string;
}

export interface MockExamRecord {
  id: string;
  score: number;
  maxMarks: number;
  durationUsedSec: number;
  unitBreakdown: Record<string, { awarded: number; max: number }>;
  timestamp: string;
}

interface ProofLoopContextValue {
  mode: ProofMode;
  setMode: (mode: ProofMode) => void;
  concepts: ConceptNode[];
  activeConceptId: string;
  setActiveConceptId: (id: string) => void;
  docs: UploadedDoc[];
  addDoc: (doc: UploadedDoc) => void;
  backendStatus: 'checking' | 'connected' | 'error';
  backendError: string | null;
  apiBaseUrl: string;
  supabaseConfigured: boolean;
  // SEPARATE TRACKING 1: LEARNING MODE (Understanding)
  conceptMastery: Record<string, number>;
  explainBackHistory: ExplainBackRecord[];
  recordExplainBack: (record: ExplainBackRecord) => void;
  recordLearningQuiz: (conceptId: string, passed: boolean) => void;
  // SEPARATE TRACKING 2: REVISION MODE (Exam Marks)
  answerEvaluations: AnswerEvaluationRecord[];
  mockExamHistory: MockExamRecord[];
  recordAnswerEvaluation: (record: AnswerEvaluationRecord) => void;
  recordMockExam: (record: MockExamRecord) => void;
}

const ProofLoopContext = createContext<ProofLoopContextValue | null>(null);

export const ProofLoopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const apiBaseUrl = import.meta.env.VITE_API_URL || import.meta.env.NEXT_PUBLIC_API_URL || '';
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || import.meta.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const supabaseAnon = import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  const supabaseConfigured = Boolean(supabaseUrl && supabaseAnon);

  const [backendStatus, setBackendStatus] = useState<'checking' | 'connected' | 'error'>('checking');
  const [backendError, setBackendError] = useState<string | null>(null);

  const { session } = useAuth();
  const [mode, setMode] = useState<ProofMode>('learning');
  const [concepts, setConcepts] = useState<ConceptNode[]>(SAMPLE_CONCEPTS);
  const [activeConceptId, setActiveConceptId] = useState<string>(SAMPLE_CONCEPTS[0].id);
  const [docs, setDocs] = useState<UploadedDoc[]>([]);

  React.useEffect(() => {
    if (!apiBaseUrl || !supabaseConfigured) {
      setBackendStatus('error');
      setBackendError(
        !apiBaseUrl
          ? 'VITE_API_URL is missing in frontend/.env.'
          : 'Supabase URL or anon key is missing in frontend/.env.'
      );
      return;
    }

    let cancelled = false;
    fetch(`${apiBaseUrl}/health`, { method: 'GET' })
      .then((res) => {
        if (cancelled) return;
        if (res.ok) {
          setBackendStatus('connected');
          setBackendError(null);
        } else {
          setBackendStatus('error');
          setBackendError(`Backend responded with HTTP ${res.status} at ${apiBaseUrl}/health`);
        }
      })
      .catch(() => {
        if (cancelled) return;
        setBackendStatus('error');
        setBackendError(`Cannot reach FastAPI backend at ${apiBaseUrl}. Start it with uvicorn to enable live AI & DB.`);
      });

    return () => {
      cancelled = true;
    };
  }, [apiBaseUrl, supabaseConfigured]);

  // Fetch real subjects & topics from backend /api/learning-space when authenticated
  React.useEffect(() => {
    if (!apiBaseUrl || !session?.access_token) return;
    let cancelled = false;

    const loadRealTopics = async () => {
      try {
        const headers = { Authorization: `Bearer ${session.access_token}` };
        const res = await fetch(`${apiBaseUrl}/api/learning-space`, { headers });
        if (!res.ok) return;
        const data = await res.json();
        const subjects = data.subjects ?? [];
        if (!subjects.length || cancelled) return;

        const firstSubj = subjects[0];
        const modRes = await fetch(`${apiBaseUrl}/api/learning-space/subjects/${firstSubj.id}`, { headers });
        if (!modRes.ok || cancelled) return;
        const modData = await modRes.json();

        const loaded: ConceptNode[] = [];
        const modules = modData.modules ?? [];
        for (const m of modules) {
          const mRes = await fetch(`${apiBaseUrl}/api/learning-space/modules/${m.id}`, { headers });
          if (!mRes.ok) continue;
          const mJson = await mRes.json();
          for (const t of mJson.topics ?? []) {
            loaded.push({
              id: t.id,
              unit: m.title || 'Unit',
              unitTitle: firstSubj.title || 'Subject',
              title: t.title,
              weightageMarks: 10,
              pyqFrequency: 'Medium',
              summary: t.description || `Core concepts for ${t.title} in ${firstSubj.title}.`,
              whyNeeded: `Essential topic in ${firstSubj.title}.`,
              howItWorks: [
                `Review ${t.title} in your uploaded notes.`,
                'Use Explain It Back to verify conceptual understanding.',
              ],
              example: `Refer to ${firstSubj.title} lecture notes for worked examples.`,
              importantPoints: [`Master key definitions and applications of ${t.title}.`],
              sourcePages: firstSubj.title,
              explainBackPrompt: `Explain ${t.title} in your own words as if teaching a friend.`,
              coreKeywords: t.title.toLowerCase().split(/\s+/).filter((w: string) => w.length > 3),
              commonMisconception: `Memorizing definitions of ${t.title} without understanding how it works.`,
              remediationTip: `Break ${t.title} down into cause, mechanism, and real-world application.`,
              quickQuestion: {
                prompt: `Which statement best describes ${t.title}?`,
                options: [
                  `A core concept of ${firstSubj.title}`,
                  'An unrelated topic',
                  'Not part of this syllabus',
                  'None of the above',
                ],
                correctIndex: 0,
                explanation: `${t.title} is a key topic extracted from your ${firstSubj.title} material.`,
              },
              examQuestion: `Explain ${t.title} in detail with suitable examples and key technical terms.`,
              examMarks: 6,
              examKeywords: t.title.toLowerCase().split(/\s+/).filter((w: string) => w.length > 3),
              answerStructure: ['Definition', 'Working / Mechanism', 'Example / Application'],
              modelAnswer: `A complete exam answer for ${t.title} should cover its formal definition, working principle, and a concrete example.`,
              commonMarkLoss: 'Omitting key technical terms or skipping the example.',
            });
          }
        }

        if (loaded.length > 0 && !cancelled) {
          setConcepts(loaded);
          setActiveConceptId(loaded[0].id);
        }
      } catch {
        // Keep existing state if backend is unreachable
      }
    };

    void loadRealTopics();
    return () => {
      cancelled = true;
    };
  }, [apiBaseUrl, session?.access_token]);

  // Separate Learning Mode tracking (starts empty — zero fake mastery numbers)
  const [conceptMastery, setConceptMastery] = useState<Record<string, number>>({});
  const [explainBackHistory, setExplainBackHistory] = useState<ExplainBackRecord[]>([]);

  // Separate Revision Mode tracking (NO mixing with Learning mastery)
  const [answerEvaluations, setAnswerEvaluations] = useState<AnswerEvaluationRecord[]>([]);
  const [mockExamHistory, setMockExamHistory] = useState<MockExamRecord[]>([]);

  const addDoc = (doc: UploadedDoc) => {
    setDocs((prev) => [doc, ...prev]);
  };

  const recordExplainBack = (record: ExplainBackRecord) => {
    setExplainBackHistory((prev) => [record, ...prev]);
    const pct = Math.round((record.score / record.maxScore) * 100);
    setConceptMastery((prev) => ({
      ...prev,
      [record.conceptId]: Math.min(100, Math.max(prev[record.conceptId] ?? 0, pct)),
    }));
  };

  const recordLearningQuiz = (conceptId: string, passed: boolean) => {
    setConceptMastery((prev) => {
      const current = prev[conceptId] ?? 20;
      const updated = passed ? Math.min(100, current + 18) : Math.max(10, current - 5);
      return { ...prev, [conceptId]: updated };
    });
  };

  const recordAnswerEvaluation = (record: AnswerEvaluationRecord) => {
    setAnswerEvaluations((prev) => [record, ...prev]);
  };

  const recordMockExam = (record: MockExamRecord) => {
    setMockExamHistory((prev) => [record, ...prev]);
  };

  return (
    <ProofLoopContext.Provider
      value={{
        mode,
        setMode,
        concepts,
        activeConceptId,
        setActiveConceptId,
        backendStatus,
        backendError,
        apiBaseUrl,
        supabaseConfigured,
        docs,
        addDoc,
        conceptMastery,
        explainBackHistory,
        recordExplainBack,
        recordLearningQuiz,
        answerEvaluations,
        mockExamHistory,
        recordAnswerEvaluation,
        recordMockExam,
      }}
    >
      {children}
    </ProofLoopContext.Provider>
  );
};

export const useProofLoop = () => {
  const ctx = useContext(ProofLoopContext);
  if (!ctx) throw new Error('useProofLoop must be used inside ProofLoopProvider');
  return ctx;
};
