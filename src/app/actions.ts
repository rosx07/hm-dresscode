"use server";

import { revalidatePath } from "next/cache";
import { geocode } from "@/lib/geocoding";
import { getRepository } from "@/lib/repository";
import {
  LOCATION_MAX_LENGTH,
  MAX_MOOD_TAGS,
  MOOD_TAG_MAX_LENGTH,
  normalizeMoodTag,
  OUTFIT_MAX_LENGTH,
} from "@/lib/types";

// 폼 제출 결과. 컴포넌트가 안내 문구를 표시할 때 사용합니다.
export interface FormState {
  // 필드별 안내 문구 (해당 필드에 문제가 있을 때만 존재)
  errors?: {
    location?: string;
    moodTags?: string;
    outfit?: string;
  };
  // 성공 여부 (성공 시 폼 초기화 등에 사용)
  success?: boolean;
  // 사용자에게 보일 상단 메시지
  message?: string;
}

export async function createPost(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const location = String(formData.get("location") ?? "").trim();
  const outfit = String(formData.get("outfit") ?? "").trim();

  // moodTags는 폼에서 JSON 문자열로 전달됩니다. (칩 UI에서 관리)
  let moodTags: string[] = [];
  const rawTags = formData.get("moodTags");
  if (typeof rawTags === "string" && rawTags.length > 0) {
    try {
      const parsed = JSON.parse(rawTags);
      if (Array.isArray(parsed)) {
        moodTags = parsed
          .map((t) => normalizeMoodTag(String(t)))
          .filter((t) => t.length > 0);
      }
    } catch {
      moodTags = [];
    }
  }

  // 중복 제거 (대소문자 구분 없이)
  const seen = new Set<string>();
  moodTags = moodTags.filter((t) => {
    const key = t.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  const errors: NonNullable<FormState["errors"]> = {};

  // 장소: 필수 + 길이 제한
  if (!location) {
    errors.location = "장소를 입력해 주세요.";
  } else if (location.length > LOCATION_MAX_LENGTH) {
    errors.location = `장소는 ${LOCATION_MAX_LENGTH}자 이내로 입력해 주세요.`;
  }

  // 분위기 키워드: 최소 1개 필수 + 개수/길이 제한
  if (moodTags.length === 0) {
    errors.moodTags = "분위기 키워드를 최소 1개 이상 추가해 주세요.";
  } else if (moodTags.length > MAX_MOOD_TAGS) {
    errors.moodTags = `분위기 키워드는 최대 ${MAX_MOOD_TAGS}개까지 추가할 수 있어요.`;
  } else if (moodTags.some((t) => t.length > MOOD_TAG_MAX_LENGTH)) {
    errors.moodTags = `각 키워드는 ${MOOD_TAG_MAX_LENGTH}자 이내로 입력해 주세요.`;
  }

  // 추천 옷차림: 선택 사항. 입력된 경우에만 길이 제한.
  if (outfit.length > OUTFIT_MAX_LENGTH) {
    errors.outfit = `추천 옷차림은 ${OUTFIT_MAX_LENGTH}자 이내로 입력해 주세요.`;
  }

  if (Object.keys(errors).length > 0) {
    return { errors, success: false };
  }

  // 장소명을 좌표로 변환(지오코딩). 실패/결과없음이면 null이 돌아오며,
  // 그래도 등록은 정상 진행합니다. ("검색 결과 없으면 좌표 없음"이 정상 흐름)
  const geo = await geocode(location);

  await getRepository().create({
    location,
    moodTags,
    outfit, // 빈 문자열 허용 (선택 항목)
    latitude: geo?.latitude ?? null,
    longitude: geo?.longitude ?? null,
  });

  revalidatePath("/");

  return {
    success: true,
    message: geo
      ? "등록되었습니다."
      : "등록되었습니다. (장소 좌표를 찾지 못해 지도 표시는 보류됩니다.)",
  };
}

export async function deletePost(id: string): Promise<{ success: boolean }> {
  if (!id) {
    return { success: false };
  }
  const removed = await getRepository().remove(id);
  revalidatePath("/");
  return { success: removed };
}

// 좌표 수동 지정(지도에서 핀을 직접 찍어 지정)용 Server Action.
export async function setPostCoordinates(
  id: string,
  latitude: number,
  longitude: number
): Promise<{ success: boolean }> {
  if (!id || !Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return { success: false };
  }
  const updated = await getRepository().updateCoordinates(
    id,
    latitude,
    longitude
  );
  revalidatePath("/");
  return { success: updated !== null };
}

// 좌표 미확정 게시물을 장소명으로 다시 지오코딩.
// 성공하면 좌표를 채워 저장하고, 실패하면 좌표는 그대로 둡니다.
export async function regeocodePost(
  id: string
): Promise<{ success: boolean }> {
  if (!id) {
    return { success: false };
  }
  const repo = getRepository();
  const posts = await repo.list();
  const target = posts.find((p) => p.id === id);
  if (!target) {
    return { success: false };
  }
  const geo = await geocode(target.location);
  if (!geo) {
    return { success: false };
  }
  const updated = await repo.updateCoordinates(
    id,
    geo.latitude,
    geo.longitude
  );
  revalidatePath("/");
  return { success: updated !== null };
}
