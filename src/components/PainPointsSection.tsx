import { AlertCircle, ArrowRight } from "lucide-react";
import { PAIN_POINTS } from "@/data/siteContent";

export default function PainPointsSection() {
  return (
    <section
      id="pain-points"
      className="bg-slate-surface py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 섹션 헤더 */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-navy-900/6 px-3.5 py-1 text-[12px] font-bold tracking-wider text-navy-900">
            PARENT &amp; STUDENT CHECK
          </span>
          <h2 className="mt-4 text-[26px] leading-[1.3] font-extrabold tracking-tight text-navy-900 sm:text-[34px]">
            혹시 우리 아이 이야기인가요?
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-slate-body sm:text-[16.5px]">
            포천 지역 학부모님들이 상담 오셨을 때 가장 많이 꺼내시는 네 가지
            고민입니다.
          </p>
        </div>

        {/* 4가지 고민 카드 */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {PAIN_POINTS.map((item) => (
            <article
              key={item.id}
              className="group relative flex flex-col rounded-2xl border border-slate-border bg-white p-6 shadow-sm transition-all hover:border-navy-900/25 hover:shadow-md sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-extrabold tracking-widest text-gold-600">
                  CASE {item.num}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-surface px-2.5 py-1 text-[11.5px] font-semibold text-slate-body">
                  <AlertCircle className="h-3.5 w-3.5 text-gold-500" />
                  {item.tag}
                </span>
              </div>

              <h3 className="mt-4 text-[19px] leading-[1.4] font-bold text-navy-900 sm:text-[21px]">
                “{item.quote}”
              </h3>

              <p className="mt-3 text-[14.5px] leading-[1.7] text-slate-body">
                {item.diagnosis}
              </p>
            </article>
          ))}
        </div>

        {/* 브릿지 배너 */}
        <div className="mt-10 overflow-hidden rounded-2xl bg-navy-900 px-6 py-7 text-white shadow-lg sm:px-10 sm:py-9">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[12.5px] font-bold tracking-wider text-gold-300">
                달리수학의 진단
              </p>
              <p className="mt-2 text-[20px] leading-[1.45] font-bold sm:text-[23px]">
                아이의 노력이 부족한 게 아닙니다.{" "}
                <span className="text-gold-300">
                  남의 풀이를 외우는 공부를 멈추고,
                </span>{" "}
                완전 달리 생각하는 법을 배울 때입니다.
              </p>
            </div>
            <a
              href="#philosophy"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gold-400 px-5 py-3.5 text-[14.5px] font-bold text-navy-950 transition-colors hover:bg-gold-300"
            >
              달리수학 해법 보기
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
