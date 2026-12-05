// 손그림 패션 일러스트 공통 베이스.
//  - 5장 모두 같은 캐릭터(머리/얼굴/체형)로 보이도록 공통화하고 옷만 바꿉니다.
//  - viewBox="0 0 120 220" 세로형. 8~9등신 비율, 하단 기준 서 있는 포즈.
//  - 손그림 효과: feTurbulence + feDisplacementMap(선 흔들림) + 노이즈 질감.
//
// 사용법: <OutfitFrame id="seongsu" label="...">{옷 레이어}</OutfitFrame>
// 옷 레이어는 다리/몸통 위에 겹쳐 그립니다. 머리/얼굴은 프레임이 마지막에 올립니다.

import type { ReactNode } from "react";

export const INK = "#3a3330"; // 외곽선: 진한 회갈색
export const SKIN = "#ecd3c1"; // 피부
export const HAIR = "#4a3b33"; // 흑갈색 머리

// SVG 공통 defs (filter) — id 충돌 방지를 위해 인스턴스별 suffix 사용
function Defs({ uid }: { uid: string }) {
  return (
    <defs>
      {/* 선을 살짝 삐뚤빼뚤하게 */}
      <filter id={`rough-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.018"
          numOctaves={2}
          seed={7}
          result="noise"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="noise"
          scale={2.6}
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>

      {/* 색연필 질감용 노이즈 (낮은 투명도로 면 위에 합성) */}
      <filter id={`paper-${uid}`} x="0" y="0" width="100%" height="100%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.9"
          numOctaves={2}
          seed={3}
          result="n"
        />
        <feColorMatrix
          in="n"
          type="matrix"
          values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.06 0"
        />
      </filter>
    </defs>
  );
}

// 긴 웨이브 머리 (상체 뒤로 내려오는 레이어 — 옷보다 뒤)
function HairBack() {
  return (
    <path
      d="M44 38 Q36 62 40 98 Q44 114 50 122 L54 74 Q52 50 60 40 Q52 34 44 38 Z
         M76 38 Q84 62 80 98 Q76 114 70 122 L66 74 Q68 50 60 40 Q68 34 76 38 Z"
      fill={HAIR}
    />
  );
}

// 얼굴 + 앞머리 + 표정 (옷보다 앞, 마지막에)
function HeadFront() {
  return (
    <g>
      {/* 목 (짧게) */}
      <path d="M55 48 L55 54 Q60 56.5 65 54 L65 48 Z" fill={SKIN} stroke={INK} strokeWidth={1.6} />
      {/* 얼굴 */}
      <ellipse cx="60" cy="36" rx="12" ry="13.5" fill={SKIN} stroke={INK} strokeWidth={1.6} />
      {/* 볼터치 */}
      <ellipse cx="52" cy="39" rx="2.4" ry="1.6" fill="#e9a79a" opacity="0.55" />
      <ellipse cx="68" cy="39" rx="2.4" ry="1.6" fill="#e9a79a" opacity="0.55" />
      {/* 점 눈 2개 */}
      <circle cx="55.5" cy="35" r="1.3" fill={INK} />
      <circle cx="64.5" cy="35" r="1.3" fill={INK} />
      {/* 작은 미소 */}
      <path d="M57 41 Q60 43.5 63 41" fill="none" stroke={INK} strokeWidth={1.3} strokeLinecap="round" />
      {/* 앞머리 */}
      <path
        d="M48 34 Q46 22 60 20 Q74 22 72 34 Q70 28 64 27 Q66 32 61 33 Q56 28 56 27 Q50 29 48 34 Z"
        fill={HAIR}
        stroke={INK}
        strokeWidth={1.2}
      />
    </g>
  );
}

interface Props {
  uid: string;
  label: string;
  children: ReactNode; // 옷 레이어 (몸통/다리 위, 얼굴 아래)
  headwear?: ReactNode; // 모자 등 (얼굴 위에 올림)
}

export default function OutfitFrame({ uid, label, children, headwear }: Props) {
  return (
    <svg
      className="outfit-illust"
      viewBox="0 0 120 220"
      preserveAspectRatio="xMidYMax meet"
      role="img"
      aria-label={label}
    >
      <Defs uid={uid} />
      <g
        filter={`url(#rough-${uid})`}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <HairBack />
        {/* 다리(공통) — 옷이 위에 덮습니다 */}
        <path d="M54 150 Q53 180 54 206" stroke={SKIN} strokeWidth={5.5} fill="none" />
        <path d="M66 150 Q67 180 66 206" stroke={SKIN} strokeWidth={5.5} fill="none" />
        {children}
        <HeadFront />
        {headwear}
      </g>
      {/* 색연필 질감 오버레이 */}
      <rect x="0" y="0" width="120" height="220" filter={`url(#paper-${uid})`} />
    </svg>
  );
}
