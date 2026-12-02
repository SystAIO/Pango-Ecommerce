import { Plus } from "lucide-react";
import { whatsappLink } from "@/lib/site";

const questions = [
  {
    q: "What is custom merchandise printing and designing?",
    a: "Custom merchandise printing lets you add your logo, artwork or message to products like t-shirts, hoodies and gifts. It's a great way to promote your brand, reward employees or celebrate a special occasion.",
  },
  {
    q: "How long does it take to print a t-shirt order?",
    a: "Production typically takes 3–5 business days after final design approval. Delivery time depends on your location — we ship pan-India.",
  },
  {
    q: "Can we customize a design or change an existing one?",
    a: "Yes. Share your logo or idea and our design team will prepare a digital preview for your approval before we print anything.",
  },
  {
    q: "Can I order a single custom t-shirt for gifting?",
    a: "Our minimum is 2 pieces per design, so you can order a small batch for gifting or a larger run for your whole team.",
  },
  {
    q: "Do you provide a bill or GST invoice?",
    a: "Yes — every order comes with a proper GST invoice. Share your GST details at checkout and we'll include them with your shipment.",
  },
  {
    q: "What if I receive a damaged or low-quality print?",
    a: "If your order arrives damaged or the print quality isn't right, contact us within 7 days. We'll review it and arrange a replacement or refund.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="section-pad bg-[var(--band)]">
      <div className="site-wrap">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">FAQs</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--navy)] sm:text-[32px]">
              Everything You Need to Know
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Still have a question? We&apos;re happy to help.
            </p>
          </div>
          <a
            href={whatsappLink("Hi! I have a question about custom merchandise.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm"
          >
            Have more? Ask us
          </a>
        </div>

        <div className="rounded-2xl border border-[var(--line)] bg-white px-5 sm:px-8">
          {questions.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>
                {item.q}
                <Plus className="faq-plus h-4 w-4 shrink-0 text-[var(--orange)]" aria-hidden />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
