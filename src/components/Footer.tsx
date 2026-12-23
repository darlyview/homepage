import { ALL_SCHOOLS, NAV_LINKS, SITE_INFO } from "@/data/siteContent";

export default function Footer() {
  return (
    <footer className="bg-navy-950 pt-12 pb-24 text-slate-400 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-white/10 pb-8 md:grid-cols-12">
          {/* 브랜드 */}
          <div className="md:col-span-5">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-extrabold text-white">
                {SITE_INFO.brandName}
              </span>
              <span className="text-[11px] font-semibold tracking-[0.08em] text-gold-400">
                {SITE_INFO.brandEn}
              </span>
            </div>
            <p className="mt-2.5 text-[14px] leading-relaxed text-slate-300">
              {SITE_INFO.tagline}
              <br />
              백지시험과 구두시험으로 시험 성적을 걱정하지 않는 진짜 실력을
              만듭니다.
            </p>
          </div>

          {/* 바로가기 */}
          <div className="md:col-span-3">
            <p className="text-[13px] font-bold text-white">메뉴 바로가기</p>
            <ul className="mt-3 space-y-2 text-[13.5px]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-gold-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#consultation"
                  className="font-semibold text-gold-300 transition-colors hover:text-gold-200"
                >
                  무료 학습 진단·상담 신청
                </a>
              </li>
            </ul>
          </div>

          {/* 연계 학교 & 정보 */}
          <div className="md:col-span-4">
            <p className="text-[13px] font-bold text-white">
              포천 지역 연계 학교
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-slate-300">
              {ALL_SCHOOLS.join(" · ")}
            </p>
            <p className="mt-4 text-[12.5px] leading-relaxed text-slate-400">
              주소: {SITE_INFO.address}
              <br />
              대표번호: {SITE_INFO.phone} · 대표: {SITE_INFO.representative}
              <br />
              사업자등록번호: {SITE_INFO.businessNumber}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 text-[12px] text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} 달리수학 (Darly Math). All rights reserved.</p>
          <p>예시 정보·사례는 실제 학원 운영 정보로 간편 교체 가능합니다.</p>
        </div>
      </div>
    </footer>
  );
}
