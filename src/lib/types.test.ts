import { describe, it, expect } from "vitest";
import { hasCoordinates, normalizeMoodTag } from "./types";

describe("normalizeMoodTag", () => {
  it("앞의 # 기호를 제거한다", () => {
    expect(normalizeMoodTag("#힙한")).toBe("힙한");
    expect(normalizeMoodTag("##모던")).toBe("모던");
  });

  it("앞뒤 공백을 제거한다", () => {
    expect(normalizeMoodTag("  캐주얼  ")).toBe("캐주얼");
    expect(normalizeMoodTag(" # 감성 ")).toBe("감성");
  });

  it("빈 문자열은 그대로 빈 문자열", () => {
    expect(normalizeMoodTag("   ")).toBe("");
    expect(normalizeMoodTag("#")).toBe("");
  });
});

describe("hasCoordinates", () => {
  it("위도·경도가 모두 유효한 숫자면 true", () => {
    expect(hasCoordinates({ latitude: 37.5, longitude: 127.0 })).toBe(true);
    expect(hasCoordinates({ latitude: 0, longitude: 0 })).toBe(true);
  });

  it("하나라도 null이면 false", () => {
    expect(hasCoordinates({ latitude: 37.5, longitude: null })).toBe(false);
    expect(hasCoordinates({ latitude: null, longitude: 127.0 })).toBe(false);
    expect(hasCoordinates({ latitude: null, longitude: null })).toBe(false);
  });

  it("NaN이면 false", () => {
    expect(hasCoordinates({ latitude: NaN, longitude: 127.0 })).toBe(false);
  });
});
