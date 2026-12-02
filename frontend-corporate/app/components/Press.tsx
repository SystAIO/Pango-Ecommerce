const publications = [
  { name: "YourStory", className: "font-extrabold tracking-tight" },
  { name: "Inc42", className: "font-black tracking-tighter" },
  { name: "ECONOMIC TIMES", className: "text-[11px] font-bold tracking-[0.2em]" },
  { name: "Business Standard", className: "font-serif font-bold" },
];

export default function Press() {
  return (
    <section className="border-y border-[var(--line)] bg-white py-12">
      <div className="site-wrap">
        <p className="text-center text-[10px] font-extrabold uppercase tracking-[0.28em] text-[var(--muted)]">As featured in</p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-14 gap-y-6 sm:gap-x-24">
          {publications.map((publication) => (
            <span key={publication.name} className={`text-lg text-[#98a1b0] ${publication.className}`}>{publication.name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
