import { api } from './client';
import { LeaderboardEntry } from '../types/leaderboard';

export async function fetchTodayLeaderboard(): Promise<LeaderboardEntry[]> {
  const res = await api.get('/leaderboard/today');
  return res.data.entries as LeaderboardEntry[];
}

export async function fetchAllLeaderboard(): Promise<LeaderboardEntry[]> {
  const res = await api.get('/leaderboard/all');
  return res.data.entries as LeaderboardEntry[];
}

