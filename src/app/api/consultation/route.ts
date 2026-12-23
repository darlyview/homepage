import { NextResponse } from "next/server";
import { SCHOOLS_BY_LEVEL, type SchoolLevel } from "@/data/siteContent";

interface ConsultationPayload {
  parentName?: unknown;
  phone?: unknown;
  schoolLevel?: unknown;
  schoolName?: unknown;
  grade?: unknown;
  concerns?: unknown;
  preferredTime?: unknown;
  message?: unknown;
  agreedToPrivacy?: unknown;
}

const VALID_LEVELS: SchoolLevel[] = ["elementary", "middle", "high"];

export async function POST(request: Request) {
  let body: ConsultationPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "요청 형식이 올바르지 않습니다." },
      { status: 400 }
    );
  }

  const parentName =
    typeof body.parentName === "string" ? body.parentName.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const schoolLevel =
    typeof body.schoolLevel === "string" &&
    VALID_LEVELS.includes(body.schoolLevel as SchoolLevel)
      ? (body.schoolLevel as SchoolLevel)
      : null;
  const schoolName =
    typeof body.schoolName === "string" ? body.schoolName.trim() : "";
  const grade = typeof body.grade === "string" ? body.grade.trim() : "";
  const concerns = Array.isArray(body.concerns)
    ? body.concerns.filter((item): item is string => typeof item === "string")
    : [];
  const preferredTime =
    typeof body.preferredTime === "string" && body.preferredTime.trim()
      ? body.preferredTime.trim()
      : "시간 무관";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const agreedToPrivacy = body.agreedToPrivacy === true;

  if (!parentName || parentName.length > 40) {
    return NextResponse.json(
      { ok: false, error: "학부모님 성함을 정확히 입력해 주세요." },
      { status: 400 }
    );
  }

  const phoneDigits = phone.replace(/\D/g, "");
  if (phoneDigits.length < 9 || phoneDigits.length > 11) {
    return NextResponse.json(
      { ok: false, error: "연락처를 정확히 입력해 주세요." },
      { status: 400 }
    );
  }

  if (!schoolLevel) {
    return NextResponse.json(
      { ok: false, error: "학생 구분(초등/중등/고등)을 선택해 주세요." },
      { status: 400 }
    );
  }

  if (!schoolName || schoolName.length > 60) {
    return NextResponse.json(
      { ok: false, error: "학교명을 선택하거나 입력해 주세요." },
      { status: 400 }
    );
  }

  if (!grade || grade.length > 30) {
    return NextResponse.json(
      { ok: false, error: "학년을 선택해 주세요." },
      { status: 400 }
    );
  }

  if (!agreedToPrivacy) {
    return NextResponse.json(
      {
        ok: false,
        error: "상담 접수를 위해 개인정보 수집·이용에 동의해 주세요.",
      },
      { status: 400 }
    );
  }

  const now = new Date();
  const id = `Darly-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

  // --------------------------------------------------------------------------
  // 실제 운영 연동 지점:
  // 1) 이메일 발송: Resend / Nodemailer API 호출
  // 2) 구글 시트 적재: Google Apps Script Webhook POST
  // 3) 카카오 알림톡 / 문자: Solapi 등 알림 API 호출
  // --------------------------------------------------------------------------
  console.info("[달리수학 상담 신청 접수]", {
    id,
    receivedAt: now.toISOString(),
    parentName,
    phone,
    schoolLevel,
    schoolName,
    grade,
    concerns,
    preferredTime,
    message,
  });

  return NextResponse.json(
    {
      ok: true,
      id,
      receivedAt: now.toISOString(),
      summary: {
        id,
        parentName,
        phone,
        schoolLevelLabel: SCHOOLS_BY_LEVEL[schoolLevel].label,
        schoolName,
        grade,
        preferredTime,
        concernsCount: concerns.length,
      },
    },
    { status: 200 }
  );
}
