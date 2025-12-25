import { api } from './client';
import { Player } from '../types/player';

export async function fetchPlayers(includeInactive = false): Promise<Player[]> {
  const res = await api.get('/players', { params: { includeInactive } });
  return res.data.players as Player[];
}

export async function createPlayer(name: string): Promise<Player> {
  const res = await api.post('/players', { name });
  return res.data.player as Player;
}

export async function updatePlayer(id: number, patch: { name?: string }): Promise<Player> {
  const res = await api.patch(`/players/${id}`, patch);
  return res.data.player as Player;
}

export async function deletePlayer(id: number): Promise<Player> {
  const res = await api.delete(`/players/${id}`);
  return res.data.player as Player;
}

