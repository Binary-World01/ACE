import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProofLoopProvider } from './contexts/ProofLoopContext';
import { AceShell, type AceRoute } from './components/ace/AceShell';
import { CommandHubPage } from './pages/ace/CommandHubPage';
import { ProofLoopPage } from './pages/ace/ProofLoopPage';
import { SecureVaultPage } from './pages/ace/SecureVaultPage';
import { StudyStudioPage } from './pages/ace/StudyStudioPage';
import { LearningEvidencePage } from './pages/ace/LearningEvidencePage';
import { ExamPerformancePage } from './pages/ace/ExamPerformancePage';
import { AuthPage } from './pages/ace/AuthPage';
import { LibraryPage } from './pages/LibraryPage';
import { LearningSpacePage } from './pages/LearningSpacePage';
import { KnowledgeNetworkPage } from './pages/KnowledgeNetworkPage';
import { TutorPage } from './pages/TutorPage';
import { AssessmentsPage } from './pages/AssessmentsPage';
import { DiagramPracticePage } from './pages/DiagramPracticePage';

export function App() {
  const [route, setRoute] = useState<AceRoute>('hub');

  const renderPage = () => {
    switch (route) {
      case 'proofloop':
        return <ProofLoopPage />;
      case 'vault':
        return <SecureVaultPage />;
      case 'studio':
        return <StudyStudioPage />;
      case 'learning-stats':
        return <LearningEvidencePage />;
      case 'revision-stats':
        return <ExamPerformancePage />;
      case 'library':
        return <LibraryPage />;
      case 'learning-space':
        return <LearningSpacePage />;
      case 'knowledge-network':
        return <KnowledgeNetworkPage />;
      case 'tutor':
        return <TutorPage />;
      case 'assessments':
        return <AssessmentsPage />;
      case 'diagrams':
        return <DiagramPracticePage />;
      case 'auth':
        return <AuthPage onSuccess={() => setRoute('library')} />;
      case 'hub':
      default:
        return <CommandHubPage onNavigate={setRoute} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <BrowserRouter>
          <ProofLoopProvider>
            <AceShell activeRoute={route} onNavigate={setRoute}>
              {renderPage()}
            </AceShell>
          </ProofLoopProvider>
        </BrowserRouter>
      </AuthProvider>
    </MotionConfig>
  );
}

export default App;
