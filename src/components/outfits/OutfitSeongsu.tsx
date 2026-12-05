// 1) 성수 카페거리 #미니멀
//    오버핏 그레이 울 코트 + 아이보리 니트 + 스트레이트 청바지 + 흰 스니커즈
import OutfitFrame, { INK } from "./CharacterBase";

const COAT = "#c2c4c8";
const COAT_LINE = "#9a9da3";
const KNIT = "#efe9dc";
const DENIM = "#9fb0c8";
const SHOE = "#f6f4ef";

export default function OutfitSeongsu() {
  return (
    <OutfitFrame
      uid="seongsu"
      label="회색 울 코트에 아이보리 니트와 청바지를 입은 미니멀 코디 일러스트"
    >
      {/* 청바지 (스트레이트) */}
      <path d="M50 150 L48 204 L57 204 L60 152 Z" fill={DENIM} stroke={INK} strokeWidth={1.6} />
      <path d="M60 152 L63 204 L72 204 L70 150 Z" fill={DENIM} stroke={INK} strokeWidth={1.6} />
      {/* 흰 스니커즈 */}
      <path d="M45 204 q6 3 12 0 l0 5 l-13 0 q-1 -3 1 -5 z" fill={SHOE} stroke={INK} strokeWidth={1.6} />
      <path d="M63 204 q6 3 12 0 l1 5 l-13 0 q-1 -3 0 -5 z" fill={SHOE} stroke={INK} strokeWidth={1.6} />

      {/* 아이보리 니트 (코트 안) */}
      <path d="M48 58 Q60 54 72 58 L74 96 Q60 100 46 96 Z" fill={KNIT} stroke={INK} strokeWidth={1.6} />

      {/* 오버핏 그레이 울 코트 */}
      <path
        d="M44 60 Q60 52 76 60 L82 150 Q60 156 38 150 Z"
        fill={COAT}
        stroke={INK}
        strokeWidth={1.8}
      />
      {/* 소매 (오버핏) */}
      <path d="M44 62 L34 120 L42 122 L50 66 Z" fill={COAT} stroke={INK} strokeWidth={1.6} />
      <path d="M76 62 L86 120 L78 122 L70 66 Z" fill={COAT} stroke={INK} strokeWidth={1.6} />
      {/* 코트 여밈/라펠 */}
      <path d="M60 58 L60 150" stroke={COAT_LINE} strokeWidth={1.4} fill="none" />
      <path d="M54 60 L60 72 L66 60" fill="none" stroke={COAT_LINE} strokeWidth={1.4} />
      {/* 주머니 */}
      <path d="M46 116 h12 M62 116 h12" stroke={COAT_LINE} strokeWidth={1.2} fill="none" />
    </OutfitFrame>
  );
}
