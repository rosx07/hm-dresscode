import { describe, it, expect } from "vitest";
import {
  collectUniqueMoods,
  filterPostsByMoods,
  postMatchesMoods,
} from "./filter";
import type { Post } from "./types";

function makePost(id: string, moodTags: string[]): Post {
  return {
    id,
    location: `장소-${id}`,
    latitude: null,
    longitude: null,
    moodTags,
    outfit: "",
    createdAt: "2026-12-12T00:00:00.000Z",
  };
}

describe("postMatchesMoods", () => {
  it("선택이 없으면 항상 통과한다", () => {
    expect(postMatchesMoods({ moodTags: ["힙한"] }, [])).toBe(true);
  });

  it("선택한 키워드를 포함하면 통과한다", () => {
    expect(postMatchesMoods({ moodTags: ["힙한", "미니멀"] }, ["미니멀"])).toBe(
      true
    );
  });

  it("여러 키워드는 OR 매칭 — 하나라도 포함하면 통과", () => {
    expect(
      postMatchesMoods({ moodTags: ["모던"] }, ["스포티", "모던"])
    ).toBe(true);
  });

  it("선택한 키워드를 전혀 포함하지 않으면 탈락", () => {
    expect(postMatchesMoods({ moodTags: ["모던"] }, ["스포티"])).toBe(false);
  });

  it("대소문자와 공백을 무시하고 비교한다", () => {
    expect(postMatchesMoods({ moodTags: ["Casual"] }, [" casual "])).toBe(true);
  });
});

describe("filterPostsByMoods", () => {
  const posts = [
    makePost("a", ["스포츠", "캐주얼"]),
    makePost("b", ["모던", "차분한"]),
    makePost("c", ["캐주얼", "힙한"]),
  ];

  it("선택이 없으면 전체를 반환한다", () => {
    expect(filterPostsByMoods(posts, [])).toHaveLength(3);
  });

  it("단일 키워드로 거른다", () => {
    const result = filterPostsByMoods(posts, ["캐주얼"]);
    expect(result.map((p) => p.id)).toEqual(["a", "c"]);
  });

  it("여러 키워드는 OR로 합집합을 반환한다", () => {
    const result = filterPostsByMoods(posts, ["모던", "힙한"]);
    expect(result.map((p) => p.id)).toEqual(["b", "c"]);
  });

  it("해당 없는 키워드면 빈 배열", () => {
    expect(filterPostsByMoods(posts, ["격식"])).toEqual([]);
  });
});

describe("collectUniqueMoods", () => {
  it("중복을 제거하고 등장 순서를 유지한다", () => {
    const posts = [
      makePost("a", ["캐주얼", "힙한"]),
      makePost("b", ["캐주얼", "모던"]),
    ];
    expect(collectUniqueMoods(posts)).toEqual(["캐주얼", "힙한", "모던"]);
  });

  it("대소문자가 다르면 처음 표기로 합친다", () => {
    const posts = [makePost("a", ["Casual"]), makePost("b", ["casual"])];
    expect(collectUniqueMoods(posts)).toEqual(["Casual"]);
  });

  it("빈 목록이면 빈 배열", () => {
    expect(collectUniqueMoods([])).toEqual([]);
  });
});
