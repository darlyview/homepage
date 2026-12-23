"use client";

import { ArrowRight, GraduationCap } from "lucide-react";

export default function MobileStickyCta() {
  return (
    <div
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-slate-border bg-white/95 px-4 py-3 shadow-[0_-4px_20px_rgba(15,31,61,0.12)] backdrop-blur-md md:hidden"
      role="region"
      aria-label="빠른 상담 이동 바"
    >
      <div className="mx-auto flex max-w-lg items-center gap-2.5">
        <a
          href="#curriculum"
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-border bg-slate-surface px-4 py-3 text-[13.5px] font-bold text-navy-900"
        >
          <GraduationCap className="h-4 w-4 text-gold-600" />
          과정 보기
        </a>
        <a
          href="#consultation"
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-navy-900 px-4 py-3 text-[14px] font-bold text-white"
        >
          무료 학습 진단·상담 신청
          <ArrowRight className="h-4 w-4 text-gold-300" />
        </a>
      </div>
    </div>
  );
}
