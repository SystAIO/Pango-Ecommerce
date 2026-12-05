/** Corporate storefront orders — stored locally until a corporate order table is added. */

export const CORPORATE_ORDER_STATUSES = [
  "pending", "processing", "shipped", "delivered", "cancelled",
] as const;

export type CorporateOrderStatus = (typeof CORPORATE_ORDER_STATUSES)[number];

export type CorporateOrderItem = {
  productSlug: string;
  productName: string;
  title: string;
  color: string;
  fabric: string;
  size: string;
  quantity: number;
  mrp: number;
};

export type CorporateOrder = {
  id: string;
  createdAt: string;
  status: CorporateOrderStatus;
  isSample: boolean;
  customer: Record<string, string>;
  items: CorporateOrderItem[];
  totals: Record<string, number>;
  logoDataUrl: string;
  voiceNoteDataUrl: string;
  additionalMessage: string;
};

function obj(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function str(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function number(value: unknown, fallback = 0): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

/** Logo and voice note arrive as data URLs; cap them so a single order cannot bloat the store. */
function media(value: unknown, maxChars: number): string {
  const raw = str(value, maxChars);
  return /^data:(image|audio)\/[^;]+;base64,[A-Za-z0-9+/=\s]+$/i.test(raw) ? raw : "";
}

const CUSTOMER_FIELDS = [
  "fullName", "email", "phone", "company", "gstin", "addressType",
  "line1", "line2", "city", "state", "pincode",
];

export function sanitiseCorporateOrder(value: unknown): Omit<CorporateOrder, "id" | "createdAt" | "status"> | null {
  const raw = obj(value);
  const customerRaw = obj(raw.customer);
  const totalsRaw = obj(raw.totals);
  const customer: Record<string, string> = {};
  for (const field of CUSTOMER_FIELDS) customer[field] = str(customerRaw[field], 300);

  if (!customer.fullName || !customer.phone) return null;

  const items: CorporateOrderItem[] = (Array.isArray(raw.items) ? raw.items : [])
    .slice(0, 50)
    .map((entry) => {
      const item = obj(entry);
      return {
        productSlug: str(item.productSlug, 40),
        productName: str(item.productName, 160),
        title: str(item.title, 240),
        color: str(item.color, 80),
        fabric: str(item.fabric, 80),
        size: str(item.size, 20),
        quantity: Math.max(1, Math.round(number(item.quantity, 1))),
        mrp: Math.max(0, number(item.mrp)),
      };
    });
  if (!items.length) return null;

  const totals: Record<string, number> = {};
  for (const field of ["pieces", "mrpTotal", "subtotal", "discount", "total", "savings"]) {
    totals[field] = number(totalsRaw[field]);
  }

  return {
    isSample: raw.isSample === true,
    customer,
    items,
    totals,
    logoDataUrl: media(raw.logoDataUrl, 16 * 1024 * 1024),
    voiceNoteDataUrl: media(raw.voiceNoteDataUrl, 16 * 1024 * 1024),
    additionalMessage: str(raw.additionalMessage, 2000),
  };
}

export function isCorporateStatus(value: unknown): value is CorporateOrderStatus {
  return typeof value === "string" && (CORPORATE_ORDER_STATUSES as readonly string[]).includes(value);
}
