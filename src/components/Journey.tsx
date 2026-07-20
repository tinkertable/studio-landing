import { journey } from "@/lib/site";

/**
 * 시그니처 — 세로 브래스 "정렬선(alignment rail)".
 * 척추·몸의 중심을 은유하는 선에 1:1 여정 단계가 정렬됩니다.
 */
export function Journey() {
  return (
    <section id="journey" className="bg-espresso py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-brass">
            THE 1:1 JOURNEY
          </p>
          <h2 className="mt-6 font-serif text-4xl text-cream md:text-5xl">
            하나의 정렬선을 따라
          </h2>
        </div>

        <div className="relative mt-16 pl-10">
          {/* 정렬선 */}
          <div
            className="absolute bottom-2 left-[9px] top-2 w-px"
            style={{
              background:
                "linear-gradient(180deg, rgba(201,168,106,.05), rgba(201,168,106,.5) 20%, rgba(201,168,106,.5) 80%, rgba(201,168,106,.05))",
            }}
          />
          <div className="space-y-10">
            {journey.map((step) => (
              <div key={step.no} className="relative">
                {/* 노드 */}
                <span className="absolute -left-10 top-1.5 flex h-[19px] w-[19px] items-center justify-center rounded-full border-2 border-brass bg-void">
                  <span className="h-1.5 w-1.5 rounded-full bg-brass" />
                </span>
                <div className="text-xs font-bold tracking-[0.2em] text-brass">{step.no}</div>
                <h3 className="mt-1.5 font-serif text-2xl text-cream">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-fog">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
