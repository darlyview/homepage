"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { NAV_LINKS, SITE_INFO } from "@/data/siteContent";

function BrandMark() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="36" height="36" rx="9" fill="#0F1F3D" />
      <path
        d="M9.5 25L18 9.5L26.5 25"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 25L22.5 14"
        stroke="#C89B3C"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="22.5" cy="14" r="2.2" fill="#C89B3C" />
    </svg>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? "border-b border-slate-border/90 bg-white/95 shadow-sm backdrop-blur-md"
          : "border-b border-slate-border/60 bg-white/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* 브랜드 로고 */}
        <a
          href="#top"
          className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 rounded-lg"
          aria-label="달리수학 홈으로 이동"
        >
          <BrandMark />
          <div className="flex flex-col leading-none">
            <span className="text-lg font-extrabold tracking-tight text-navy-900">
              {SITE_INFO.brandName}
            </span>
            <span className="mt-0.5 text-[10px] font-semibold tracking-[0.18em] text-gold-600">
              {SITE_INFO.brandEn}
            </span>
          </div>
        </a>

        {/* 데스크톱 내비게이션 */}
        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="주요 메뉴"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] font-semibold text-slate-body transition-colors hover:text-navy-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* 우측 CTA */}
        <div className="flex items-center gap-3">
          <a
            href="#consultation"
            className="hidden items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition-colors hover:bg-navy-800 sm:inline-flex"
          >
            무료 학습 진단 신청
            <ArrowRight className="h-3.5 w-3.5 text-gold-300" />
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-border text-navy-900 transition-colors hover:bg-slate-surface lg:hidden"
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isOpen ? "메뉴 닫기" : "메뉴 열기"}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* 모바일 드로어 */}
      {isOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-border bg-white lg:hidden"
        >
          <nav
            className="mx-auto flex max-w-6xl flex-col px-4 py-4 sm:px-6"
            aria-label="모바일 메뉴"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="border-b border-slate-border/60 py-3.5 text-[15px] font-semibold text-navy-900 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#consultation"
              onClick={() => setIsOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3.5 text-[15px] font-bold text-white"
            >
              무료 학습 진단·상담 신청
              <ArrowRight className="h-4 w-4 text-gold-300" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
