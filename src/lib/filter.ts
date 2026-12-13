// 분위기 키워드 필터 로직 (순수 함수).
//
// UI와 분리해 단위 테스트가 쉽도록 했습니다.
// - 선택된 키워드가 없으면 전체를 반환합니다.
// - 여러 키워드를 선택하면 OR 매칭: 하나라도 포함하면 통과합니다.
// - 대소문자/앞뒤 공백은 무시하고 비교합니다.

import type { Post } from "./types";

// 게시물이 선택된 키워드 중 하나라도 가지고 있는지 (OR 매칭)
export function postMatchesMoods(
  post: Pick<Post, "moodTags">,
  selected: string[]
): boolean {
  if (selected.length === 0) {
    return true;
  }
  const normalizedTags = new Set(
    post.moodTags.map((t) => t.trim().toLowerCase())
  );
  return selected.some((s) => normalizedTags.has(s.trim().toLowerCase()));
}

// 선택된 키워드로 게시물 목록을 거릅니다.
export function filterPostsByMoods<T extends Pick<Post, "moodTags">>(
  posts: T[],
  selected: string[]
): T[] {
  if (selected.length === 0) {
    return posts;
  }
  return posts.filter((p) => postMatchesMoods(p, selected));
}

// 게시물 목록에서 고유한 분위기 키워드를 추출합니다. (칩 UI용)
// 대소문자 차이는 하나로 합치되, 처음 등장한 표기를 유지합니다.
export function collectUniqueMoods(
  posts: Pick<Post, "moodTags">[]
): string[] {
  const seen = new Map<string, string>(); // lowercase -> 원래 표기
  for (const post of posts) {
    for (const tag of post.moodTags) {
      const key = tag.trim().toLowerCase();
      if (key && !seen.has(key)) {
        seen.set(key, tag.trim());
      }
    }
  }
  return Array.from(seen.values());
}
