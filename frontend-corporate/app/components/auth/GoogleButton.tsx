/** Corporate Google sign-in — same backend endpoint, corporate host cookies. */
export default function GoogleButton({ next }: { next?: string }) {
  const href = next && next !== "/"
    ? `/api/auth/google/start?app=corporate&next=${encodeURIComponent(next)}`
    : "/api/auth/google/start?app=corporate";
  return (
    <a href={href} className="btn-ghost w-full justify-center text-sm">
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
        <path fill="#4285F4" d="M22.5 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-2 3.2-4.8 3.2-7.9Z" />
        <path fill="#34A853" d="M12 23c2.9 0 5.4-1 7.2-2.6l-3.6-2.7c-1 .7-2.2 1.1-3.6 1.1a6.4 6.4 0 0 1-6-4.4H2.3v2.8A11 11 0 0 0 12 23Z" />
        <path fill="#FBBC05" d="M6 14.4a6.6 6.6 0 0 1 0-4.2V7.4H2.3a11 11 0 0 0 0 9.9L6 14.4Z" />
        <path fill="#EA4335" d="M12 5.5c1.6 0 3 .5 4.1 1.6l3.1-3.1A11 11 0 0 0 2.3 7.4L6 10.2a6.4 6.4 0 0 1 6-4.7Z" />
      </svg>
      Continue with Google
    </a>
  );
}
