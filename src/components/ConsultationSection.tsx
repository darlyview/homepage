"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  Phone,
  ShieldCheck,
  Send,
  RotateCcw,
} from "lucide-react";
import {
  CONCERN_OPTIONS,
  PREFERRED_TIME_OPTIONS,
  SCHOOLS_BY_LEVEL,
  SITE_INFO,
  type SchoolLevel,
} from "@/data/siteContent";

interface SubmissionSummary {
  id: string;
  parentName: string;
  phone: string;
  schoolLevelLabel: string;
  schoolName: string;
  grade: string;
  preferredTime: string;
  concernsCount: number;
}

function formatKoreanPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  if (digits.length <= 10) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

export default function ConsultationSection() {
  const [parentName, setParentName] = useState("");
  const [phone, setPhone] = useState("");
  const [schoolLevel, setSchoolLevel] = useState<SchoolLevel>("middle");
  const [schoolName, setSchoolName] = useState("포천중");
  const [customSchool, setCustomSchool] = useState("");
  const [grade, setGrade] = useState(SCHOOLS_BY_LEVEL.middle.grades[1]);
  const [concerns, setConcerns] = useState<string[]>([CONCERN_OPTIONS[2]]);
  const [preferredTime, setPreferredTime] = useState<string>(
    PREFERRED_TIME_OPTIONS[2]
  );
  const [message, setMessage] = useState("");
  const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);
  const [showPrivacyDetail, setShowPrivacyDetail] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [summary, setSummary] = useState<SubmissionSummary | null>(null);

  const levelMeta = SCHOOLS_BY_LEVEL[schoolLevel];

  const handleLevelChange = (level: SchoolLevel) => {
    setSchoolLevel(level);
    setSchoolName(SCHOOLS_BY_LEVEL[level].schools[0]);
    setCustomSchool("");
    setGrade(SCHOOLS_BY_LEVEL[level].grades[0]);
  };

  const toggleConcern = (option: string) => {
    setConcerns((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const finalSchoolName =
      schoolName === "직접 입력" ? customSchool.trim() : schoolName;

    if (!parentName.trim()) {
      setErrorMessage("학부모님 성함을 입력해 주세요.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 9) {
      setErrorMessage("연락받으실 휴대폰 번호를 정확히 입력해 주세요.");
      return;
    }
    if (!finalSchoolName) {
      setErrorMessage("학교명을 선택하거나 직접 입력해 주세요.");
      return;
    }
    if (!agreedToPrivacy) {
      setErrorMessage("상담 신청을 위해 개인정보 수집·이용에 동의해 주세요.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          parentName: parentName.trim(),
          phone: phone.trim(),
          schoolLevel,
          schoolName: finalSchoolName,
          grade,
          concerns,
          preferredTime,
          message: message.trim(),
          agreedToPrivacy,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setErrorMessage(
          data.error || "신청 접수 중 문제가 발생했습니다. 다시 시도해 주세요."
        );
        return;
      }

      setSummary(data.summary);
    } catch {
      setErrorMessage(
        "네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSummary(null);
    setErrorMessage(null);
    setParentName("");
    setPhone("");
    setMessage("");
    setAgreedToPrivacy(false);
  };

  return (
    <section
      id="consultation"
      className="relative overflow-hidden bg-navy-900 py-16 text-white sm:py-22 lg:py-24"
    >
      <div className="bg-math-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* 좌측: 안내 및 학원 정보 */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="inline-block rounded-full border border-gold-400/40 bg-gold-400/10 px-3.5 py-1 text-[12px] font-bold tracking-wider text-gold-300">
                FREE DIAGNOSTIC &amp; CONSULTATION
              </span>
              <h2 className="mt-4 text-[27px] leading-[1.3] font-extrabold tracking-tight sm:text-[36px]">
                30초 만에 신청하는
                <span className="mt-1 block text-gold-300">
                  무료 학습 진단·상담
                </span>
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-slate-200">
                아이가 왜 열심히 해도 성적이 멈춰 있는지, 어떤 개념에서 ‘가짜
                이해’가 생겼는지 직접 확인해 드립니다. 부담 없이 상담부터 받아
                보세요.
              </p>

              {/* 3단계 진단 절차 */}
              <div className="mt-8 space-y-4">
                {[
                  {
                    step: "01",
                    title: "간편 상담 신청",
                    desc: "학생 학년·학교와 현재 고민을 체크해 접수합니다.",
                  },
                  {
                    step: "02",
                    title: "전화 일정 조율",
                    desc: "희망 시간대에 맞춰 방문 진단 일정을 안내해 드립니다.",
                  },
                  {
                    step: "03",
                    title: "사고력 진단 & 맞춤 로드맵",
                    desc: "문제 접근 습관을 분석해 달리수학 맞춤 방향을 제안합니다.",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gold-400/20 text-[12px] font-extrabold text-gold-300">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-[15px] font-bold text-white">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[13.5px] text-slate-300">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 오시는 길 / 연락처 (예시 정보) */}
            <div className="mt-10 rounded-2xl border border-white/12 bg-navy-950/70 p-5 sm:p-6">
              <p className="text-[12px] font-bold tracking-wider text-gold-300">
                달리수학 상담 안내 (예시 정보)
              </p>
              <div className="mt-4 space-y-3 text-[13.5px] text-slate-200">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  <div>
                    <p className="font-semibold text-white">
                      {SITE_INFO.address}
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-slate-400">
                      {SITE_INFO.addressNote}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                  <span className="font-semibold text-white">
                    {SITE_INFO.phone}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  <div className="space-y-0.5 text-[13px]">
                    {SITE_INFO.hours.map((h) => (
                      <p key={h.day}>
                        <span className="text-slate-400">{h.day}:</span>{" "}
                        <span className="text-slate-100">{h.time}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 우측: 상담 신청 폼 */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white p-6 text-slate-ink shadow-2xl sm:p-8 lg:p-9">
              {summary ? (
                <div className="py-6 text-center sm:py-10">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-50 text-gold-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 text-[22px] font-extrabold text-navy-900 sm:text-[24px]">
                    상담 신청이 정상적으로 접수되었습니다.
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-slate-body">
                    <strong>{summary.parentName}</strong> 학부모님, 남겨주신
                    희망 시간대에 맞춰 빠르게 연락드리겠습니다.
                  </p>

                  <div className="mx-auto mt-6 max-w-md rounded-xl border border-slate-border bg-slate-surface p-5 text-left text-[13.5px]">
                    <dl className="space-y-2">
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-muted">접수 번호</dt>
                        <dd className="font-mono font-bold text-navy-900">
                          {summary.id}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-muted">연락처</dt>
                        <dd className="font-semibold text-navy-900">
                          {summary.phone}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-muted">학생 정보</dt>
                        <dd className="font-semibold text-navy-900">
                          {summary.schoolLevelLabel} · {summary.schoolName} ·{" "}
                          {summary.grade}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-muted">희망 시간대</dt>
                        <dd className="font-semibold text-navy-900">
                          {summary.preferredTime}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-muted">선택 고민</dt>
                        <dd className="font-semibold text-navy-900">
                          {summary.concernsCount}개 항목
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <p className="mt-4 text-[12px] text-slate-muted">
                    ※ 현재 데모(예시) 접수 API가 연결되어 있습니다. 실제 운영 시
                    이메일·구글시트·카카오 알림 연동이 가능합니다.
                  </p>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl border border-slate-border bg-white px-5 py-3 text-[14px] font-bold text-navy-900 transition-colors hover:bg-slate-surface"
                  >
                    <RotateCcw className="h-4 w-4" />
                    추가 상담 신청하기
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <h3 className="text-[20px] font-extrabold text-navy-900 sm:text-[22px]">
                      무료 학습 진단·상담 신청서
                    </h3>
                    <p className="mt-1 text-[13.5px] text-slate-muted">
                      필수 항목(*)만 입력하시면 간편하게 신청이 완료됩니다.
                    </p>
                  </div>

                  {/* 학부모 성함 & 연락처 */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="parentName"
                        className="mb-1.5 block text-[13.5px] font-bold text-navy-900"
                      >
                        학부모님 성함 <span className="text-gold-600">*</span>
                      </label>
                      <input
                        id="parentName"
                        type="text"
                        required
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        placeholder="예: 김OO"
                        className="w-full rounded-xl border border-slate-border bg-slate-surface/50 px-4 py-3 text-[14.5px] text-navy-900 outline-none transition focus:border-navy-900 focus:bg-white focus:ring-2 focus:ring-navy-900/10"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block text-[13.5px] font-bold text-navy-900"
                      >
                        연락처 <span className="text-gold-600">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) =>
                          setPhone(formatKoreanPhone(e.target.value))
                        }
                        placeholder="010-0000-0000"
                        className="w-full rounded-xl border border-slate-border bg-slate-surface/50 px-4 py-3 text-[14.5px] text-navy-900 outline-none transition focus:border-navy-900 focus:bg-white focus:ring-2 focus:ring-navy-900/10"
                      />
                    </div>
                  </div>

                  {/* 학생 구분 토글 */}
                  <div>
                    <span className="mb-1.5 block text-[13.5px] font-bold text-navy-900">
                      학생 구분 <span className="text-gold-600">*</span>
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {(Object.keys(SCHOOLS_BY_LEVEL) as SchoolLevel[]).map(
                        (level) => {
                          const active = schoolLevel === level;
                          return (
                            <button
                              key={level}
                              type="button"
                              onClick={() => handleLevelChange(level)}
                              className={`rounded-xl border px-3 py-2.5 text-[14px] font-bold transition ${
                                active
                                  ? "border-navy-900 bg-navy-900 text-white"
                                  : "border-slate-border bg-white text-slate-body hover:border-navy-900/40"
                              }`}
                            >
                              {SCHOOLS_BY_LEVEL[level].label}
                            </button>
                          );
                        }
                      )}
                    </div>
                  </div>

                  {/* 학교 빠른 선택 */}
                  <div>
                    <span className="mb-1.5 block text-[13.5px] font-bold text-navy-900">
                      학교 선택 <span className="text-gold-600">*</span>
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {[...levelMeta.schools, "직접 입력"].map((school) => {
                        const active = schoolName === school;
                        return (
                          <button
                            key={school}
                            type="button"
                            onClick={() => setSchoolName(school)}
                            className={`rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition ${
                              active
                                ? "border-gold-500 bg-gold-50 text-navy-900 ring-1 ring-gold-400"
                                : "border-slate-border bg-white text-slate-body hover:border-navy-900/30"
                            }`}
                          >
                            {school}
                          </button>
                        );
                      })}
                    </div>

                    {schoolName === "직접 입력" && (
                      <input
                        type="text"
                        value={customSchool}
                        onChange={(e) => setCustomSchool(e.target.value)}
                        placeholder="재학 중인 학교명을 입력해 주세요"
                        className="mt-2.5 w-full rounded-xl border border-slate-border bg-slate-surface/50 px-4 py-2.5 text-[14px] text-navy-900 outline-none focus:border-navy-900 focus:bg-white focus:ring-2 focus:ring-navy-900/10"
                      />
                    )}
                  </div>

                  {/* 학년 & 희망 시간대 */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="grade"
                        className="mb-1.5 block text-[13.5px] font-bold text-navy-900"
                      >
                        학년 <span className="text-gold-600">*</span>
                      </label>
                      <select
                        id="grade"
                        value={grade}
                        onChange={(e) => setGrade(e.target.value)}
                        className="w-full rounded-xl border border-slate-border bg-slate-surface/50 px-4 py-3 text-[14.5px] text-navy-900 outline-none focus:border-navy-900 focus:bg-white focus:ring-2 focus:ring-navy-900/10"
                      >
                        {levelMeta.grades.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="preferredTime"
                        className="mb-1.5 block text-[13.5px] font-bold text-navy-900"
                      >
                        희망 상담 시간대
                      </label>
                      <select
                        id="preferredTime"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full rounded-xl border border-slate-border bg-slate-surface/50 px-4 py-3 text-[14.5px] text-navy-900 outline-none focus:border-navy-900 focus:bg-white focus:ring-2 focus:ring-navy-900/10"
                      >
                        {PREFERRED_TIME_OPTIONS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* 현재 가장 큰 고민 */}
                  <div>
                    <span className="mb-2 block text-[13.5px] font-bold text-navy-900">
                      현재 가장 큰 고민 (중복 선택 가능)
                    </span>
                    <div className="space-y-2">
                      {CONCERN_OPTIONS.map((option) => {
                        const checked = concerns.includes(option);
                        return (
                          <label
                            key={option}
                            className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-[13.5px] transition ${
                              checked
                                ? "border-navy-900/35 bg-navy-900/[0.04] font-semibold text-navy-900"
                                : "border-slate-border bg-white text-slate-body hover:border-navy-900/20"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleConcern(option)}
                              className="h-4 w-4 rounded border-slate-300 accent-navy-900"
                            />
                            <span>{option}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* 추가 메모 */}
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-[13.5px] font-bold text-navy-900"
                    >
                      추가로 남기실 말씀 (선택)
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="현재 성적대, 선행 여부, 궁금한 점 등을 편하게 적어 주세요."
                      className="w-full resize-none rounded-xl border border-slate-border bg-slate-surface/50 px-4 py-3 text-[14px] text-navy-900 outline-none focus:border-navy-900 focus:bg-white focus:ring-2 focus:ring-navy-900/10"
                    />
                  </div>

                  {/* 개인정보 동의 */}
                  <div className="rounded-xl border border-slate-border bg-slate-surface/70 px-4 py-3">
                    <div className="flex items-center justify-between gap-2">
                      <label className="flex cursor-pointer items-center gap-2.5 text-[13px] font-semibold text-navy-900">
                        <input
                          type="checkbox"
                          checked={agreedToPrivacy}
                          onChange={(e) => setAgreedToPrivacy(e.target.checked)}
                          className="h-4 w-4 rounded border-slate-300 accent-navy-900"
                        />
                        <ShieldCheck className="h-4 w-4 text-gold-600" />
                        <span>
                          개인정보 수집·이용 동의{" "}
                          <span className="text-gold-600">(필수)</span>
                        </span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowPrivacyDetail((p) => !p)}
                        className="text-[12px] font-medium text-slate-muted underline underline-offset-2 hover:text-navy-900"
                      >
                        {showPrivacyDetail ? "닫기" : "내용 보기"}
                      </button>
                    </div>
                    {showPrivacyDetail && (
                      <p className="mt-2 border-t border-slate-border pt-2 text-[12px] leading-relaxed text-slate-body">
                        수집 항목: 학부모 성함, 연락처, 학생 학교·학년, 학습 고민
                        · 수집 목적: 무료 학습 진단 및 상담 일정 안내 · 보유
                        기간: 상담 종료 후 6개월 또는 삭제 요청 시 즉시 파기.
                      </p>
                    )}
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-[13.5px] font-semibold text-rose-700"
                    >
                      {errorMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-4 text-[16px] font-bold text-white shadow-lg transition hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        신청 접수 중...
                      </>
                    ) : (
                      <>
                        <Send className="h-4.5 w-4.5 text-gold-300" />
                        무료 학습 진단·상담 신청하기
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
