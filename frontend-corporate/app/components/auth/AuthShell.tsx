import Image from "next/image";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { DEFAULT_SITE } from "@/lib/corporate-content";

/** Shared corporate shell for the Pango authentication screens. */
export default function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <main className="grid min-h-screen lg:grid-cols-[1fr_1fr]">
      <section className="flex flex-col justify-between bg-[var(--navy)] px-6 py-10 text-white sm:px-12">
        <Link href="/" className="inline-flex w-fit items-center gap-3">
          <Image src={DEFAULT_SITE.logo} alt={DEFAULT_SITE.name} width={130} height={70} className="invert mix-blend-screen h-12 w-auto object-contain" />
        </Link>
        <div className="max-w-md py-16">
          <p className="eyebrow text-[#ff9c80]">{DEFAULT_SITE.tagline}</p>
          <h2 className="display mt-4 text-[38px] leading-tight sm:text-[48px]">
            Everything you need to get your brand <span className="text-[#ff8f70]">worn.</span>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-white/60">
            One account for samples, bulk orders, artwork approvals and GST invoices.
          </p>
        </div>
        <p className="flex items-center gap-2 text-[11px] text-white/40">
          <ShieldCheck className="h-4 w-4 text-[#ff8f70]" /> Secure sign-in powered by Pango Apparels
        </p>
      </section>

      <section className="flex items-center justify-center bg-white px-6 py-14">
        <div className="w-full max-w-md">
          <h1 className="text-2xl font-extrabold text-[var(--ink)] sm:text-[30px]">{title}</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">{subtitle}</p>
          <div className="mt-8">{children}</div>
          {footer ? <div className="mt-6 text-center text-xs text-[var(--muted)]">{footer}</div> : null}
        </div>
      </section>
    </main>
  );
}

export const authInputClass =
  "w-full rounded-xl border border-[var(--line)] bg-[#fbfbfc] px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--accent)] focus:bg-white";
export const authLabelClass = "mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]";
