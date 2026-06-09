import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { loginAdmin, ApiError } from "@lib/admin-api";

export function SignIn() {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState(import.meta.env.VITE_ADMIN_EMAIL ?? "");
  const [password, setPassword] = useState(import.meta.env.VITE_ADMIN_PASSWORD ?? "");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      await loginAdmin({ identifier, password });
      navigate("/", { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to sign in");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="admin-auth-shell flex h-screen w-full items-center justify-center overflow-hidden p-5">
      <div className="admin-auth-card w-full max-w-[420px] rounded-lg border px-8 py-9 sm:px-10">
        <div className="mb-8 flex items-center justify-between gap-4">
          <img src="/koilink-logo.png" alt="Koilink" className="h-11 w-44 object-contain object-left" />
          <span className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-semibold text-primary">
            Admin
          </span>
        </div>

        <div className="mb-6">
          <h1 className="text-[26px] font-bold leading-tight text-foreground">Sign in</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="identifier" className="block text-sm font-medium text-foreground">
              Email or phone
            </label>
            <input
              id="identifier"
              value={identifier}
              onChange={(event) => setIdentifier(event.target.value)}
              placeholder="admin@koilink.dev"
              required
              className="h-12 w-full rounded-md border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-medium text-foreground">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                placeholder="Admin@123"
                className="h-12 w-full rounded-md border border-border bg-background px-4 pr-11 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error ? (
            <div className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={isLoading}
            className="koilink-primary-button mt-7 flex h-14 w-full items-center justify-center gap-2 rounded-md px-4 text-base font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                Signing in...
              </>
            ) : (
              <>
                <ArrowRight className="h-4 w-4" />
                Sign in
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
