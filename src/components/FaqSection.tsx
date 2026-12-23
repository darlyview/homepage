"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQ_ITEMS } from "@/data/siteContent";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-16 sm:py-22 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-900/6 px-3.5 py-1 text-[12px] font-bold tracking-wider text-navy-900">
            <HelpCircle className="h-3.5 w-3.5 text-gold-600" />
            FAQ
          </span>
          <h2 className="mt-4 text-[26px] leading-[1.3] font-extrabold tracking-tight text-navy-900 sm:text-[34px]">
            학부모님들이 자주 묻는 질문
          </h2>
          <p className="mt-3 text-[15px] text-slate-body">
            전화하시기 전 궁금해하시는 부분을 미리 정리했습니다.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-navy-900/25 bg-slate-surface/60"
                    : "border-slate-border bg-white hover:border-navy-900/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                >
                  <span className="flex items-start gap-3 text-[15.5px] leading-[1.45] font-bold text-navy-900 sm:text-[16.5px]">
                    <span className="text-gold-600">Q.</span>
                    <span>{item.question}</span>
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-navy-900" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${idx}`}
                    className="border-t border-slate-border/70 px-5 pt-4 pb-5 text-[14.5px] leading-[1.75] text-slate-body sm:px-6 sm:pl-12"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
