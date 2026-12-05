"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, ArrowRight } from "lucide-react";
import AuthShell, { authInputClass, authLabelClass } from "../components/auth/AuthShell";

function ResetForm() {
  const params = useSearchParams();
  const router = useRouter();
  const token = params.get("token") ?? "";
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ token, password }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(data.error || "Could not reset the password");
      router.push("/login?reset=1");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not reset the password");
      setBusy(false);
    }
  };

  return (
    <AuthShell title="Choose a new password" subtitle="Use at least 6 characters." footer={<Link href="/login" className="font-bold text-[var(--accent)] hover:underline">Back to sign in</Link>}>
      {error ? <p className="mb-5 flex items-start gap-2 rounded-xl bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700"><AlertCircle className="mt-0.5 h-4 w-4" /> {error}</p> : null}
      <div className="space-y-4">
        <label className={authLabelClass}>New password
          <input type="password" className={authInputClass} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="••••••••" />
        </label>
        <button type="button" onClick={submit} disabled={busy || !password || !token} className="btn-accent w-full justify-center text-sm disabled:opacity-60">
          {busy ? "Saving…" : "Reset Password"} {!busy ? <ArrowRight className="h-4 w-4" /> : null}
        </button>
      </div>
    </AuthShell>
  );
}

export default function ResetPasswordPage() {
  return <Suspense fallback={<div className="p-10 text-sm text-slate-500">Loading…</div>}><ResetForm /></Suspense>;
}
