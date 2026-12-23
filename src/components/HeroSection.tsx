import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Sparkles,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { HERO_CONTENT } from "@/data/siteContent";

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy-900 text-white"
    >
      {/* 기하학적 수학 그리드 및 은은한 조명 효과 */}
      <div className="bg-math-grid pointer-events-none absolute inset-0" />
      <div
        className="pointer-events-none absolute -top-28 -right-24 h-96 w-96 rounded-full bg-gold-400/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-navy-700/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-20 lg:px-8 lg:pt-24 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* 좌측 핵심 메시지 */}
          <div className="lg:col-span-7">
            {/* 지역 뱃지 */}
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-white/6 px-3.5 py-1.5 text-[12px] font-medium text-gold-300 backdrop-blur-sm sm:text-[13px]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-400" />
              <span>{HERO_CONTENT.regionBadge}</span>
            </div>

            {/* 메인 헤드라인 */}
            <h1 className="mt-6 text-[32px] leading-[1.24] font-extrabold tracking-tight text-white sm:text-[42px] lg:text-[48px]">
              <span className="block">{HERO_CONTENT.headlineLine1}</span>
              <span className="mt-1 block">
                {HERO_CONTENT.headlineLine2Prefix}
                <span className="relative inline-block text-gold-300">
                  {HERO_CONTENT.headlineLine2Accent}
                  <span
                    className="absolute right-0 bottom-0.5 left-0 h-2 bg-gold-400/25"
                    aria-hidden="true"
                  />
                </span>
                {HERO_CONTENT.headlineLine2Suffix}
              </span>
              <span className="mt-1 block text-white">
                {HERO_CONTENT.headlineLine3}
              </span>
            </h1>

            {/* 서브 카피 */}
            <div className="mt-6 space-y-2 text-[15.5px] leading-[1.7] text-slate-200 sm:text-[17px]">
              <p className="font-semibold text-white">
                {HERO_CONTENT.subcopyLine1}
              </p>
              <p>{HERO_CONTENT.subcopyLine2}</p>
              <p>{HERO_CONTENT.subcopyLine3}</p>
            </div>

            {/* CTA 버튼 */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#consultation"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-400 px-6 py-4 text-[15.5px] font-bold text-navy-950 shadow-lg shadow-black/20 transition-all hover:bg-gold-300"
              >
                {HERO_CONTENT.primaryCta}
                <ArrowRight className="h-4.5 w-4.5" />
              </a>
              <a
                href="#philosophy"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-4 text-[15.5px] font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/45 hover:bg-white/10"
              >
                {HERO_CONTENT.secondaryCta}
                <ChevronDown className="h-4 w-4 text-gold-300" />
              </a>
            </div>
          </div>

          {/* 우측 에디토리얼 비주얼 카드: 사고방식의 차이 */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/12 bg-navy-950/75 p-5 shadow-2xl shadow-black/30 backdrop-blur-md sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-gold-400" />
                  <span className="text-[13px] font-bold tracking-wide text-gold-300">
                    사고방식의 차이
                  </span>
                </div>
                <span className="rounded-md bg-white/8 px-2.5 py-1 text-[11px] font-medium text-slate-300">
                  Darly Method
                </span>
              </div>

              {/* 기존 암기식 */}
              <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center gap-2 text-[12.5px] font-semibold text-slate-400">
                  <XCircle className="h-4 w-4 shrink-0 text-rose-400/80" />
                  기존 암기·유형 학습
                </div>
                <p className="mt-2 text-[14px] leading-relaxed text-slate-300">
                  공식 암기 → 문제 양치기 → 해설지 복사
                </p>
                <p className="mt-1.5 text-[12.5px] text-slate-400">
                  조건이 조금만 바뀌어도 “처음 보는 문제라 못 풀겠어요.”
                </p>
              </div>

              {/* 전환 화살표 구분 */}
              <div className="my-3 flex items-center justify-center">
                <span className="rounded-full border border-gold-400/40 bg-gold-400/10 px-3 py-1 text-[11.5px] font-bold text-gold-300">
                  완전 달리 생각하면?
                </span>
              </div>

              {/* 달리수학 */}
              <div className="rounded-xl border border-gold-400/40 bg-gradient-to-br from-navy-800/90 to-navy-900/90 p-4 shadow-inner">
                <div className="flex items-center gap-2 text-[13px] font-bold text-gold-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-400" />
                  달리수학의 사고 루틴
                </div>

                <ol className="mt-3 space-y-2.5 text-[13.5px] text-white">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-400/20 text-[11px] font-bold text-gold-300">
                      1
                    </span>
                    <span>
                      <strong>원리·쓰임 탐구:</strong> “수학을 배워서 어디에
                      쓰지?”에서 출발
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-400/20 text-[11px] font-bold text-gold-300">
                      2
                    </span>
                    <span>
                      <strong>직접 공식 설계:</strong> 참고서·인강에 없는
                      나만의 공식 제작
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-400/20 text-[11px] font-bold text-gold-300">
                      3
                    </span>
                    <span>
                      <strong>백지·구두 검증:</strong> 힌트 없는 증명과 말로
                      설명하는 진짜 테스트
                    </span>
                  </li>
                </ol>

                <div className="mt-4 rounded-lg bg-navy-950/70 px-3.5 py-2.5 text-center text-[12.5px] font-semibold text-gold-200">
                  “낯선 활용문제도 스스로 뚫어내니, 시험 성적을 걱정하지
                  않습니다.”
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 하단 신뢰 요약 바 */}
        <div className="mt-12 grid gap-3 border-t border-white/12 pt-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
          {HERO_CONTENT.trustStrip.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5"
            >
              <p className="text-[14px] font-bold text-white">{item.label}</p>
              <p className="mt-1 text-[12.5px] text-slate-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
