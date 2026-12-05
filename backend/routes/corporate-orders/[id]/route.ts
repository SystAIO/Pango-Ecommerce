import { getSessionUser } from "../../../lib/auth";
import { isCorporateStatus } from "../../../lib/corporate-orders";
import { readCorporateOrders, writeCorporateOrders } from "../../../lib/corporate-order-store";
import { Router, type Request, type Response } from "express";

const router = Router();

/** Admin: update fulfilment status of a corporate order. */
router.patch("/:id", async (req: Request, res: Response) => {
  const session = await getSessionUser(req);
  if (!session || session.role !== "admin") {
    return res.status(403).json({ error: "Forbidden" });
  }
  const status = req.body?.status;
  if (!isCorporateStatus(status)) {
    return res.status(400).json({ error: "Invalid status" });
  }
  const orders = readCorporateOrders();
  const index = orders.findIndex((order) => order.id === req.params.id);
  if (index < 0) return res.status(404).json({ error: "Order not found" });
  orders[index] = { ...orders[index], status };
  writeCorporateOrders(orders);
  return res.json({ success: true, order: orders[index] });
});

export default router;
