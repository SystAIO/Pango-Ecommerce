import {
  googleAuthorizeUrl,
  googlePkce,
  corporateHostname,
  isCorporateHost,
  isGoogleConfigured,
  newState,
  requestHost,
  siteForHost,
} from "../../../../lib/google-auth";
import { Router, type Request, type Response } from "express";

const router = Router();

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  maxAge: 10 * 60 * 1000,
  path: "/",
};

/** GET /api/auth/google/start */
router.get("/", (req: Request, res: Response) => {
  const host = requestHost(req);
  const corporate = req.query.app === "corporate" || isCorporateHost(host);
  const effectiveHost = corporate ? corporateHostname() : host;
  const site = siteForHost(effectiveHost);
  if (!isGoogleConfigured()) {
    return res.redirect(`${site}/login?error=google_not_configured`);
  }
  const state = newState();
  const { verifier, challenge } = googlePkce();
  const next = String(req.query.next ?? "");
  // Only same-origin paths are honoured after sign-in.
  if (next.startsWith("/") && !next.startsWith("//")) {
    res.cookie("google_oauth_next", next, cookieOptions);
  }
  if (corporate) res.cookie("google_oauth_site", "corporate", cookieOptions);
  res.cookie("google_oauth_state", state, cookieOptions);
  res.cookie("google_oauth_verifier", verifier, cookieOptions);
  return res.redirect(googleAuthorizeUrl(state, challenge, effectiveHost));
});

export default router;
