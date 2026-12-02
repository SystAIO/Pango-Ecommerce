import Image from "next/image";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Rohit Sharma",
    place: "Pune, Maharashtra",
    image: "/images/review-1.jpg",
    text: "The quality of the polos was much better than expected and the logo print came out sharp. Our whole team loved them.",
  },
  {
    name: "Aditya Kumar",
    place: "Udaipur, Rajasthan",
    image: "/images/review-2.jpg",
    text: "Great service and the colours matched our brand guidelines exactly. Delivered well before our event date.",
  },
  {
    name: "Priya Sharma",
    place: "Gurgaon, Haryana",
    image: "/images/review-3.jpg",
    text: "We ordered hoodies for the new joinees. The fabric is soft, the fit is right and the packaging was really premium.",
  },
  {
    name: "Rahul Verma",
    place: "Dehradun, Uttarakhand",
    image: "/images/review-4.jpg",
    text: "Process was smooth from logo upload to dispatch. GST invoice was shared without any follow-up. Will order again.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-pad bg-[var(--band)]">
      <div className="site-wrap">
        <div className="mb-8">
          <p className="eyebrow">Loved by teams</p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--navy)] sm:text-[32px]">
            What Our Customers Say
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((review) => (
            <figure key={review.name} className="card-soft flex flex-col overflow-hidden">
              <div className="aspect-[4/3] w-full bg-[var(--soft)]">
                <Image
                  src={review.image}
                  alt={`${review.name} with their custom printed merchandise`}
                  width={600}
                  height={450}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="flex flex-1 flex-col p-4">
                <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="mt-3 flex-1 text-[13px] leading-relaxed text-[#4a505a]">“{review.text}”</p>
                <div className="mt-4 border-t border-[var(--line)] pt-3">
                  <p className="text-sm font-bold text-[var(--navy)]">{review.name}</p>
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
