import type { Metadata } from "next";
import "./globals.css";
import { ALL_SCHOOLS, SITE_INFO } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "달리수학 | 포천 초·중·고 수학 전문 — 완전 달리 생각하는 수학",
  description:
    "“수학을 배워서 어디에 쓰지?” 그 질문에 답하는 포천 초·중·고 수학 전문 달리수학. 학생이 직접 공식을 만들어 쓰고, 백지시험과 구두시험으로 진짜 실력을 검증합니다. 왕방초·포천초·유암초·청성초·신북초·포천중·포천여중·경북중·삼성중·포천고·포천일고 맞춤 연계.",
  keywords: [
    "달리수학",
    "포천 수학학원",
    "포천 초등수학",
    "포천 중등수학",
    "포천 고등수학",
    "백지시험",
    "구두시험",
    "수학 사고력",
    ...ALL_SCHOOLS.map((school) => `${school} 수학학원`),
  ],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "달리수학",
    title: "달리수학 | 이런 풀이법 처음 본다, 완전 달리 생각하는 수학",
    description:
      "포천 초·중·고 수학 전문. 참고서에도 인강에도 나오지 않는 공식을 학생이 직접 만들어 씁니다. 백지시험과 구두시험으로 시험 성적을 걱정하지 않는 진짜 실력을 만듭니다.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: SITE_INFO.brandName,
  alternateName: SITE_INFO.brandEn,
  description:
    "포천 초·중·고 수학 전문 학원. 원리 탐구, 학생 주도 공식 설계, 백지시험 및 구두시험을 통해 독창적 풀이법과 흔들리지 않는 내신·수능 실력을 기릅니다.",
  areaServed: {
    "@type": "City",
    name: "포천시",
  },
  address: {
    "@type": "PostalAddress",
    addressRegion: "경기도",
    addressLocality: "포천시",
    streetAddress: SITE_INFO.address,
  },
  telephone: SITE_INFO.phone,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-white text-slate-ink antialiased">
        {children}
      </body>
    </html>
  );
}
