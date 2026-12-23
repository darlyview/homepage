import { ArrowDownRight, Quote, Sparkles } from "lucide-react";
import { RESULT_CASES } from "@/data/siteContent";

export default function ResultsSection() {
  return (
    <section
      id="results"
      className="bg-slate-surface py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 섹션 헤더 */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-900/6 px-3.5 py-1 text-[12px] font-bold tracking-wider text-navy-900">
            <Sparkles className="h-3.5 w-3.5 text-gold-600" />
            STUDENT TRANSFORMATION
          </span>
          <h2 className="mt-4 text-[26px] leading-[1.3] font-extrabold tracking-tight text-navy-900 sm:text-[36px]">
            생각하는 법이 바뀌면,
            <span className="mt-1 block text-navy-800">
              아이의 태도와 성적이 함께 바뀝니다
            </span>
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-body sm:text-[16px]">
            공부법 전환을 통해 기대할 수 있는 초·중·고 학생들의 실제 변화
            흐름입니다.
          </p>
        </div>

        {/* Before → After 카드 */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {RESULT_CASES.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-2xl border border-slate-border bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-7"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-gold-50 px-3 py-1 text-[11.5px] font-bold text-gold-600">
                  {item.badge}
                </span>
                <Quote
                  className="h-5 w-5 text-slate-300"
                  aria-hidden="true"
                />
              </div>

              <p className="mt-4 text-[14px] font-bold text-navy-800">
                {item.profile}
              </p>
              <h3 className="mt-1.5 text-[18px] leading-[1.4] font-extrabold text-navy-900">
                “{item.headline}”
              </h3>

              {/* Before */}
              <div className="mt-5 rounded-xl bg-slate-surface p-4">
                <span className="text-[11px] font-extrabold tracking-wider text-slate-muted">
                  BEFORE · 이전 고민
                </span>
                <p className="mt-1.5 text-[13.5px] leading-[1.65] text-slate-body">
                  {item.before}
                </p>
              </div>

              <div className="my-2 flex justify-center">
                <ArrowDownRight
                  className="h-4 w-4 text-gold-500"
                  aria-hidden="true"
                />
              </div>

              {/* After */}
              <div className="flex-1 rounded-xl border border-navy-900/12 bg-navy-900/[0.03] p-4">
                <span className="text-[11px] font-extrabold tracking-wider text-navy-900">
                  AFTER · 변화 모습
                </span>
                <p className="mt-1.5 text-[13.5px] leading-[1.65] text-navy-900">
                  {item.after}
                </p>
              </div>

              <div className="mt-4 border-t border-slate-border pt-3.5 text-[12.5px] font-bold text-gold-600">
                {item.highlight}
              </div>
            </article>
          ))}
        </div>

        {/* 예시 안내 */}
        <p className="mt-6 text-center text-[12.5px] text-slate-muted">
          ※ 위 사례는 기획 단계에서 이해를 돕기 위해 작성한 예시 콘텐츠이며,
          실제 재원생 및 학부모 후기로 교체해 사용할 수 있습니다.
        </p>
      </div>
    </section>
  );
}
