import { Check, Minus, Sparkles } from "lucide-react";
import { COMPARISON_ROWS, PHILOSOPHY_PILLARS } from "@/data/siteContent";

export default function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="bg-paper-grid bg-white py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 섹션 헤더 */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-gold-50 px-3.5 py-1 text-[12px] font-bold tracking-wider text-gold-600">
            <Sparkles className="h-3.5 w-3.5" />
            Darly Philosophy
          </span>
          <h2 className="mt-4 text-[26px] leading-[1.3] font-extrabold tracking-tight text-navy-900 sm:text-[36px]">
            천재들의 사고방식을 훔치다.
            <span className="mt-1 block text-navy-800">
              완전 <span className="text-gold-600">달리</span> 가르치는 네 가지
              원칙
            </span>
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-slate-body sm:text-[16.5px]">
            정답만 빠르게 찍는 기술이 아니라, 처음 보는 문제 앞에서도 스스로
            길을 여는 수학적 두뇌를 만듭니다.
          </p>
        </div>

        {/* 4대 철학 카드 */}
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:gap-6">
          {PHILOSOPHY_PILLARS.map((pillar) => (
            <div
              key={pillar.num}
              className="flex flex-col rounded-2xl border border-slate-border bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-[15px] font-extrabold text-gold-300">
                  {pillar.num}
                </span>
                <span className="rounded-full bg-gold-50 px-3 py-1 text-[12px] font-bold text-gold-600">
                  {pillar.keyword}
                </span>
              </div>

              <h3 className="mt-5 text-[19px] leading-[1.4] font-extrabold text-navy-900 sm:text-[21px]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.75] text-slate-body">
                {pillar.summary}
              </p>
            </div>
          ))}
        </div>

        {/* 비교표: 기존 암기식 vs 달리수학 */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-slate-border bg-white shadow-sm">
          <div className="border-b border-slate-border bg-slate-surface px-5 py-4 sm:px-8 sm:py-5">
            <h3 className="text-[18px] font-extrabold text-navy-900 sm:text-[20px]">
              기존 암기·유형 학습 vs 달리수학 사고력 학습
            </h3>
            <p className="mt-1 text-[13.5px] text-slate-muted">
              공부 시간은 비슷한데, 시험장에서의 결과가 갈리는 이유입니다.
            </p>
          </div>

          {/* 데스크톱 테이블 */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-border text-[13.5px]">
                  <th className="w-[18%] px-8 py-4 font-bold text-slate-muted">
                    구분
                  </th>
                  <th className="w-[38%] px-6 py-4 font-bold text-slate-muted">
                    기존 암기·유형 학습
                  </th>
                  <th className="w-[44%] bg-navy-900 px-6 py-4 font-bold text-gold-300">
                    달리수학 (Darly Math)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-border text-[14.5px]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.category}>
                    <td className="px-8 py-4 font-bold text-navy-900">
                      {row.category}
                    </td>
                    <td className="px-6 py-4 text-slate-muted">
                      <span className="inline-flex items-center gap-2">
                        <Minus className="h-4 w-4 shrink-0 text-slate-400" />
                        {row.conventional}
                      </span>
                    </td>
                    <td className="bg-navy-900/[0.03] px-6 py-4 font-semibold text-navy-900">
                      <span className="inline-flex items-center gap-2">
                        <Check className="h-4 w-4 shrink-0 text-gold-600" />
                        {row.dali}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 모바일 카드 리스트 */}
          <div className="divide-y divide-slate-border md:hidden">
            {COMPARISON_ROWS.map((row) => (
              <div key={row.category} className="p-4 sm:p-5">
                <p className="text-[12.5px] font-bold text-gold-600">
                  {row.category}
                </p>
                <div className="mt-2 space-y-2 text-[14px]">
                  <p className="flex items-start gap-2 text-slate-muted">
                    <Minus className="mt-1 h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span>기존: {row.conventional}</span>
                  </p>
                  <p className="flex items-start gap-2 rounded-lg bg-navy-900/[0.04] px-3 py-2 font-semibold text-navy-900">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <span>달리수학: {row.dali}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
