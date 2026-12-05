// 2) 한강 피크닉 #프레시
//    세이지그린 패딩 조끼 + 크림색 후드티 + 베이지 조거팬츠 + 운동화 + 비니
import OutfitFrame, { INK } from "./CharacterBase";

const VEST = "#a9cdbb";
const VEST_LINE = "#7fae96";
const HOODIE = "#efe8d6";
const JOGGER = "#d9c6a4";
const SHOE = "#efe9dc";
const BEANIE = "#8fc2a6";

export default function OutfitHangang() {
  return (
    <OutfitFrame
      uid="hangang"
      label="세이지 패딩 조끼에 크림 후드티와 베이지 조거팬츠, 비니를 쓴 프레시 코디 일러스트"
      headwear={
        <g>
          {/* 비니 */}
          <path d="M47 26 Q60 12 73 26 Q74 30 72 32 Q60 27 48 32 Q46 30 47 26 Z" fill={BEANIE} stroke={INK} strokeWidth={1.6} />
          <path d="M47 31 Q60 28 73 31 L73 34 Q60 31 47 34 Z" fill={BEANIE} stroke={INK} strokeWidth={1.4} />
        </g>
      }
    >
      {/* 조거팬츠 */}
      <path d="M50 148 L47 198 Q52 201 57 198 L60 150 Z" fill={JOGGER} stroke={INK} strokeWidth={1.6} />
      <path d="M60 150 L63 198 Q68 201 73 198 L70 148 Z" fill={JOGGER} stroke={INK} strokeWidth={1.6} />
      {/* 발목 밴드 */}
      <path d="M47 194 h11 M62 194 h11" stroke={VEST_LINE} strokeWidth={1.4} fill="none" />
      {/* 운동화 */}
      <path d="M45 200 q6 3 12 0 l0 6 l-13 0 q-1 -3 1 -6 z" fill={SHOE} stroke={INK} strokeWidth={1.6} />
      <path d="M63 200 q6 3 12 0 l1 6 l-13 0 q-1 -3 0 -6 z" fill={SHOE} stroke={INK} strokeWidth={1.6} />

      {/* 크림 후드티 (소매 포함) */}
      <path d="M46 60 Q60 55 74 60 L76 110 Q60 115 44 110 Z" fill={HOODIE} stroke={INK} strokeWidth={1.6} />
      <path d="M46 62 L36 112 L44 114 L52 66 Z" fill={HOODIE} stroke={INK} strokeWidth={1.6} />
      <path d="M74 62 L84 112 L76 114 L68 66 Z" fill={HOODIE} stroke={INK} strokeWidth={1.6} />
      {/* 후드 */}
      <path d="M50 56 Q60 50 70 56 Q66 64 60 64 Q54 64 50 56 Z" fill={HOODIE} stroke={INK} strokeWidth={1.4} />

      {/* 세이지 패딩 조끼 */}
      <path d="M49 60 Q60 55 71 60 L73 120 Q60 125 47 120 Z" fill={VEST} stroke={INK} strokeWidth={1.8} />
      <path d="M60 58 L60 122" stroke={VEST_LINE} strokeWidth={1.4} fill="none" />
      {/* 패딩 누빔선 */}
      <path d="M50 74 h20 M50 88 h20 M50 102 h20" stroke={VEST_LINE} strokeWidth={1} fill="none" />
    </OutfitFrame>
  );
}
