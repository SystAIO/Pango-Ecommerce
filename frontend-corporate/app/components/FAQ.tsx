import { Plus } from "lucide-react";
import { whatsappLink } from "@/lib/site";

const questions = [
  { q: "What is custom merchandise printing?", a: "It lets you put your logo or artwork on products like t-shirts and hoodies — a simple way to promote your brand, reward employees or mark an occasion." },
  { q: "How long does printing take?", a: "Production typically takes 3–5 business days after final design approval. Delivery time depends on your location — we ship pan-India." },
  { q: "Can we change an existing design?", a: "Yes. Share your logo or idea and our design team will prepare a digital preview for your approval before anything goes to print." },
  { q: "What is the minimum order?", a: "Our minimum is 2 pieces per design, so a small batch for gifting works just as well as a large team order." },
  { q: "Do you provide a GST invoice?", a: "Yes — every order comes with a proper GST invoice. Share your GST details at checkout and we'll include them with your shipment." },
  { q: "What if the print quality isn't right?", a: "Contact us within 7 days of delivery. We'll review the issue and arrange a replacement or refund." },
];

export default function FAQ() {
  return (
    <section id="faq" className="section-pad bg-[var(--mist)]">
      <div className="site-wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="eyebrow">Good to know</p>
          <h2 className="display mt-4 text-[32px] text-[var(--ink)] sm:text-[44px]">Questions, answered.</h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--muted)]">Everything you need before you place your first order. Still stuck? We&apos;re one message away.</p>
          <a href={whatsappLink("Hi! I have a question about custom merchandise.")} target="_blank" rel="noopener noreferrer" className="btn-accent mt-7 text-sm">
            Ask us anything
          </a>
        </div>

        <div className="panel px-5 sm:px-8">
          {questions.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}<Plus className="faq-plus h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden /></summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
