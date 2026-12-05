"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import AuthShell, { authInputClass, authLabelClass } from "../components/auth/AuthShell";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true);
    try {
      await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email }),
      });
      setSent(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell
      title="Reset your password"
      subtitle="Enter your email and we'll send a reset link if an account exists."
      footer={<Link href="/login" className="font-bold text-[var(--accent)] hover:underline">Back to sign in</Link>}
    >
      {sent ? (
        <div className="rounded-xl bg-emerald-50 p-5 text-sm text-emerald-700">
          <CheckCircle2 className="mb-2 h-6 w-6" />
          If an account exists for that email, a reset link has been sent. Check your inbox and spam folder.
        </div>
      ) : (
        <div className="space-y-4">
          <label className={authLabelClass}>Email
            <input type="email" className={authInputClass} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@company.com" />
          </label>
          <button type="button" onClick={submit} disabled={busy || !email} className="btn-accent w-full justify-center text-sm disabled:opacity-60">
            {busy ? "Sending…" : "Send reset link"} {!busy ? <ArrowRight className="h-4 w-4" /> : null}
          </button>
        </div>
      )}
    </AuthShell>
  );
}
