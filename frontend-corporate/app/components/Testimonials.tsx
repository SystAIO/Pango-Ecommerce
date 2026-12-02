import Image from "next/image";
import { Quote, Star } from "lucide-react";

const reviews = [
  { name: "Rohit Sharma", place: "Pune, Maharashtra", image: "/images/real/team-highfive.jpg", text: "The print quality was sharp and the fabric felt far better than we expected. Our whole team wanted one." },
  { name: "Aditya Kumar", place: "Udaipur, Rajasthan", image: "/images/real/group-streetwear.jpg", text: "They matched our brand colours exactly and delivered before our offsite. Zero follow-ups needed." },
  { name: "Priya Sharma", place: "Gurgaon, Haryana", image: "/images/real/office-team.jpg", text: "We ordered hoodies for new joinees. Soft fabric, clean finish and a GST invoice with the shipment." },
  { name: "Rahul Verma", place: "Dehradun, Uttarakhand", image: "/images/real/team-hands.jpg", text: "From logo upload to dispatch everything was smooth. This is now our go-to for team merchandise." },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-pad bg-[var(--mist)]">
      <div className="site-wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow">From our community</p>
            <h2 className="display mt-3 text-[32px] text-[var(--ink)] sm:text-[44px]">Trusted by real teams.</h2>
          </div>
          <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-[var(--ink)] shadow-sm">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> 4.4 average rating
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((review) => (
            <figure key={review.name} className="panel flex flex-col overflow-hidden">
              <div className="relative h-44 w-full">
                <Image src={review.image} alt={`${review.name} and their team`} fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover" />
                <span className="absolute bottom-3 left-3 flex gap-0.5 rounded-full bg-white/95 px-2.5 py-1">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />)}
                </span>
              </div>
              <figcaption className="flex flex-1 flex-col p-5">
                <Quote className="h-5 w-5 text-[var(--accent)]" />
                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-[var(--muted)]">“{review.text}”</p>
                <div className="mt-4 border-t border-[var(--line)] pt-4">
                  <p className="text-sm font-extrabold text-[var(--ink)]">{review.name}</p>
                  <p className="text-[11px] text-[var(--muted)]">{review.place} · Verified buyer</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
