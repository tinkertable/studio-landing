"use client";

import { useActionState } from "react";
import { submitReservation, type ReservationState } from "@/app/actions";
import { programs } from "@/lib/site";

const initialState: ReservationState | null = null;

export function ReservationForm() {
  const [state, formAction, pending] = useActionState(submitReservation, initialState);

  return (
    <section id="reserve" className="relative scroll-mt-20 overflow-hidden py-24 md:py-32">
      {/* 배경 이미지 */}
      <div className="absolute inset-0">
        <img
          src="/studio/props-texture.jpg"
          alt=""
          aria-hidden
          className="h-full w-full object-cover"
          style={{ filter: "saturate(.5) contrast(1.05) brightness(.4) sepia(.3)" }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(20,17,16,.85), rgba(20,17,16,.93))" }}
        />
      </div>

      <div className="relative mx-auto max-w-xl px-6 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-brass">RESERVE</p>
        <h2 className="mt-6 font-serif text-4xl text-cream md:text-5xl">첫 상담을 예약하세요</h2>
        <p className="mt-4 leading-relaxed text-fog">
          남겨주시면 영업시간 내 연락드립니다. 등록 강요는 없습니다.
        </p>

        {state?.ok ? (
          <div className="mt-10 rounded-2xl border border-brass/40 bg-panel/60 p-10">
            <p className="font-serif text-xl text-cream">{state.message}</p>
          </div>
        ) : (
          <form action={formAction} className="mt-10 space-y-4 text-left">
            <input name="name" required placeholder="이름" className="input" />
            <input
              name="phone"
              required
              inputMode="tel"
              placeholder="연락처 (010-1234-5678)"
              className="input"
            />
            <select name="program" defaultValue="" className="input">
              <option value="" disabled>
                관심 프로그램 (선택)
              </option>
              {programs.map((p) => (
                <option key={p.name} value={p.name}>
                  {p.name}
                </option>
              ))}
              <option value="체험 1회">체험 1회</option>
              <option value="아직 모르겠어요">아직 모르겠어요</option>
            </select>
            <textarea
              name="memo"
              rows={3}
              placeholder="문의 / 희망 시간 (선택)"
              className="input resize-none"
            />
            {state && !state.ok && (
              <p className="text-sm text-red-400">{state.message}</p>
            )}
            <button
              type="submit"
              disabled={pending}
              className="w-full rounded-full bg-brass py-3.5 text-base font-bold text-void transition-colors hover:bg-brass-deep disabled:cursor-not-allowed disabled:opacity-60"
            >
              {pending ? "접수 중…" : "상담 신청하기"}
            </button>
            <p className="text-center text-xs text-fog-dim">
              개인정보는 상담 목적으로만 사용됩니다.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
