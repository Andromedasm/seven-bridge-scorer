import type { PropsWithChildren } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export function AuthGate({ children }: PropsWithChildren) {
  const { loading, authenticated } = useAuth();
  if (loading) return <div className="p-6">Loading...</div>;
  if (!authenticated) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}

