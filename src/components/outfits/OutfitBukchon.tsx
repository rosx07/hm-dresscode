// 5) 북촌 한옥길 #클래식
//    네이비 트위드 재킷 + 크림 니트 + 브라운 코듀로이 팬츠 + 첼시부츠
import OutfitFrame, { INK } from "./CharacterBase";

const JACKET = "#2f3b55";
const JACKET_LINE = "#50607f";
const KNIT = "#ece2cc";
const CORD = "#8a5e3c";
const CORD_LINE = "#6b4529";
const BOOT = "#3a2a1b";

export default function OutfitBukchon() {
  return (
    <OutfitFrame
      uid="bukchon"
      label="네이비 트위드 재킷에 크림 니트와 브라운 코듀로이 팬츠, 첼시부츠를 신은 클래식 코디 일러스트"
    >
      {/* 코듀로이 팬츠 */}
      <path d="M50 148 L47 200 L58 200 L60 150 Z" fill={CORD} stroke={INK} strokeWidth={1.6} />
      <path d="M60 150 L62 200 L73 200 L70 148 Z" fill={CORD} stroke={INK} strokeWidth={1.6} />
      {/* 코듀로이 골 */}
      <path d="M51 150 v48 M54 150 v48 M57 150 v48 M63 150 v48 M66 150 v48 M69 150 v48" stroke={CORD_LINE} strokeWidth="0.6" fill="none" />
      {/* 첼시부츠 */}
      <path d="M45 200 q6 3 12 0 l0 6 l-13 0 q-1 -3 1 -6 z" fill={BOOT} stroke={INK} strokeWidth={1.6} />
      <path d="M62 200 q6 3 12 0 l1 6 l-13 0 q-1 -3 0 -6 z" fill={BOOT} stroke={INK} strokeWidth={1.6} />

      {/* 크림 니트 */}
      <path d="M48 58 Q60 54 72 58 L74 100 Q60 104 46 100 Z" fill={KNIT} stroke={INK} strokeWidth={1.6} />
      {/* 니트 골지 */}
      <path d="M50 66 h20 M50 78 h20 M50 90 h20" stroke="#d8ccb2" strokeWidth={0.8} fill="none" />

      {/* 네이비 트위드 재킷 */}
      <path d="M44 60 Q60 53 76 60 L80 130 Q60 136 40 130 Z" fill={JACKET} stroke={INK} strokeWidth={1.8} />
      <path d="M44 62 L35 116 L43 118 L51 66 Z" fill={JACKET} stroke={INK} strokeWidth={1.6} />
      <path d="M76 62 L85 116 L77 118 L69 66 Z" fill={JACKET} stroke={INK} strokeWidth={1.6} />
      {/* 라펠 */}
      <path d="M53 60 L60 76 L67 60" fill="none" stroke={JACKET_LINE} strokeWidth={1.5} />
      <path d="M60 58 L60 130" stroke={JACKET_LINE} strokeWidth={1.2} fill="none" />
      {/* 트위드 질감 (점선 느낌) */}
      <path d="M46 86 h10 M64 86 h10 M46 100 h10 M64 100 h10" stroke={JACKET_LINE} strokeWidth="0.6" strokeDasharray="1 2" fill="none" />
      {/* 단추 */}
      <circle cx="60" cy="96" r="1.1" fill={JACKET_LINE} />
      <circle cx="60" cy="110" r="1.1" fill={JACKET_LINE} />
    </OutfitFrame>
  );
}
