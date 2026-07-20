import { trainers } from "@/lib/site";

export function Trainers() {
  return (
    <section id="trainers" className="py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-brass">TEACHERS</p>
          <h2 className="mt-6 font-serif text-4xl text-cream md:text-5xl">소수정예, 세 사람</h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {trainers.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-line bg-panel/40 p-8 text-center"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-brass/50 font-serif text-2xl text-brass">
                {t.initial}
              </div>
              <h3 className="mt-5 font-serif text-xl text-cream">{t.name}</h3>
              <p className="mt-1.5 text-sm text-brass">{t.role}</p>
              <p className="mt-1 text-sm text-fog">{t.years}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
