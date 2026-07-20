import { pricing } from "@/lib/site";

export function Membership() {
  return (
    <section id="membership" className="py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-brass">MEMBERSHIP</p>
          <h2 className="mt-6 font-serif text-4xl text-cream md:text-5xl">정제된 세 가지</h2>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {pricing.map((p) => (
            <div
              key={p.name}
              className={`rounded-2xl border p-8 ${
                p.highlight ? "border-brass bg-panel" : "border-line bg-panel/40"
              }`}
            >
              {p.highlight && (
                <div className="mb-4 inline-block rounded-full bg-brass px-3 py-1 text-xs font-bold text-void">
                  최다 선택
                </div>
              )}
              <h3 className="text-sm font-semibold tracking-wide text-fog">{p.name}</h3>
              <div className="mt-2 font-serif text-3xl text-cream">{p.price}</div>
              <div className="mt-1 text-sm text-fog">{p.note}</div>
              <ul className="mt-6 space-y-2.5 text-sm text-fog">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-brass">·</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#reserve"
                className={`mt-7 block rounded-full py-3 text-center text-sm font-bold transition-colors ${
                  p.highlight
                    ? "bg-brass text-void hover:bg-brass-deep"
                    : "border border-brass/40 text-brass hover:bg-brass hover:text-void"
                }`}
              >
                {p.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
