// MOODMAP 도메인 타입.
//
// 장소마다 가진 분위기를 해시태그로 기록하고, 그 장소에 어울리는 옷차림을
// 선택적으로 공유하는 서비스입니다.
//
// 설계 메모(다음 주 지도 기능 대비):
//   - location(장소명/주소)과 좌표(latitude/longitude)를 분리해 저장합니다.
//   - 지금은 좌표를 입력받지 않으므로 null을 허용합니다.
//     추후 지도 API 연동 시 좌표만 채워 넣으면 됩니다.

// 입력 길이 제한
export const LOCATION_MAX_LENGTH = 120;
export const OUTFIT_MAX_LENGTH = 300;
export const MOOD_TAG_MAX_LENGTH = 20;
export const MAX_MOOD_TAGS = 20;

// 저장되는 게시물 레코드
export interface Post {
  // 게시물 고유 ID
  id: string;
  // 사용자가 입력한 장소명 또는 주소
  location: string;
  // 위도 (현재는 null 허용 — 지도 기능에서 채움)
  latitude: number | null;
  // 경도 (현재는 null 허용 — 지도 기능에서 채움)
  longitude: number | null;
  // 분위기 키워드 배열 (최소 1개)
  moodTags: string[];
  // 추천 옷차림 (선택, 빈 문자열 허용)
  outfit: string;
  // 등록 날짜 (ISO 8601 문자열)
  createdAt: string;
}

// 저장 시 입력값 (id/createdAt은 저장소가 부여)
export type PostInput = Omit<Post, "id" | "createdAt">;

// 해시태그 한 개를 정규화합니다.
// 앞의 # 기호와 공백을 제거합니다. (화면 표시용 # 은 렌더링 단계에서 붙입니다.)
export function normalizeMoodTag(raw: string): string {
  return raw.trim().replace(/^#+/, "").trim();
}

// 좌표(위도/경도)가 모두 유효한 숫자로 채워졌는지 확인합니다.
// 지도 기능에서 "핀을 찍을 수 있는 게시물"과 "위치 미확정 게시물"을 구분하는 기준입니다.
export function hasCoordinates(
  post: Pick<Post, "latitude" | "longitude">
): boolean {
  return (
    typeof post.latitude === "number" &&
    Number.isFinite(post.latitude) &&
    typeof post.longitude === "number" &&
    Number.isFinite(post.longitude)
  );
}
