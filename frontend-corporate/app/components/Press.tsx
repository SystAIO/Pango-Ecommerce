const publications = [
  { name: "YourStory", className: "font-extrabold tracking-tight" },
  { name: "Inc42", className: "font-black tracking-tighter" },
  { name: "ECONOMIC TIMES", className: "text-[11px] font-semibold tracking-[0.2em]" },
  { name: "Business Standard", className: "font-serif font-bold" },
];

export default function Press() {
  return (
    <section className="border-y border-[var(--line)] bg-[#fafbfc] py-9">
      <div className="site-wrap">
        <p className="text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">
          In the Press
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 sm:gap-x-20">
          {publications.map((publication) => (
            <span
              key={publication.name}
              className={`text-lg text-[#88909e] grayscale ${publication.className}`}
            >
              {publication.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
