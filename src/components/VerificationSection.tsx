import {
  FileText,
  Mic,
  CheckCircle2,
  ArrowRight,
  MessageSquareQuote,
} from "lucide-react";
import { VERIFICATION_FEATURES, VERIFICATION_STEPS } from "@/data/siteContent";

export default function VerificationSection() {
  const { blankPaper, oralTest } = VERIFICATION_FEATURES;

  return (
    <section
      id="system"
      className="relative overflow-hidden bg-navy-900 py-16 text-white sm:py-22 lg:py-24"
    >
      <div className="bg-math-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 섹션 헤더 */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-gold-400/40 bg-gold-400/10 px-3.5 py-1 text-[12px] font-bold tracking-wider text-gold-300">
            REAL VERIFICATION SYSTEM
          </span>
          <h2 className="mt-4 text-[27px] leading-[1.3] font-extrabold tracking-tight sm:text-[38px]">
            백지시험과 구두시험이
            <span className="mt-1 block text-gold-300">진짜 테스트다.</span>
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-slate-200 sm:text-[16.5px]">
            객관식 정답 개수만으로는 진짜 이해를 알 수 없습니다. 달리수학에서는
            아이가 모르는 부분을 그냥 넘어갈 수 없는 두 번의 검증을 거칩니다.
          </p>
        </div>

        {/* 백지시험 & 구두시험 2대 핵심 카드 */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* 백지시험 카드 */}
          <div className="flex flex-col rounded-2xl border border-white/14 bg-navy-950/75 p-6 shadow-xl backdrop-blur-sm sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[11.5px] font-bold tracking-[0.14em] text-gold-300">
                  {blankPaper.badge}
                </span>
                <h3 className="mt-1.5 text-[24px] font-extrabold text-white">
                  {blankPaper.title}
                </h3>
                <p className="text-[13px] font-medium text-slate-400">
                  {blankPaper.subtitle}
                </p>
              </div>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-400/15 text-gold-300">
                <FileText className="h-6 w-6" />
              </div>
            </div>

            <p className="mt-4 text-[14.5px] leading-[1.7] text-slate-200">
              {blankPaper.description}
            </p>

            {/* 백지시험 시뮬레이션 미니 UI */}
            <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.04] p-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11.5px] text-slate-400">
                <span>백지 개념 유도 노트 예시</span>
                <span className="font-semibold text-gold-300">힌트 0%</span>
              </div>
              <div className="mt-3 space-y-2 text-[13px] text-slate-200">
                <p className="font-mono text-gold-200">
                  Q. 이 공식은 ‘왜’ 성립하며 어디에 쓰이는가?
                </p>
                <div className="space-y-1.5 pl-1">
                  <div className="h-2 w-11/12 rounded bg-white/12" />
                  <div className="h-2 w-4/5 rounded bg-white/12" />
                  <div className="flex items-center gap-2 pt-1">
                    <span className="inline-block h-2 w-1/3 rounded bg-gold-400/40" />
                    <span className="text-[11px] font-semibold text-gold-300">
                      → 스스로 유도 완료
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <ul className="mt-5 space-y-2.5 text-[14px] text-slate-100">
              {blankPaper.checklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 구두시험 카드 */}
          <div className="flex flex-col rounded-2xl border border-gold-400/35 bg-navy-950/75 p-6 shadow-xl backdrop-blur-sm sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[11.5px] font-bold tracking-[0.14em] text-gold-300">
                  {oralTest.badge}
                </span>
                <h3 className="mt-1.5 text-[24px] font-extrabold text-white">
                  {oralTest.title}
                </h3>
                <p className="text-[13px] font-medium text-slate-400">
                  {oralTest.subtitle}
                </p>
              </div>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-400/20 text-gold-300">
                <Mic className="h-6 w-6" />
              </div>
            </div>

            <p className="mt-4 text-[14.5px] leading-[1.7] text-slate-200">
              {oralTest.description}
            </p>

            {/* 구두시험 대화 시뮬레이션 미니 UI */}
            <div className="mt-5 rounded-xl border border-gold-400/20 bg-white/[0.04] p-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11.5px] text-slate-400">
                <span>1:1 구두 검증 체크 예시</span>
                <span className="inline-flex items-center gap-1 font-semibold text-gold-300">
                  <MessageSquareQuote className="h-3.5 w-3.5" />
                  실시간 질문
                </span>
              </div>
              <div className="mt-3 space-y-2.5 text-[12.5px]">
                <div className="rounded-lg bg-navy-800/90 px-3 py-2 text-slate-200">
                  <span className="font-bold text-gold-300">선생님:</span>{" "}
                  “이 조건이 반대로 바뀌면 아까 만든 공식은 어떻게 달라질까?”
                </div>
                <div className="ml-4 rounded-lg border border-gold-400/30 bg-gold-400/10 px-3 py-2 text-white">
                  <span className="font-bold text-gold-200">학생:</span> “기준
                  변수가 달라져서, 이 항의 부호와 범위를 다시 잡으면 됩니다!”
                </div>
              </div>
            </div>

            <ul className="mt-5 space-y-2.5 text-[14px] text-slate-100">
              {oralTest.checklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4단계 프로세스 */}
        <div className="mt-12 rounded-2xl border border-white/12 bg-white/[0.04] p-6 sm:p-8">
          <p className="text-center text-[13px] font-bold tracking-wider text-gold-300">
            달리수학 4단계 학습·검증 루틴
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-4 md:gap-5">
            {VERIFICATION_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="relative flex flex-col rounded-xl border border-white/10 bg-navy-950/60 p-5"
              >
                <span className="text-[11.5px] font-extrabold tracking-widest text-gold-400">
                  {item.step}
                </span>
                <h4 className="mt-2 text-[16px] font-bold text-white">
                  {item.title}
                </h4>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-300">
                  {item.desc}
                </p>
                {idx < VERIFICATION_STEPS.length - 1 && (
                  <ArrowRight
                    className="absolute top-1/2 -right-3.5 hidden h-5 w-5 -translate-y-1/2 text-gold-400/70 md:block"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
