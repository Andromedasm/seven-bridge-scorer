import { api } from './client';
import { Round, RoundResult } from '../types/round';

export async function fetchRounds(params: { page: number; pageSize: number }) {
  const res = await api.get('/rounds', { params });
  return res.data as { page: number; pageSize: number; total: number; rounds: Round[] };
}

export async function fetchRound(id: number) {
  const res = await api.get(`/rounds/${id}`);
  return res.data as { round: Round; results: RoundResult[] };
}

export async function createRound(input: {
  multiplier: 1 | 2 | 3;
  results: Array<{ playerId: number; rank: 1 | 2 | 3 | 4 }>;
}) {
  const res = await api.post('/rounds', input);
  return res.data as { round: Round; results: RoundResult[] };
}

export async function updateRound(
  id: number,
  patch: {
    multiplier?: 1 | 2 | 3;
    isVoid?: boolean;
    results?: Array<{ playerId: number; rank: 1 | 2 | 3 | 4 }>;
  }
) {
  const res = await api.patch(`/rounds/${id}`, patch);
  return res.data as { round: Round; results: RoundResult[] };
}

