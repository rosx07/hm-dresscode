// 3) 한남 전시회 #모노톤
//    블랙 터틀넥 + 차콜 와이드 슬랙스 + 블랙 롱코트 + 블랙 로퍼
import OutfitFrame, { INK } from "./CharacterBase";

const COAT = "#2b2d32";
const COAT_LINE = "#53565d";
const TURTLE = "#1d1f23";
const SLACKS = "#44474d";
const LOAFER = "#17181b";

export default function OutfitHannam() {
  return (
    <OutfitFrame
      uid="hannam"
      label="블랙 터틀넥과 롱코트에 차콜 와이드 슬랙스를 입은 모노톤 코디 일러스트"
    >
      {/* 와이드 슬랙스 */}
      <path d="M49 150 L45 205 L58 205 L60 152 Z" fill={SLACKS} stroke={INK} strokeWidth={1.6} />
      <path d="M60 152 L62 205 L75 205 L71 150 Z" fill={SLACKS} stroke={INK} strokeWidth={1.6} />
      {/* 로퍼 */}
      <path d="M43 205 q7 2 14 0 l0 5 l-15 0 q-1 -3 1 -5 z" fill={LOAFER} stroke={INK} strokeWidth={1.6} />
      <path d="M62 205 q7 2 14 0 l1 5 l-15 0 q-1 -3 0 -5 z" fill={LOAFER} stroke={INK} strokeWidth={1.6} />

      {/* 터틀넥 */}
      <path d="M52 50 Q60 47 68 50 L68 58 Q60 61 52 58 Z" fill={TURTLE} stroke={INK} strokeWidth={1.4} />
      <path d="M48 58 Q60 54 72 58 L74 100 Q60 104 46 100 Z" fill={TURTLE} stroke={INK} strokeWidth={1.6} />

      {/* 블랙 롱코트 */}
      <path d="M44 60 Q60 53 76 60 L84 170 Q60 176 36 170 Z" fill={COAT} stroke={INK} strokeWidth={1.8} />
      <path d="M44 62 L34 128 L42 130 L50 66 Z" fill={COAT} stroke={INK} strokeWidth={1.6} />
      <path d="M76 62 L86 128 L78 130 L70 66 Z" fill={COAT} stroke={INK} strokeWidth={1.6} />
      <path d="M60 58 L60 170" stroke={COAT_LINE} strokeWidth={1.4} fill="none" />
      <path d="M54 60 L60 74 L66 60" fill="none" stroke={COAT_LINE} strokeWidth={1.4} />
      <path d="M46 126 h12 M62 126 h12" stroke={COAT_LINE} strokeWidth={1.2} fill="none" />
    </OutfitFrame>
  );
}
