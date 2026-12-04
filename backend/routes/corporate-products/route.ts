import { getSessionUser } from "../../lib/auth";
import {
  DEFAULT_PRODUCT_PAGES,
  mergeProductPages,
} from "../../lib/corporate-products-config";
import { readProductPages, writeProductPages } from "../../lib/corporate-products-store";
import { Router, type Request, type Response } from "express";

const router = Router();

/** Public: corporate product pages load this on the server. */
router.get("/", (_req: Request, res: Response) => {
  res.json(mergeProductPages(readProductPages() ?? DEFAULT_PRODUCT_PAGES));
});

/** Admin only: replace any or all of the three product page configs. */
router.put("/", async (req: Request, res: Response) => {
  const session = await getSessionUser(req);
  if (!session || session.role !== "admin") {
    return res.status(403).json({ error: "Forbidden" });
  }
  if (!req.body || typeof req.body !== "object") {
    return res.status(400).json({ error: "Invalid config" });
  }
  try {
    const merged = mergeProductPages(req.body);
    writeProductPages(merged);
    return res.json({ success: true, config: merged });
  } catch (error) {
    console.error("PUT /api/corporate-products error:", error);
    return res.status(500).json({ error: "Could not save product pages" });
  }
});

export default router;
