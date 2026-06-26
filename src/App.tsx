import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ListeningDashboard from './pages/ListeningDashboard';
import PracticeSetup from './pages/PracticeSetup';
import PracticeSession from './pages/PracticeSession';
import PracticeSummary from './pages/PracticeSummary';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/listening" element={<ListeningDashboard />} />
      <Route path="/listening/setup" element={<PracticeSetup />} />
      <Route path="/listening/practice" element={<PracticeSession />} />
      <Route path="/listening/summary" element={<PracticeSummary />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
