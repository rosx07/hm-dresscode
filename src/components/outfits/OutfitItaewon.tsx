// 4) 이태원 디너 #엘레강스
//    캐멀 롱코트 + 아이보리 블라우스 + 브라운 롱스커트 + 앵클부츠 + 작은 숄더백
import OutfitFrame, { INK } from "./CharacterBase";

const COAT = "#c79b6a";
const COAT_LINE = "#a67e4e";
const BLOUSE = "#f3ecdd";
const SKIRT = "#7c5a3c";
const SKIRT_LINE = "#5f4329";
const BOOT = "#43301f";
const BAG = "#5a3a2a";

export default function OutfitItaewon() {
  return (
    <OutfitFrame
      uid="itaewon"
      label="캐멀 롱코트에 아이보리 블라우스와 브라운 롱스커트, 앵클부츠를 신은 엘레강스 코디 일러스트"
    >
      {/* 브라운 롱스커트 (A라인) */}
      <path d="M48 110 Q60 106 72 110 L78 182 Q60 188 42 182 Z" fill={SKIRT} stroke={INK} strokeWidth={1.6} />
      <path d="M55 112 L52 182 M65 112 L68 182" stroke={SKIRT_LINE} strokeWidth={1} fill="none" />
      {/* 앵클부츠 */}
      <path d="M50 182 L49 202 L57 202 L58 184 Z" fill={BOOT} stroke={INK} strokeWidth={1.6} />
      <path d="M62 184 L63 202 L71 202 L70 182 Z" fill={BOOT} stroke={INK} strokeWidth={1.6} />
      <path d="M44 202 h14 v5 h-15 q-1 -3 1 -5 z" fill={BOOT} stroke={INK} strokeWidth={1.6} />
      <path d="M62 202 h14 v5 h-15 q-1 -3 1 -5 z" fill={BOOT} stroke={INK} strokeWidth={1.6} />

      {/* 아이보리 블라우스 */}
      <path d="M48 58 Q60 54 72 58 L74 114 Q60 118 46 114 Z" fill={BLOUSE} stroke={INK} strokeWidth={1.6} />
      <path d="M56 58 L60 70 L64 58" fill="none" stroke="#d8cdb8" strokeWidth={1.2} />

      {/* 캐멀 롱코트 */}
      <path d="M44 60 Q60 53 76 60 L82 164 Q60 170 38 164 Z" fill={COAT} stroke={INK} strokeWidth={1.8} />
      <path d="M44 62 L34 124 L42 126 L50 66 Z" fill={COAT} stroke={INK} strokeWidth={1.6} />
      <path d="M76 62 L86 124 L78 126 L70 66 Z" fill={COAT} stroke={INK} strokeWidth={1.6} />
      <path d="M60 58 L60 164" stroke={COAT_LINE} strokeWidth={1.4} fill="none" />
      <path d="M53 60 L60 76 L67 60" fill="none" stroke={COAT_LINE} strokeWidth={1.5} />
      {/* 벨트 */}
      <path d="M44 112 Q60 116 76 112" stroke={COAT_LINE} strokeWidth={2} fill="none" />

      {/* 작은 숄더백 */}
      <path d="M72 64 L80 118" stroke={INK} strokeWidth={1} fill="none" />
      <path d="M76 116 h10 v12 h-10 z" fill={BAG} stroke={INK} strokeWidth={1.6} />
      <path d="M78 116 q3 -4 6 0" fill="none" stroke={INK} strokeWidth={1.2} />
    </OutfitFrame>
  );
}
