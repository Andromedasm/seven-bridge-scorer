import { Routes, Route, Navigate } from "react-router-dom";
import DisplayPage from "./pages/display/DisplayPage";
import LoginPage from "./pages/admin/LoginPage";
import { AuthGate } from "./components/admin/AuthGate";
import AdminLayout from "./components/admin/AdminLayout";

import PlayersPage from "./pages/admin/PlayersPage";
import NewGamePage from "./pages/admin/NewGamePage";
import GamesListPage from "./pages/admin/GamesListPage";
import GameEditPage from "./pages/admin/GameEditPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/display" replace />} />
      <Route path="/display" element={<DisplayPage />} />

      <Route path="/admin/login" element={<LoginPage />} />

      <Route
        path="/admin"
        element={
          <AuthGate>
            <AdminLayout />
          </AuthGate>
        }
      >
        <Route index element={<Navigate to="/admin/new-game" replace />} />
        <Route path="players" element={<PlayersPage />} />
        <Route path="new-game" element={<NewGamePage />} />
        <Route path="games" element={<GamesListPage />} />
        <Route path="games/:id" element={<GameEditPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/display" replace />} />
    </Routes>
  );
}

