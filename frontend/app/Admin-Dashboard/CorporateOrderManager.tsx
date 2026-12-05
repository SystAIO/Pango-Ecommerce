"use client";

/** Admin → Manage Corporate → Order Details: corporate orders, samples and media. */

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Download, FileText, Loader2, Mic, Package, Printer, RefreshCw, Search, Truck, Wallet, X,
} from "lucide-react";

type OrderItem = {
  productSlug: string;
  productName: string;
  title: string;
  color: string;
  fabric: string;
  size: string;
  quantity: number;
  mrp: number;
};

type CorporateOrder = {
  id: string;
  createdAt: string;
  status: string;
  isSample: boolean;
  customer: Record<string, string>;
  items: OrderItem[];
  totals: Record<string, number>;
  logoDataUrl: string;
  voiceNoteDataUrl: string;
  additionalMessage: string;
};

const STATUSES = ["pending", "processing", "shipped", "delivered", "cancelled"];
const FILTERS = [
  { id: "all", label: "All orders" },
  { id: "sample", label: "Samples" },
  { id: "regular", label: "Regular orders" },
];
const PAGE = 10;

const inr = (value: number) => `₹${(value || 0).toLocaleString("en-IN")}`;
const statusTone = (status: string) =>
  status === "delivered" ? "bg-emerald-50 text-emerald-700"
    : status === "shipped" ? "bg-sky-50 text-sky-700"
      : status === "processing" ? "bg-violet-50 text-violet-700"
        : status === "cancelled" ? "bg-rose-50 text-rose-700"
          : "bg-amber-50 text-amber-700";

function download(dataUrl: string, filename: string) {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function StatCard({ label, value, icon: Icon, tone }: { label: string; value: string; icon: typeof Package; tone: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div><p className="text-[10px] font-black uppercase tracking-wider text-slate-400">{label}</p><p className="mt-1 text-xl font-black text-slate-900">{value}</p></div>
        <span className={`rounded-xl p-2 ${tone}`}><Icon className="h-5 w-5" /></span>
      </div>
    </div>
  );
}

export default function CorporateOrderManager() {
  const [orders, setOrders] = useState<CorporateOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<CorporateOrder | null>(null);
  const [printing, setPrinting] = useState<CorporateOrder | null>(null);
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/corporate-orders?sample=${filter}`, { credentials: "include" });
      const data = (await response.json()) as { orders?: CorporateOrder[]; error?: string };
      if (!response.ok) throw new Error(data.error || "Could not load orders");
      setOrders(data.orders ?? []);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Could not load orders");
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => { void load(); }, [load]);

  const filtered = useMemo(() => orders.filter((order) => {
    if (status !== "all" && order.status !== status) return false;
    if (search) {
      const hay = `${order.id} ${order.customer.fullName} ${order.customer.email} ${order.customer.phone} ${order.items.map((item) => item.title).join(" ")}`.toLowerCase();
      if (!hay.includes(search.toLowerCase())) return false;
    }
    return true;
  }), [orders, status, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE, safePage * PAGE);

  const updateStatus = async (order: CorporateOrder, next: string) => {
    try {
      const response = await fetch(`/api/corporate-orders/${encodeURIComponent(order.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ status: next }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(data.error || "Could not update status");
      setOrders((prev) => prev.map((item) => (item.id === order.id ? { ...item, status: next } : item)));
      setSelected((prev) => (prev?.id === order.id ? { ...prev, status: next } : prev));
      setNotice("Order status updated.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Could not update status");
    }
  };

  if (loading) {
    return <div className="rounded-2xl bg-white p-8 text-xs text-slate-500"><Loader2 className="mr-2 inline h-4 w-4 animate-spin" />Loading corporate orders…</div>;
  }

  const value = orders.filter((order) => order.status !== "cancelled").reduce((sum, order) => sum + (order.totals.total || 0), 0);

  return (
    <div className="space-y-6">
      <style>{`@media print { body * { visibility: hidden !important; } .printable, .printable * { visibility: visible !important; } .printable { position: absolute; left: 0; top: 0; width: 100%; background: white; padding: 24px; } }`}</style>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-slate-900">Corporate Order Details</h2>
          <p className="mt-1 text-xs text-slate-500">Sample and bulk orders with the client&apos;s logo, voice note and message — viewable, downloadable and printable.</p>
          {notice ? <p className="mt-1 text-[11px] font-semibold text-orange-600">{notice}</p> : null}
        </div>
        <button type="button" onClick={() => void load()} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"><RefreshCw className="h-4 w-4" /> Refresh</button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total orders" value={String(orders.length)} icon={Package} tone="bg-orange-50 text-orange-600" />
        <StatCard label="Samples" value={String(orders.filter((order) => order.isSample).length)} icon={FileText} tone="bg-violet-50 text-violet-600" />
        <StatCard label="To process" value={String(orders.filter((order) => ["pending", "processing"].includes(order.status)).length)} icon={Truck} tone="bg-amber-50 text-amber-600" />
        <StatCard label="Order value" value={inr(value)} icon={Wallet} tone="bg-emerald-50 text-emerald-600" />
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => { setFilter(item.id); setPage(1); }}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${filter === item.id ? "bg-orange-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
            >
              {item.label}
            </button>
          ))}
          <label className="relative ml-auto min-w-[200px] flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search order no, customer, phone or product…" className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-xs outline-none focus:border-orange-500" />
          </label>
          <select value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }} className="rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold">
            <option value="all">All statuses</option>
            {STATUSES.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-xs">
            <thead className="border-b border-slate-200 text-[10px] uppercase text-slate-400">
              <tr><th className="py-3">Order</th><th>Customer</th><th>Type</th><th>Items</th><th>Total</th><th>Status</th><th>Date</th><th /></tr>
            </thead>
            <tbody>
              {visible.map((order) => (
                <tr key={order.id} className="border-b border-slate-100 last:border-0">
                  <td className="py-3 font-mono font-bold text-slate-800">{order.id}</td>
                  <td><p className="font-bold text-slate-800">{order.customer.fullName}</p><p className="text-[10px] text-slate-400">{order.customer.phone}</p></td>
                  <td><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${order.isSample ? "bg-violet-50 text-violet-700" : "bg-slate-100 text-slate-600"}`}>{order.isSample ? "Sample" : "Bulk"}</span></td>
                  <td>{order.items.length} lines · {order.totals.pieces || 0} pcs</td>
                  <td className="font-bold text-slate-800">{inr(order.totals.total)}</td>
                  <td><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${statusTone(order.status)}`}>{order.status}</span></td>
                  <td className="text-slate-400">{new Date(order.createdAt).toLocaleDateString("en-IN")}</td>
                  <td><button type="button" onClick={() => setSelected(order)} className="rounded-lg border border-slate-200 px-3 py-1.5 text-[10px] font-bold text-slate-600 hover:bg-slate-50">View</button></td>
                </tr>
              ))}
              {visible.length === 0 ? <tr><td colSpan={8} className="py-10 text-center text-slate-400">No corporate orders found.</td></tr> : null}
            </tbody>
          </table>
        </div>
        {totalPages > 1 ? (
          <div className="mt-4 flex items-center justify-end gap-2">
            <button type="button" disabled={safePage === 1} onClick={() => setPage(safePage - 1)} className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold disabled:opacity-40">Previous</button>
            <span className="text-xs text-slate-500">Page {safePage} of {totalPages}</span>
            <button type="button" disabled={safePage === totalPages} onClick={() => setPage(safePage + 1)} className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold disabled:opacity-40">Next</button>
          </div>
        ) : null}
      </div>

      {selected ? (
        <div className="fixed inset-0 z-[80] flex justify-end" role="dialog" aria-modal="true">
          <button type="button" aria-label="Close" onClick={() => setSelected(null)} className="absolute inset-0 bg-black/50" />
          <aside className="relative h-full w-full max-w-xl overflow-y-auto bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-lg font-black text-slate-900">{selected.id}</p>
                <p className="mt-1 text-[11px] text-slate-500">{new Date(selected.createdAt).toLocaleString("en-IN")} · {selected.isSample ? "Sample order" : "Bulk order"}</p>
              </div>
              <button type="button" onClick={() => setSelected(null)} className="rounded-full p-2 text-slate-500 hover:bg-slate-100"><X className="h-5 w-5" /></button>
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-[10px] font-black uppercase text-slate-400">Status</p>
              <select value={selected.status} onChange={(event) => void updateStatus(selected, event.target.value)} className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold">
                {STATUSES.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>

            <section className="mt-5">
              <h3 className="text-xs font-black uppercase text-slate-700">Customer & delivery</h3>
              <div className="mt-2 grid gap-2 text-xs text-slate-600 sm:grid-cols-2">
                <p><strong className="text-slate-800">Name:</strong> {selected.customer.fullName}</p>
                <p><strong className="text-slate-800">Phone:</strong> {selected.customer.phone}</p>
                <p><strong className="text-slate-800">Email:</strong> {selected.customer.email}</p>
                <p><strong className="text-slate-800">Company:</strong> {selected.customer.company || "—"}</p>
                <p><strong className="text-slate-800">GSTIN:</strong> {selected.customer.gstin || "—"}</p>
                <p><strong className="text-slate-800">Pincode:</strong> {selected.customer.pincode}</p>
                <p className="sm:col-span-2"><strong className="text-slate-800">Address:</strong> {selected.customer.line1}, {selected.customer.line2}, {selected.customer.city}, {selected.customer.state}</p>
              </div>
            </section>

            <section className="mt-5">
              <h3 className="text-xs font-black uppercase text-slate-700">Items</h3>
              <div className="mt-2 space-y-2">
                {selected.items.map((item, index) => (
                  <div key={index} className="rounded-lg border border-slate-200 px-3 py-2 text-xs">
                    <p className="font-bold text-slate-800">{item.title}</p>
                    <p className="mt-1 text-slate-500">{item.color}{item.fabric ? ` · ${item.fabric}` : ""} · {item.size} × {item.quantity}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-5">
              <h3 className="text-xs font-black uppercase text-slate-700">Client artwork & instructions</h3>
              {selected.logoDataUrl ? (
                <div className="mt-2 rounded-xl border border-slate-200 p-3">
                  <div className="relative h-40 w-full overflow-hidden rounded-lg bg-slate-50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={selected.logoDataUrl} alt="Client logo" className="h-full w-full object-contain" />
                  </div>
                  <button type="button" onClick={() => download(selected.logoDataUrl, `${selected.id}-logo.png`)} className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold text-orange-600"><Download className="h-3.5 w-3.5" /> Download logo</button>
                </div>
              ) : <p className="mt-2 text-xs text-slate-400">No logo uploaded.</p>}

              {selected.voiceNoteDataUrl ? (
                <div className="mt-3 rounded-xl border border-slate-200 p-3">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-slate-700"><Mic className="h-4 w-4 text-orange-600" /> Voice note</p>
                  <audio controls src={selected.voiceNoteDataUrl} className="mt-2 h-9 w-full" />
                  <button type="button" onClick={() => download(selected.voiceNoteDataUrl, `${selected.id}-voice.webm`)} className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold text-orange-600"><Download className="h-3.5 w-3.5" /> Download recording</button>
                </div>
              ) : null}

              <div className="mt-3 rounded-xl border border-slate-200 p-3">
                <p className="text-xs font-bold text-slate-700">Additional message</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{selected.additionalMessage || "—"}</p>
              </div>
            </section>

            <div className="mt-5 flex gap-2">
              <button type="button" onClick={() => { setPrinting(selected); window.print(); }} className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white"><Printer className="h-4 w-4" /> Print order</button>
              <button type="button" onClick={() => setSelected(null)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600">Close</button>
            </div>
          </aside>
        </div>
      ) : null}

      {printing ? (
        <div className="printable fixed inset-0 z-[90] overflow-y-auto bg-white p-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-xl font-black">Pango Corporate — Order {printing.id}</h1>
              <p className="mt-1 text-xs text-slate-500">{new Date(printing.createdAt).toLocaleString("en-IN")} · {printing.isSample ? "Sample" : "Bulk order"}</p>
            </div>
            <button type="button" onClick={() => setPrinting(null)} className="rounded-full p-2 text-slate-500 hover:bg-slate-100"><X className="h-5 w-5" /></button>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <h2 className="text-xs font-black uppercase text-slate-700">Deliver to</h2>
              <p className="mt-2 text-sm text-slate-700">{printing.customer.fullName}<br />{printing.customer.phone}<br />{printing.customer.email}<br />{printing.customer.line1}, {printing.customer.line2}<br />{printing.customer.city}, {printing.customer.state} {printing.customer.pincode}</p>
            </div>
            <div>
              <h2 className="text-xs font-black uppercase text-slate-700">Order summary</h2>
              {printing.items.map((item, index) => <p key={index} className="mt-2 text-sm text-slate-700">{item.title} — {item.color}{item.fabric ? ` · ${item.fabric}` : ""} · {item.size} × {item.quantity}</p>)}
              <p className="mt-3 text-lg font-black text-slate-900">Total: {inr(printing.totals.total)}</p>
            </div>
          </div>
          <div className="mt-6">
            <h2 className="text-xs font-black uppercase text-slate-700">Additional message</h2>
            <p className="mt-2 text-sm text-slate-700">{printing.additionalMessage || "—"}</p>
          </div>
          {printing.logoDataUrl ? (
            <div className="mt-6">
              <h2 className="text-xs font-black uppercase text-slate-700">Client logo</h2>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={printing.logoDataUrl} alt="Client logo" className="mt-2 max-h-48 object-contain" />
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
