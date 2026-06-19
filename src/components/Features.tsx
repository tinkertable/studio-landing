import { SectionHeading } from "./SectionHeading";

const features = [
  {
    title: "체형 분석부터 시작",
    desc: "첫 수업은 무조건 분석부터. 당신의 불균형을 데이터로 보여드립니다.",
    icon: "M3 12h4l3 8 4-16 3 8h4",
  },
  {
    title: "전담 강사 1:1 책임",
    desc: "매번 바뀌는 강사 없이, 내 몸을 아는 한 사람이 끝까지 함께합니다.",
    icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM5 21a7 7 0 0 1 14 0",
  },
  {
    title: "쾌적하고 위생적인 공간",
    desc: "매 수업 기구 소독, 샤워실·운동복 무료 제공. 빈손으로 오세요.",
    icon: "M4 7h16M4 7l1.5 13h13L20 7M9 7V4h6v3",
  },
  {
    title: "역세권 · 직장인 동선",
    desc: "홍대입구역 도보 5분, 평일 오전 7시부터. 출근 전·퇴근 후 모두 가능.",
    icon: "M12 21s-7-5.2-7-11a7 7 0 1 1 14 0c0 5.8-7 11-7 11Zm0-8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  },
];

export function Features() {
  return (
    <section className="border-y border-line bg-sand/40">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <SectionHeading
          label="Why CoreMove"
          title="왜 회원들이 계속 머무를까요"
          center
        />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="text-center sm:text-left">
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-moss/15 text-moss-deep sm:mx-0">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d={f.icon} />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-ink">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
