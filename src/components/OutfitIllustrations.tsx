// 카드별 패션 코디 일러스트 (인라인 SVG, 외부 이미지/라이브러리 X).
//
// 공통 규칙:
//  - viewBox="0 0 100 150" 세로형 좌표계, preserveAspectRatio="xMidYMax meet"
//    → 인물이 하단 기준으로 가운데 정렬, 비율 유지(모바일/2열에서도 안 깨짐)
//  - 플랫 미니멀: 얇은 라인 + 단색 면, 그림자 최소
//  - 얼굴 디테일 없는 마네킹형 전신 1명
//  - 인물이 영역 높이의 약 75~80% 차지, 상단 해시태그 칩과 겹치지 않게 여백

type OutfitId = "seongsu" | "hangang" | "hannam" | "itaewon" | "bukchon";

const STROKE = "#2b3445";
const SW = 1.2;

// 공통 머리(얼굴 생략된 빈 타원) + 목
function Head({ skin = "#e8d9cd" }: { skin?: string }) {
  return (
    <>
      <ellipse cx="50" cy="20" rx="7.5" ry="9" fill={skin} stroke={STROKE} strokeWidth={SW} />
      <path d="M46 28 L46 33 Q50 35 54 33 L54 28 Z" fill={skin} stroke={STROKE} strokeWidth={SW} />
    </>
  );
}

// 1) 성수 — 오버핏 그레이 울 코트, 아이보리 니트, 스트레이트 데님, 화이트 스니커즈
function Seongsu() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* 데님 */}
      <rect x="42" y="92" width="7" height="42" rx="2" fill="#aeb9d4" stroke={STROKE} strokeWidth={SW} />
      <rect x="51" y="92" width="7" height="42" rx="2" fill="#aeb9d4" stroke={STROKE} strokeWidth={SW} />
      {/* 스니커즈 */}
      <path d="M40 134 h10 v5 h-11 q-1 -2 1 -5 z" fill="#ffffff" stroke={STROKE} strokeWidth={SW} />
      <path d="M51 134 h10 v5 h-11 q-1 -2 1 -5 z" fill="#ffffff" stroke={STROKE} strokeWidth={SW} />
      {/* 아이보리 니트 */}
      <path d="M40 40 Q50 36 60 40 L62 70 Q50 74 38 70 Z" fill="#f2ece0" stroke={STROKE} strokeWidth={SW} />
      {/* 오버핏 그레이 울 코트 */}
      <path d="M36 42 Q50 36 64 42 L68 96 Q58 100 50 98 Q42 100 32 96 Z" fill="#c2c7cf" stroke={STROKE} strokeWidth={SW} />
      <path d="M50 42 L50 98" stroke={STROKE} strokeWidth={SW} fill="none" />
      <path d="M34 44 L29 80" stroke={STROKE} strokeWidth={SW} fill="none" />
      <path d="M66 44 L71 80" stroke={STROKE} strokeWidth={SW} fill="none" />
      <Head />
    </g>
  );
}

// 2) 한강 — 세이지 패딩 베스트, 크림 후디, 베이지 조거, 운동화, 비니
function Hangang() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* 조거 */}
      <path d="M42 94 h7 l-1 40 h-7 z" fill="#d9c9ad" stroke={STROKE} strokeWidth={SW} />
      <path d="M51 94 h7 l1 40 h-7 z" fill="#d9c9ad" stroke={STROKE} strokeWidth={SW} />
      {/* 운동화 */}
      <path d="M39 134 h9 v5 h-10 q-1 -2 1 -5 z" fill="#f2ece0" stroke={STROKE} strokeWidth={SW} />
      <path d="M52 134 h9 v5 h-10 q-1 -2 1 -5 z" fill="#f2ece0" stroke={STROKE} strokeWidth={SW} />
      {/* 크림 후디 (소매) */}
      <path d="M38 44 Q50 40 62 44 L64 72 Q50 76 36 72 Z" fill="#efe8da" stroke={STROKE} strokeWidth={SW} />
      <path d="M36 46 L31 82 l6 2 L41 50 Z" fill="#efe8da" stroke={STROKE} strokeWidth={SW} />
      <path d="M64 46 L69 82 l-6 2 L59 50 Z" fill="#efe8da" stroke={STROKE} strokeWidth={SW} />
      {/* 세이지 패딩 베스트 */}
      <path d="M41 44 Q50 40 59 44 L61 90 Q50 94 39 90 Z" fill="#a9cdbb" stroke={STROKE} strokeWidth={SW} />
      <path d="M50 44 L50 90" stroke={STROKE} strokeWidth={SW} fill="none" />
      <path d="M44 52 h12 M44 62 h12 M44 72 h12" stroke={STROKE} strokeWidth="0.8" fill="none" />
      <Head />
      {/* 비니 */}
      <path d="M42 16 Q50 8 58 16 L58 20 Q50 17 42 20 Z" fill="#8fc2a6" stroke={STROKE} strokeWidth={SW} />
    </g>
  );
}

// 3) 한남 — 블랙 터틀넥, 차콜 와이드 슬랙스, 블랙 롱코트, 블랙 로퍼
function Hannam() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* 와이드 슬랙스 */}
      <path d="M41 92 h8 l-2 44 h-8 z" fill="#4a4f59" stroke={STROKE} strokeWidth={SW} />
      <path d="M51 92 h8 l2 44 h-8 z" fill="#4a4f59" stroke={STROKE} strokeWidth={SW} />
      {/* 로퍼 */}
      <path d="M37 136 h10 v4 h-11 q-1 -2 1 -4 z" fill="#1d2029" stroke={STROKE} strokeWidth={SW} />
      <path d="M53 136 h10 v4 h-11 q-1 -2 1 -4 z" fill="#1d2029" stroke={STROKE} strokeWidth={SW} />
      {/* 터틀넥 */}
      <path d="M41 38 Q50 34 59 38 L60 60 Q50 63 40 60 Z" fill="#1d2029" stroke={STROKE} strokeWidth={SW} />
      <path d="M46 31 Q50 29 54 31 L54 36 Q50 38 46 36 Z" fill="#1d2029" stroke={STROKE} strokeWidth={SW} />
      {/* 블랙 롱코트 */}
      <path d="M36 40 Q50 34 64 40 L67 112 Q50 116 33 112 Z" fill="#26282f" stroke={STROKE} strokeWidth={SW} />
      <path d="M50 40 L50 112" stroke="#4a4f59" strokeWidth={SW} fill="none" />
      <path d="M34 42 L29 92" stroke={STROKE} strokeWidth={SW} fill="none" />
      <path d="M66 42 L71 92" stroke={STROKE} strokeWidth={SW} fill="none" />
      <Head skin="#e3d4c8" />
    </g>
  );
}

// 4) 이태원 — 캐멀 롱코트, 아이보리 실크 블라우스, 브라운 롱스커트, 앵클부츠, 숄더백
function Itaewon() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* 브라운 롱스커트 */}
      <path d="M40 76 Q50 72 60 76 L63 118 Q50 122 37 118 Z" fill="#7d5a3c" stroke={STROKE} strokeWidth={SW} />
      {/* 앵클부츠 */}
      <path d="M44 118 h5 v16 h-6 q-1 -2 1 -16 z" fill="#4a3522" stroke={STROKE} strokeWidth={SW} />
      <path d="M51 118 h5 v16 h-6 q-1 -2 1 -16 z" fill="#4a3522" stroke={STROKE} strokeWidth={SW} />
      <path d="M38 134 h11 v5 h-12 q-1 -2 1 -5 z" fill="#4a3522" stroke={STROKE} strokeWidth={SW} />
      <path d="M51 134 h11 v5 h-12 q-1 -2 1 -5 z" fill="#4a3522" stroke={STROKE} strokeWidth={SW} />
      {/* 아이보리 블라우스 */}
      <path d="M42 40 Q50 36 58 40 L60 78 Q50 82 40 78 Z" fill="#f4eee2" stroke={STROKE} strokeWidth={SW} />
      {/* 캐멀 롱코트 */}
      <path d="M37 42 Q50 36 63 42 L66 108 Q50 112 34 108 Z" fill="#c69b6d" stroke={STROKE} strokeWidth={SW} />
      <path d="M50 42 L50 108" stroke="#a87f52" strokeWidth={SW} fill="none" />
      <path d="M35 44 L30 88" stroke={STROKE} strokeWidth={SW} fill="none" />
      <path d="M65 44 L70 88" stroke={STROKE} strokeWidth={SW} fill="none" />
      {/* 숄더백 */}
      <path d="M62 56 L70 92" stroke={STROKE} strokeWidth="0.9" fill="none" />
      <rect x="66" y="88" width="11" height="13" rx="2" fill="#5a3a2a" stroke={STROKE} strokeWidth={SW} />
      <Head />
    </g>
  );
}

// 5) 북촌 — 네이비 트위드 재킷, 크림 니트, 브라운 코듀로이 팬츠, 첼시부츠
function Bukchon() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* 코듀로이 팬츠 */}
      <path d="M42 90 h7 l-1 44 h-7 z" fill="#8a5e3c" stroke={STROKE} strokeWidth={SW} />
      <path d="M51 90 h7 l1 44 h-7 z" fill="#8a5e3c" stroke={STROKE} strokeWidth={SW} />
      <path d="M43 92 v40 M46 92 v40 M53 92 v40 M56 92 v40" stroke="#6e4a2e" strokeWidth="0.5" fill="none" />
      {/* 첼시부츠 */}
      <path d="M40 134 h9 v5 h-10 q-1 -2 1 -5 z" fill="#3b2a1b" stroke={STROKE} strokeWidth={SW} />
      <path d="M51 134 h9 v5 h-10 q-1 -2 1 -5 z" fill="#3b2a1b" stroke={STROKE} strokeWidth={SW} />
      {/* 크림 니트 */}
      <path d="M41 42 Q50 38 59 42 L60 66 Q50 69 40 66 Z" fill="#ece3cf" stroke={STROKE} strokeWidth={SW} />
      {/* 네이비 트위드 재킷 */}
      <path d="M38 44 Q50 38 62 44 L64 92 Q50 96 36 92 Z" fill="#2f3b55" stroke={STROKE} strokeWidth={SW} />
      <path d="M50 44 L50 92" stroke="#51607f" strokeWidth={SW} fill="none" />
      <path d="M36 46 L31 80" stroke={STROKE} strokeWidth={SW} fill="none" />
      <path d="M64 46 L69 80" stroke={STROKE} strokeWidth={SW} fill="none" />
      <path d="M44 54 h12 M44 64 h12 M44 74 h12" stroke="#51607f" strokeWidth="0.5" fill="none" />
      {/* 라펠 */}
      <path d="M46 44 L50 56 L54 44" fill="none" stroke="#51607f" strokeWidth={SW} />
      <Head skin="#e8d9cd" />
    </g>
  );
}

const PARTS: Record<OutfitId, { node: React.ReactNode; label: string }> = {
  seongsu: { node: <Seongsu />, label: "회색 울 코트와 아이보리 니트, 데님을 입은 미니멀 코디" },
  hangang: { node: <Hangang />, label: "세이지 패딩 베스트와 크림 후디, 베이지 조거를 입은 프레시 코디" },
  hannam: { node: <Hannam />, label: "블랙 터틀넥과 롱코트, 와이드 슬랙스를 입은 모노톤 코디" },
  itaewon: { node: <Itaewon />, label: "캐멀 롱코트와 아이보리 블라우스, 브라운 스커트를 입은 엘레강스 코디" },
  bukchon: { node: <Bukchon />, label: "네이비 트위드 재킷과 크림 니트, 코듀로이 팬츠를 입은 클래식 코디" },
};

export default function OutfitIllustration({ id }: { id: OutfitId }) {
  const part = PARTS[id];
  if (!part) return null;
  return (
    <svg
      className="outfit-illust"
      viewBox="0 0 100 150"
      preserveAspectRatio="xMidYMax meet"
      role="img"
      aria-label={part.label}
    >
      {part.node}
    </svg>
  );
}

export type { OutfitId };
