/** Google OAuth 2.0 authorization-code flow with PKCE (no extra dependency). */
import { createHash, randomBytes } from "node:crypto";

const retailSite = () => String(process.env.FRONTEND_URL || "http://localhost:3000").replace(/\/$/, "");
const corporateSite = () => String(process.env.CORPORATE_FRONTEND_URL || "https://corporate.pangoapparels.com").replace(/\/$/, "");

export function googleConfig() {
  const clientId = process.env.GOOGLE_CLIENT_ID || "";
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET || "";
  return { clientId, clientSecret, redirectUri: googleRedirectUri() };
}

/** The Next.js rewrite proxies /api/* — use the forwarded host, not 127.0.0.1. */
export function requestHost(req: {
  headers: Record<string, unknown>;
  hostname?: string;
}): string {
  const forwarded = req.headers["x-forwarded-host"];
  const value = Array.isArray(forwarded)
    ? forwarded[0]
    : typeof forwarded === "string" ? forwarded.split(",")[0] : "";
  return String(value || req.hostname || "").trim();
}

export const corporateHostname = () => new URL(corporateSite()).hostname;

export function isCorporateHost(host?: string): boolean {
  return String(host ?? "").toLowerCase().split(":")[0] === corporateHostname();
}

/** Map the incoming public host to a trusted site origin (no open redirects). */
export function siteForHost(host?: string): string {
  const retail = retailSite();
  const corporate = corporateSite();
  const key = String(host ?? "").toLowerCase().split(":")[0];
  const retailHost = new URL(retail).hostname;
  const corporateHost = new URL(corporate).hostname;
  if (key === retailHost || key === `www.${retailHost.replace(/^www\./, "")}`) return retail;
  if (key === corporateHost) return corporate;
  return retail;
}

/** Google must see the same redirect_uri at /start and /callback. */
export function googleRedirectUri(host?: string): string {
  const corporate = corporateSite();
  if (host && host.toLowerCase().split(":")[0] === new URL(corporate).hostname) {
    return `${corporate}/api/auth/google/callback`;
  }
  return process.env.GOOGLE_REDIRECT_URI || `${retailSite()}/api/auth/google/callback`;
}

export const isGoogleConfigured = () => {
  const { clientId, clientSecret } = googleConfig();
  return Boolean(clientId && clientSecret);
};

const base64url = (value: Buffer) =>
  value.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

export function googlePkce() {
  const verifier = base64url(randomBytes(32));
  const challenge = base64url(createHash("sha256").update(verifier).digest());
  return { verifier, challenge };
}

export function newState(): string {
  return randomBytes(16).toString("hex");
}

export function googleAuthorizeUrl(state: string, codeChallenge: string, host?: string): string {
  const { clientId } = googleConfig();
  const redirectUri = googleRedirectUri(host);
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "openid email profile",
    state,
    code_challenge: codeChallenge,
    code_challenge_method: "S256",
    access_type: "online",
    prompt: "select_account",
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}

export type GoogleProfile = {
  sub: string;
  email: string;
  name: string;
  emailVerified: boolean;
};

export async function exchangeGoogleCode(
  code: string,
  codeVerifier: string,
  host?: string
): Promise<GoogleProfile | null> {
  const { clientId, clientSecret } = googleConfig();
  const redirectUri = googleRedirectUri(host);
  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      code,
      code_verifier: codeVerifier,
      grant_type: "authorization_code",
      redirect_uri: redirectUri,
    }).toString(),
  });
  if (!tokenRes.ok) return null;
  const tokens = (await tokenRes.json()) as { access_token?: string };
  if (!tokens.access_token) return null;

  const infoRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
    headers: { Authorization: `Bearer ${tokens.access_token}` },
  });
  if (!infoRes.ok) return null;
  const info = (await infoRes.json()) as {
    sub?: string;
    email?: string;
    name?: string;
    email_verified?: boolean;
  };
  if (!info.sub || !info.email) return null;
  return {
    sub: info.sub,
    email: String(info.email).toLowerCase(),
    name: String(info.name || info.email.split("@")[0]),
    emailVerified: info.email_verified === true,
  };
}
