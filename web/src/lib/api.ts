export type ApiError = { error: { code: string; message: string; details?: unknown } };

const API_BASE = import.meta.env.VITE_API_BASE as string;

async function readJson(res: Response) {
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

export async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) }
  });

  if (!res.ok) {
    const data = (await readJson(res)) as ApiError | null;
    const msg = data?.error?.message ?? `HTTP ${res.status}`;
    throw new Error(msg);
  }

  return (await readJson(res)) as T;
}

export const api = {
  me: () => fetchJson<{ authenticated: boolean; user?: { id: number; username: string } }>("/api/auth/me"),
  login: (username: string, password: string) =>
    fetchJson<{ ok: true }>("/api/auth/login", { method: "POST", body: JSON.stringify({ username, password }) }),
  logout: () => fetchJson<{ ok: true }>("/api/auth/logout", { method: "POST" }),

  players: () => fetchJson<{ players: { id: number; name: string }[] }>("/api/players"),
  updatePlayer: (id: number, name: string) =>
    fetchJson<{ player: { id: number; name: string } }>(`/api/players/${id}`, { method: "PUT", body: JSON.stringify({ name }) }),
  resetPlayers: () => fetchJson<{ ok: true }>("/api/players/reset", { method: "POST" }),

  createGame: (payload: any) => fetchJson<{ game_id: number }>("/api/games", { method: "POST", body: JSON.stringify(payload) }),
  listGames: (limit: number, offset: number) => fetchJson<any>(`/api/games?limit=${limit}&offset=${offset}`),
  getGame: (id: number) => fetchJson<any>(`/api/games/${id}`),
  updateGame: (id: number, payload: any) => fetchJson<{ ok: true }>(`/api/games/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteGame: (id: number) => fetchJson<{ ok: true }>(`/api/games/${id}`, { method: "DELETE" }),

  scoreboard: (scope: "today" | "all") => fetchJson<any>(`/api/scoreboard?scope=${scope}`)
};

