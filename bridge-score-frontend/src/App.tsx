import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import ScoreboardPage from './routes/ScoreboardPage';
import PlayerManagementPage from './routes/PlayerManagementPage';
import RoundsHistoryPage from './routes/RoundsHistoryPage';
import NewRoundPage from './routes/NewRoundPage';

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Navigate to="/scoreboard" replace />} />
        <Route path="/scoreboard" element={<ScoreboardPage />} />
        <Route path="/players" element={<PlayerManagementPage />} />
        <Route path="/rounds" element={<RoundsHistoryPage />} />
        <Route path="/score" element={<NewRoundPage />} />
        <Route path="*" element={<Navigate to="/scoreboard" replace />} />
      </Route>
    </Routes>
  );
}

