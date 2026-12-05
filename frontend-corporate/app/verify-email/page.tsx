"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, ArrowRight } from "lucide-react";
import AuthShell, { authInputClass, authLabelClass } from "../components/auth/AuthShell";
import { useAuth } from "../context/AuthContext";

function VerifyForm() {
  const params = useSearchParams();
  const router = useRouter();
  const { refreshUser } = useAuth();
  const email = params.get("email") ?? "";
  const nextParam = params.get("next") ?? "/";
  const next = nextParam.startsWith("/") && !nextParam.startsWith("//") ? nextParam : "/";
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/auth/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, otp }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(data.error || "Could not verify the code");
      await refreshUser();
      window.location.href = next;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not verify the code");
      setBusy(false);
    }
  };

  return (
    <AuthShell title="Verify your email" subtitle={`We sent a 6-digit code to ${email || "your inbox"}.`}>
      {error ? <p className="mb-5 flex items-start gap-2 rounded-xl bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700"><AlertCircle className="mt-0.5 h-4 w-4" /> {error}</p> : null}
      <div className="space-y-4">
        <label className={authLabelClass}>Verification code
          <input inputMode="numeric" maxLength={6} className={`${authInputClass} text-center text-2xl tracking-[0.4em]`} value={otp} onChange={(event) => setOtp(event.target.value.replace(/\D/g, ""))} placeholder="000000" />
        </label>
        <button type="button" onClick={submit} disabled={busy || otp.length !== 6} className="btn-accent w-full justify-center text-sm disabled:opacity-60">
          {busy ? "Verifying…" : "Verify & Continue"} {!busy ? <ArrowRight className="h-4 w-4" /> : null}
        </button>
      </div>
    </AuthShell>
  );
}

export default function VerifyEmailPage() {
  return <Suspense fallback={<div className="p-10 text-sm text-slate-500">Loading…</div>}><VerifyForm /></Suspense>;
}
