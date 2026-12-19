import { useEffect, useState } from "react";
import { ArrowLeft, Eye, EyeOff, LayoutDashboard, LockKeyhole, Mail, Moon, Sparkles, Sun } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAdminAuth } from "./auth/useAdminAuth";
import Button from "./components/ui/Button";

const AdminLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [theme, setTheme] = useState(() => {
    try { return window.localStorage.getItem("admin-dashboard-theme") === "light" ? "light" : "dark"; }
    catch { return "dark"; }
  });
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { window.localStorage.setItem("admin-dashboard-theme", next); } catch { /* Keep the current view usable. */ }
  };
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
    <main className={`admin-login ${theme === "light" ? "admin-login-light" : ""} relative flex min-h-svh items-center justify-center overflow-hidden px-4 pb-10 pt-24 sm:px-6`}>
      <div
        aria-hidden="true"
        className="login-glow pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full blur-[120px]"
      />
      <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 px-4 py-4 sm:px-7">
        <Link
        to="/"
        className="login-muted inline-flex items-center gap-2 text-sm transition hover:underline"
      >
        <ArrowLeft size={16} aria-hidden="true" /> Back to portfolio
        </Link>
        <button type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} className="login-theme-button inline-flex size-10 items-center justify-center rounded-xl border transition focus-visible:outline-2 focus-visible:outline-offset-2">
          {theme === "dark" ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
        </button>
      </div>

      <div className="relative w-full max-w-[480px]">
        <div className="mb-8 text-center">
          <div className="login-mark mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl border">
            <LockKeyhole size={22} aria-hidden="true" />
          </div>
          <p className="login-accent mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em]">
            <Sparkles size={14} aria-hidden="true" /> Seid portfolio
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Welcome back
          </h1>
          <p className="login-muted mt-3 text-sm sm:text-base">
            Sign in to manage your portfolio content.
          </p>
        </div>

        <section className="login-card rounded-2xl border p-5 sm:p-7">
          <div className="mb-6">
            <h2 className="text-xl font-semibold tracking-tight">Admin sign in</h2>
            <p className="login-muted mt-1 text-sm">
              Use your administrator account to continue.
            </p>
          </div>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label
                  htmlFor="admin-email"
                  className="text-sm font-medium"
                >
                  Email
                </label>
                <div className="relative">
                <Mail size={17} className="login-muted pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  id="admin-email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  placeholder="you@example.com"
                  className="login-input h-11 w-full rounded-xl border pl-10 pr-3 text-sm"
                  required
                />
                </div>
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="admin-password"
                  className="text-sm font-medium"
                >
                  Password
                </label>
                <div className="relative">
                  <LockKeyhole size={17} className="login-muted pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                  <input
                    id="admin-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    className="login-input h-11 w-full rounded-xl border pl-10 pr-11 text-sm"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="login-muted absolute inset-y-0 right-3"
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
              <Button type="submit" className="login-submit h-11 w-full rounded-xl" disabled={!isConfigured || submitting}>
                {submitting ? "Signing in…" : "Sign in"}
              </Button>
            </form>
            <div className="login-divider my-5 flex items-center gap-3" aria-hidden="true">
              <span className="flex-1 border-t" /><span className="login-muted text-xs">or</span><span className="flex-1 border-t" />
            </div>
            <Link
              to="/admin/demo"
              className="login-preview inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border px-3 text-sm font-medium transition-colors"
            >
              <LayoutDashboard size={17} aria-hidden="true" /> Preview dashboard
            </Link>
            <p className="login-muted mt-2 text-center text-xs">Explore the dashboard in read-only mode.</p>
        </section>
        <p className="login-muted mt-5 text-center text-xs">
          Admin access is restricted to accounts approved in Supabase.
        </p>
      </div>
    </main>
  );
};

export default AdminLogin;
