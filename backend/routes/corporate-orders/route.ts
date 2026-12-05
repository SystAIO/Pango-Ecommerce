import { getSessionUser } from "../../lib/auth";
import {
  sanitiseCorporateOrder,
  type CorporateOrder,
} from "../../lib/corporate-orders";
import { readCorporateOrders, writeCorporateOrders } from "../../lib/corporate-order-store";
import { Router, type Request, type Response } from "express";

const router = Router();

/** Public: the corporate checkout posts guest orders here. */
router.post("/", (req: Request, res: Response) => {
  const clean = sanitiseCorporateOrder(req.body);
  if (!clean) {
    return res.status(400).json({ error: "Order must include a name, phone and at least one item" });
  }
  try {
    const now = new Date();
    const datePart = now.toISOString().slice(0, 10).replace(/-/g, "");
    const order: CorporateOrder = {
      ...clean,
      id: `PC-${datePart}-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: now.toISOString(),
      status: "pending",
    };
    writeCorporateOrders([order, ...readCorporateOrders()].slice(0, 500));
    return res.status(201).json({ success: true, order: { ...order, logoDataUrl: "", voiceNoteDataUrl: "" } });
  } catch (error) {
    console.error("POST /api/corporate-orders error:", error);
    return res.status(500).json({ error: "Could not save the order" });
  }
});

/** Admin: list corporate orders, optionally filtered to samples or regular orders. */
router.get("/", async (req: Request, res: Response) => {
  const session = await getSessionUser(req);
  if (!session || session.role !== "admin") {
    return res.status(403).json({ error: "Forbidden" });
  }
  const filter = String(req.query.sample ?? "all");
  const orders = readCorporateOrders().filter((order) =>
    filter === "sample" ? order.isSample
    : filter === "regular" ? !order.isSample
    : true
  );
  res.json({ orders });
});

export default router;
