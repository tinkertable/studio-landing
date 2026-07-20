import { philosophy } from "@/lib/site";

export function Philosophy() {
  const [before, after] = philosophy.headline.split(philosophy.accent);
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-brass">
            {philosophy.eyebrow}
          </p>
          <h2 className="mt-6 font-serif text-4xl leading-snug text-cream md:text-5xl break-keep">
            {before}
            <span className="text-brass">{philosophy.accent}</span>
            {after}
          </h2>
          <p className="mt-7 max-w-md text-base leading-relaxed text-fog">
            {philosophy.body}
          </p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-line">
          <img
            src="/studio/reformer-wood.jpg"
            alt="코어무브 필라테스 스튜디오의 원목 리포머"
            className="h-[420px] w-full object-cover"
            style={{ filter: "saturate(.6) contrast(1.05) brightness(.72) sepia(.28)" }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, transparent 40%, rgba(20,17,16,.55)), radial-gradient(90% 70% at 80% 10%, rgba(201,168,106,.16), transparent 60%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
