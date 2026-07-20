import { site } from "@/lib/site";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[94vh] items-center overflow-hidden">
      {/* 배경 이미지 + 무드 처리 */}
      <div className="absolute inset-0">
        <img
          src="/studio/hero-reformer.jpg"
          alt=""
          aria-hidden
          className="h-full w-full object-cover"
          style={{ filter: "saturate(.58) contrast(1.06) brightness(.6) sepia(.3)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(20,17,16,.5) 0%, rgba(20,17,16,.72) 55%, rgba(20,17,16,.94) 100%), radial-gradient(120% 90% at 80% 8%, rgba(201,168,106,.18), transparent 55%)",
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-6 pt-20">
        <div className="rise max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.32em] text-brass">
            {site.brandEn} · 1:1 BOUTIQUE
          </p>
          <h1 className="mt-6 font-serif text-5xl font-bold leading-[1.12] tracking-tight text-cream md:text-6xl">
            몸의 중심부터,
            <br />
            다시 세우다
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-fog md:text-lg">
            {site.tagline}. 낮게 깔린 조명 아래, 오직 한 사람을 위한 전담 필라테스.
          </p>
          <a
            href="#reserve"
            className="mt-9 inline-block rounded-full bg-brass px-8 py-3.5 text-sm font-bold text-void transition-transform hover:-translate-y-0.5"
          >
            무료 체험·상담 예약하기
          </a>

          {/* 신뢰 지표 — 얇은 라인 */}
          <dl className="mt-14 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6">
            {site.stats.map((s) => (
              <div key={s.label} className="flex items-baseline gap-2">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-serif text-xl text-cream">{s.value}</dd>
                <span className="text-xs text-fog">{s.label}</span>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
