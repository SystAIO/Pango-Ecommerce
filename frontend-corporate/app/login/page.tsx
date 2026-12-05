"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertCircle, ArrowRight } from "lucide-react";
import AuthShell, { authInputClass, authLabelClass } from "../components/auth/AuthShell";
import GoogleButton from "../components/auth/GoogleButton";
import { useAuth } from "../context/AuthContext";

function safeNext(value: string | null): string {
  return value && value.startsWith("/") && !value.startsWith("//") ? value : "/";
}

function LoginForm() {
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const googleError = params.get("error");
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true);
    setError("");
    try {
      await login(email, password);
      window.location.href = next;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign in");
      setBusy(false);
    }
  };

  const googleNotice = googleError
    ? "Google sign-in could not complete. Please try again or use your email and password."
    : "";

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to continue with your sample or bulk order."
      footer={
        <>
          New to Pango Corporate?{" "}
          <Link href={`/signup?next=${encodeURIComponent(next)}`} className="font-bold text-[var(--accent)] hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      {googleNotice || error ? (
        <p className="mb-5 flex items-start gap-2 rounded-xl bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {googleNotice || error}
        </p>
      ) : null}

      <div className="space-y-4">
        <label className={authLabelClass}>Email
          <input type="email" className={authInputClass} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@company.com" />
        </label>
        <label className={authLabelClass}>Password
          <input type="password" className={authInputClass} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="••••••••" />
        </label>
        <div className="text-right">
          <Link href="/forgot-password" className="text-[11px] font-bold text-[var(--accent)] hover:underline">Forgot password?</Link>
        </div>
        <button type="button" onClick={submit} disabled={busy} className="btn-accent w-full justify-center text-sm disabled:opacity-60">
          {busy ? "Signing in…" : "Sign In"} {!busy ? <ArrowRight className="h-4 w-4" /> : null}
        </button>
        <div className="flex items-center gap-3 text-[10px] uppercase tracking-wider text-slate-400">
          <span className="h-px flex-1 bg-[var(--line)]" /> or <span className="h-px flex-1 bg-[var(--line)]" />
        </div>
        <GoogleButton next={next} />
      </div>
    </AuthShell>
  );
}

export default function LoginPage() {
  return <Suspense fallback={<div className="p-10 text-sm text-slate-500">Loading…</div>}><LoginForm /></Suspense>;
}
