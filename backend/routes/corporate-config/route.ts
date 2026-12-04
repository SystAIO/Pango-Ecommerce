import { getSessionUser } from "../../lib/auth";
import {
  DEFAULT_CORPORATE_CONFIG,
  mergeCorporateConfig,
} from "../../lib/corporate-config";
import { readCorporateConfig, writeCorporateConfig } from "../../lib/corporate-store";
import { Router, type Request, type Response } from "express";

const router = Router();

/** Public: the corporate site loads this on the server to render its content. */
router.get("/", (_req: Request, res: Response) => {
  const config = mergeCorporateConfig(readCorporateConfig() ?? DEFAULT_CORPORATE_CONFIG);
  res.json(config);
});

/** Admin only: replace the subdomain settings and the four homepage cards. */
router.put("/", async (req: Request, res: Response) => {
  const session = await getSessionUser(req);
  if (!session || session.role !== "admin") {
    return res.status(403).json({ error: "Forbidden" });
  }
  if (!req.body || typeof req.body !== "object") {
    return res.status(400).json({ error: "Invalid config" });
  }
  try {
    const merged = mergeCorporateConfig(req.body);
    writeCorporateConfig(merged);
    return res.json({ success: true, config: merged });
  } catch (error) {
    console.error("PUT /api/corporate-config error:", error);
    return res.status(500).json({ error: "Could not save corporate settings" });
  }
});

export default router;
