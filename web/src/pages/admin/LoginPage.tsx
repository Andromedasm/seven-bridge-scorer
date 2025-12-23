import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../lib/api";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { ErrorCard } from "../../components/ui";

export default function LoginPage() {
  const nav = useNavigate();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [errMsg, setErrMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErrMsg(null);
    try {
      await api.login(username, password);
      nav("/admin/new-game");
    } catch (e: any) {
      setErrMsg(e.message ?? "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-full bg-base-200 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm">
        <Card className="shadow-xl shadow-black/5">
          <CardHeader>
            <CardTitle>Admin</CardTitle>
            <CardDescription>Login to manage players and games.</CardDescription>
          </CardHeader>
          <CardContent>
            {errMsg ? (
              <div className="mb-3">
                <ErrorCard message={errMsg} />
              </div>
            ) : null}

            <form onSubmit={submit} className="space-y-3">
              <div>
                <div className="text-sm font-medium mb-1">Username</div>
                <Input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" />
              </div>
              <div>
                <div className="text-sm font-medium mb-1">Password</div>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
              </div>

              <Button className="w-full" disabled={loading}>
                {loading ? "Signing in..." : "Sign in"}
              </Button>
            </form>
          </CardContent>
          <CardFooter>
            <div className="text-xs opacity-60">
              Cookie-based auth · sameSite=strict
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

