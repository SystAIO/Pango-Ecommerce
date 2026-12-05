"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, ArrowRight } from "lucide-react";
import AuthShell, { authInputClass, authLabelClass } from "../components/auth/AuthShell";
import GoogleButton from "../components/auth/GoogleButton";
import { useAuth } from "../context/AuthContext";

function safeNext(value: string | null): string {
  return value && value.startsWith("/") && !value.startsWith("//") ? value : "/";
}

function SignupForm() {
  const params = useSearchParams();
  const router = useRouter();
  const next = safeNext(params.get("next"));
  const { signup } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true);
    setError("");
    try {
      await signup(name, email, password);
      router.push(`/verify-email?email=${encodeURIComponent(email)}&next=${encodeURIComponent(next)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create the account");
      setBusy(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Order samples, track approvals and manage your team merchandise."
      footer={
        <>
          Already have an account?{" "}
          <Link href={`/login?next=${encodeURIComponent(next)}`} className="font-bold text-[var(--accent)] hover:underline">Sign in</Link>
        </>
      }
    >
      {error ? (
        <p className="mb-5 flex items-start gap-2 rounded-xl bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
        </p>
      ) : null}
      <div className="space-y-4">
        <label className={authLabelClass}>Full name <span className="normal-case font-normal text-slate-400">(optional)</span>
          <input className={authInputClass} value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" />
        </label>
        <label className={authLabelClass}>Email
          <input type="email" className={authInputClass} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@company.com" />
        </label>
        <label className={authLabelClass}>Password
          <input type="password" className={authInputClass} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 6 characters" />
        </label>
        <button type="button" onClick={submit} disabled={busy} className="btn-accent w-full justify-center text-sm disabled:opacity-60">
          {busy ? "Creating account…" : "Create Account"} {!busy ? <ArrowRight className="h-4 w-4" /> : null}
        </button>
        <div className="flex items-center gap-3 text-[10px] uppercase tracking-wider text-slate-400">
          <span className="h-px flex-1 bg-[var(--line)]" /> or <span className="h-px flex-1 bg-[var(--line)]" />
        </div>
        <GoogleButton next={next} />
      </div>
    </AuthShell>
  );
}

export default function SignupPage() {
  return <Suspense fallback={<div className="p-10 text-sm text-slate-500">Loading…</div>}><SignupForm /></Suspense>;
}
