import { describe, it, expect } from "vitest";
import { parseNominatimResponse } from "./geocoding";

describe("parseNominatimResponse", () => {
  it("첫 결과의 좌표를 숫자로 변환한다", () => {
    const data = [
      { lat: "37.5447", lon: "127.0557", display_name: "성수동" },
      { lat: "0", lon: "0" },
    ];
    expect(parseNominatimResponse(data)).toEqual({
      latitude: 37.5447,
      longitude: 127.0557,
      displayName: "성수동",
    });
  });

  it("빈 배열이면 null (검색 결과 없음)", () => {
    expect(parseNominatimResponse([])).toBeNull();
  });

  it("배열이 아니면 null", () => {
    expect(parseNominatimResponse({ lat: "1", lon: "2" })).toBeNull();
    expect(parseNominatimResponse(null)).toBeNull();
    expect(parseNominatimResponse(undefined)).toBeNull();
  });

  it("좌표가 숫자가 아니면 null", () => {
    expect(
      parseNominatimResponse([{ lat: "abc", lon: "127.0" }])
    ).toBeNull();
    expect(parseNominatimResponse([{ lon: "127.0" }])).toBeNull();
  });

  it("displayName이 없어도 좌표만 반환한다", () => {
    const result = parseNominatimResponse([{ lat: "35.1", lon: "129.0" }]);
    expect(result).toEqual({
      latitude: 35.1,
      longitude: 129.0,
      displayName: undefined,
    });
  });
});
