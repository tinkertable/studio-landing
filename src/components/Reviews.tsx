import { reviews } from "@/lib/site";

export function Reviews() {
  return (
    <section className="bg-espresso py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-brass">VOICES</p>
          <h2 className="mt-6 font-serif text-4xl text-cream md:text-5xl">회원의 목소리</h2>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.author}>
              <div className="font-serif text-4xl leading-none text-brass/50">&ldquo;</div>
              <blockquote className="mt-3 font-serif text-lg leading-relaxed text-cream/90 break-keep">
                {r.text}
              </blockquote>
              <figcaption className="mt-5 text-sm text-fog">
                — {r.author} · {r.tag}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
