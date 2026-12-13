// 지오코딩(장소명 → 좌표) 모듈.
//
// 목적:
//   - 장소명을 좌표로 변환하는 로직을 "한 곳"에 캡슐화합니다.
//   - 검색 결과가 없거나 외부 서비스가 실패해도 예외를 던지지 않고 null을 돌려줍니다.
//     (등록 흐름이 지오코딩 실패로 막히지 않도록 — "검색 결과 없으면 좌표 없음"이 정상 흐름)
//   - 공급자(provider)를 인터페이스로 분리해, 요청 제한/비용 문제가 생기면
//     Nominatim → Mapbox/Google 등으로 교체하기 쉽게 했습니다.
//
// 주의(공개 Nominatim 사용 정책):
//   - 초당 1회 이하 요청, 식별 가능한 User-Agent 필수, 자동완성 용도 금지.
//   - 출처 표기(ODbL / © OpenStreetMap contributors) 준수.
//   - 상업적/대량 트래픽에는 부적합 → 사용량이 늘면 유료 지오코더로 교체하세요.
//     (아래 GeocodingProvider 인터페이스만 새로 구현하면 됩니다.)

export interface GeocodeResult {
  latitude: number;
  longitude: number;
  // 공급자가 돌려준 정규화된 표시 이름 (있으면)
  displayName?: string;
}

export interface GeocodingProvider {
  geocode(query: string): Promise<GeocodeResult | null>;
}

// Nominatim 응답(JSON 배열)에서 첫 결과의 좌표를 뽑아내는 순수 함수.
// 외부 호출과 분리해 단위 테스트가 쉽도록 했습니다.
// 결과가 없거나 좌표가 유효한 숫자가 아니면 null을 반환합니다.
export function parseNominatimResponse(data: unknown): GeocodeResult | null {
  if (!Array.isArray(data) || data.length === 0) {
    return null;
  }
  const top = data[0] as {
    lat?: string;
    lon?: string;
    display_name?: string;
  };
  const latitude = Number(top.lat);
  const longitude = Number(top.lon);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return null;
  }
  return { latitude, longitude, displayName: top.display_name };
}

// 외부 호출 공통 옵션
const DEFAULT_TIMEOUT_MS = 5000;

// ────────────────────────────────────────────────────────────
// Nominatim (OpenStreetMap) 공급자
// ────────────────────────────────────────────────────────────
export class NominatimProvider implements GeocodingProvider {
  private readonly endpoint: string;
  private readonly userAgent: string;
  private readonly timeoutMs: number;

  constructor(options?: {
    endpoint?: string;
    userAgent?: string;
    timeoutMs?: number;
  }) {
    this.endpoint =
      options?.endpoint ?? "https://nominatim.openstreetmap.org/search";
    // Nominatim 정책상 연락처가 포함된 식별 가능한 User-Agent가 필요합니다.
    // 환경변수로 덮어쓸 수 있게 했습니다.
    this.userAgent =
      options?.userAgent ??
      process.env.GEOCODER_USER_AGENT ??
      "MOODMAP/1.0 (set GEOCODER_USER_AGENT env with contact)";
    this.timeoutMs = options?.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  }

  async geocode(query: string): Promise<GeocodeResult | null> {
    const q = query.trim();
    if (!q) return null;

    const url = new URL(this.endpoint);
    url.searchParams.set("q", q);
    url.searchParams.set("format", "jsonv2");
    url.searchParams.set("limit", "1");
    url.searchParams.set("addressdetails", "0");

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": this.userAgent,
          "Accept-Language": "ko",
        },
        signal: controller.signal,
      });

      if (!res.ok) {
        // 요청 제한(429)/장애(5xx) 등 → 실패로 보고 null (등록은 계속 진행)
        return null;
      }

      const data: unknown = await res.json();
      // 검색 결과 없음/좌표 무효 → null (정상 흐름)
      return parseNominatimResponse(data);
    } catch {
      // 네트워크 오류/타임아웃/abort → null
      return null;
    } finally {
      clearTimeout(timer);
    }
  }
}

// ────────────────────────────────────────────────────────────
// 기본 공급자 (싱글턴)
// ────────────────────────────────────────────────────────────
let provider: GeocodingProvider | undefined;

export function getGeocoder(): GeocodingProvider {
  if (!provider) {
    provider = new NominatimProvider();
  }
  return provider;
}

// 편의 함수: 실패 시 null. 호출부는 결과가 null일 수 있음을 전제로 사용하세요.
export async function geocode(query: string): Promise<GeocodeResult | null> {
  return getGeocoder().geocode(query);
}
