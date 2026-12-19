import { useEffect, useState } from "react";
import { ArrowLeft, Eye, EyeOff, LockKeyhole, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAdminAuth } from "./auth/useAdminAuth";
import Button from "./components/ui/Button";
import Input from "./components/ui/Input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./components/ui/Card";

const AdminLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { signIn, isConfigured, isAdmin } = useAdminAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAdmin) navigate("/admin/dashboard", { replace: true });
  }, [isAdmin, navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setSubmitting(true);
    const formData = new FormData(event.currentTarget);
    const { error } = await signIn(formData.get("email"), formData.get("password"));
    setSubmitting(false);
    if (error) setMessage(error.message);
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#090a09] px-4 py-12 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]"
      />
      <Link
        to="/"
        className="absolute left-5 top-5 inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-white"
      >
        <ArrowLeft size={16} aria-hidden="true" /> Back to portfolio
      </Link>

      <div className="relative w-full max-w-md">
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
            <LockKeyhole size={22} aria-hidden="true" />
          </div>
          <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <Sparkles size={14} aria-hidden="true" /> Seid portfolio
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-white/55">
            Sign in to manage your portfolio content.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Admin sign in</CardTitle>
            <CardDescription>
              Use your administrator account to continue.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label
                  htmlFor="admin-email"
                  className="text-sm font-medium text-white/80"
                >
                  Email
                </label>
                <Input
                  id="admin-email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="admin-password"
                  className="text-sm font-medium text-white/80"
                >
                  Password
                </label>
                <div className="relative">
                  <Input
                    id="admin-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    className="pr-11"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute inset-y-0 right-3 text-white/45 hover:text-white"
                  >
                    {showPassword ? (
                      <EyeOff size={17} aria-hidden="true" />
                    ) : (
                      <Eye size={17} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
              {message && (
                <p
                  role="alert"
                  className="rounded-lg border border-amber-400/20 bg-amber-400/10 p-3 text-sm text-amber-200"
                >
                  {message}
                </p>
              )}
              {!isConfigured && (
                <p role="status" className="rounded-lg border border-amber-300/20 bg-amber-300/10 p-3 text-sm text-amber-100">
                  Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to .env.local, then restart the dev server.
                </p>
              )}
              <Button type="submit" className="w-full" disabled={!isConfigured || submitting}>
                {submitting ? "Signing in…" : "Sign in"}
              </Button>
            </form>
            <div className="my-5 border-t border-white/10" />
            <Link
              to="/admin/demo"
              className="block text-center text-sm text-white/60 underline-offset-4 hover:text-primary hover:underline"
            >
              Preview the dashboard demo
            </Link>
          </CardContent>
        </Card>
        <p className="mt-5 text-center text-xs text-white/45">
          Admin access is restricted to accounts approved in Supabase.
        </p>
      </div>
    </main>
  );
};

export default AdminLogin;
