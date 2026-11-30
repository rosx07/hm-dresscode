// 히어로 우측 — 비대칭 겹침 무드 카드 비주얼 (장식용 데모)
export default function HeroCards() {
  return (
    <div className="hero-cards" aria-hidden="true">
      <div className="hero-cards__card hero-cards__card--back">
        <span className="hero-cards__tag">#모던</span>
        <span className="hero-cards__caption">전시회 · 모노톤</span>
      </div>
      <div className="hero-cards__card hero-cards__card--mid">
        <span className="hero-cards__tag">#프레시</span>
        <span className="hero-cards__caption">한강 · 소프트 캐주얼</span>
      </div>
      <div className="hero-cards__card hero-cards__card--front">
        <span className="hero-cards__tag">#미니멀</span>
        <span className="hero-cards__caption">성수 · 인더스트리얼</span>
      </div>
    </div>
  );
}
