import { programs } from "@/lib/site";

export function Lessons() {
  return (
    <section id="lessons" className="py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-brass">LESSONS</p>
          <h2 className="mt-6 font-serif text-4xl text-cream md:text-5xl">세 가지 결의 수업</h2>
        </div>

        <div className="mt-14">
          {programs.map((p, i) => (
            <div
              key={p.name}
              className="grid gap-3 border-t border-line py-8 md:grid-cols-[3rem_1fr_auto] md:items-baseline md:gap-8"
            >
              <div className="font-serif text-lg text-brass">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div>
                <h3 className="font-serif text-2xl text-cream">
                  {p.name}
                  {p.featured && (
                    <span className="ml-3 align-middle rounded-full border border-brass/40 px-2.5 py-0.5 text-xs font-normal text-brass">
                      대표
                    </span>
                  )}
                </h3>
                <p className="mt-2 max-w-xl leading-relaxed text-fog break-keep">{p.desc}</p>
              </div>
              <div className="text-sm text-fog-dim md:text-right">
                {p.points.join(" · ")}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
