"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  MapPin,
} from "lucide-react";
import {
  CURRICULUM_DATA,
  SCHOOLS_BY_LEVEL,
  type SchoolLevel,
} from "@/data/siteContent";

export default function CurriculumSection() {
  const [activeTab, setActiveTab] = useState<SchoolLevel>("middle");
  const current =
    CURRICULUM_DATA.find((item) => item.id === activeTab) ?? CURRICULUM_DATA[0];

  return (
    <section
      id="curriculum"
      className="bg-white py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 섹션 헤더 */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-900/6 px-3.5 py-1 text-[12px] font-bold tracking-wider text-navy-900">
            <GraduationCap className="h-3.5 w-3.5 text-gold-600" />
            POCHEON CURRICULUM
          </span>
          <h2 className="mt-4 text-[26px] leading-[1.3] font-extrabold tracking-tight text-navy-900 sm:text-[36px]">
            포천 초·중·고 맞춤 로드맵
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-slate-body sm:text-[16.5px]">
            우리 아이 학년을 선택해 초등부터 고등까지 끊김 없이 이어지는
            달리수학의 과정을 확인해 보세요.
          </p>
        </div>

        {/* 탭 버튼 */}
        <div
          className="mx-auto mt-10 flex max-w-md rounded-2xl border border-slate-border bg-slate-surface p-1.5"
          role="tablist"
          aria-label="초중고 커리큘럼 선택"
        >
          {CURRICULUM_DATA.map((item) => {
            const isActive = item.id === activeTab;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`flex-1 rounded-xl px-4 py-3 text-[15px] font-bold transition-all ${
                  isActive
                    ? "bg-navy-900 text-white shadow-sm"
                    : "text-slate-body hover:text-navy-900"
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        {/* 활성 탭 패널 */}
        <div
          id={`panel-${current.id}`}
          role="tabpanel"
          className="mt-8 overflow-hidden rounded-2xl border border-slate-border bg-white shadow-sm"
        >
          {/* 상단 요약 */}
          <div className="border-b border-slate-border bg-slate-surface p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-navy-900 px-3 py-1 text-[12px] font-bold text-gold-300">
                {current.tabLabel} 핵심 과정
              </span>
              {current.schools.map((school) => (
                <span
                  key={school}
                  className="rounded-full border border-navy-900/15 bg-white px-3 py-1 text-[12.5px] font-semibold text-navy-900"
                >
                  {school}
                </span>
              ))}
            </div>

            <h3 className="mt-4 text-[22px] leading-[1.35] font-extrabold text-navy-900 sm:text-[26px]">
              {current.title}
            </h3>
            <p className="mt-2 text-[15px] font-semibold text-gold-600">
              {current.goalQuote}
            </p>
            <p className="mt-3 max-w-3xl text-[15px] leading-[1.7] text-slate-body">
              {current.targetDescription}
            </p>
          </div>

          {/* 핵심 모듈 3개 */}
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="grid gap-5 md:grid-cols-3">
              {current.modules.map((mod) => (
                <div
                  key={mod.code}
                  className="rounded-xl border border-slate-border bg-white p-5 transition-colors hover:border-navy-900/30"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gold-50 text-[12.5px] font-extrabold text-gold-600">
                    {mod.code}
                  </span>
                  <h4 className="mt-3 text-[16.5px] font-bold text-navy-900">
                    {mod.name}
                  </h4>
                  <p className="mt-2 text-[14px] leading-[1.65] text-slate-body">
                    {mod.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* 학부모 고민 → 해결 박스 + 기대 결과 */}
            <div className="mt-8 grid gap-5 lg:grid-cols-12">
              <div className="rounded-xl border border-gold-400/35 bg-gold-50/70 p-5 sm:p-6 lg:col-span-6">
                <p className="text-[12px] font-extrabold tracking-wider text-gold-600">
                  이 시기 학부모님 고민 → 달리수학 해결
                </p>
                <p className="mt-2 text-[14.5px] font-semibold text-slate-body">
                  고민: “{current.concernBridge.problem}”
                </p>
                <p className="mt-2 text-[14.5px] font-bold leading-relaxed text-navy-900">
                  해결: {current.concernBridge.solution}
                </p>
              </div>

              <div className="flex flex-col justify-between rounded-xl bg-navy-900 p-5 text-white sm:p-6 lg:col-span-6">
                <div>
                  <p className="text-[12px] font-bold tracking-wider text-gold-300">
                    과정을 마치면 달라지는 모습
                  </p>
                  <ul className="mt-3 space-y-2 text-[14px]">
                    {current.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#consultation"
                  className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-bold text-gold-300 hover:text-gold-200"
                >
                  {current.tabLabel} 무료 학습 진단 신청하기
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 포천 지역 연계 학교 11개교 전체 요약 바 */}
        <div className="mt-8 rounded-2xl border border-slate-border bg-slate-surface px-5 py-5 sm:px-8 sm:py-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-2 text-[14.5px] font-extrabold text-navy-900">
              <MapPin className="h-4.5 w-4.5 shrink-0 text-gold-600" />
              <span>포천 지역 연계 학교 (11개교)</span>
            </div>

            <div className="flex flex-col gap-2.5 text-[13px] sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              {(Object.keys(SCHOOLS_BY_LEVEL) as SchoolLevel[]).map((level) => (
                <div key={level} className="flex flex-wrap items-center gap-1.5">
                  <span className="font-bold text-gold-600">
                    {SCHOOLS_BY_LEVEL[level].shortLabel}
                  </span>
                  {SCHOOLS_BY_LEVEL[level].schools.map((school) => (
                    <span
                      key={school}
                      className="rounded-md border border-slate-border bg-white px-2.5 py-0.5 font-medium text-navy-900"
                    >
                      {school}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
