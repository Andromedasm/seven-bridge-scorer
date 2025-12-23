import { useEffect, useState } from "react";
import { api } from "../lib/api";

export function useAuth() {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  async function refresh() {
    setLoading(true);
    try {
      const r = await api.me();
      setAuthenticated(r.authenticated);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void refresh(); }, []);

  return { loading, authenticated, refresh };
}

