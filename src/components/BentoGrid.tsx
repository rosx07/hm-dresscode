// 소개 섹션 우측 — 매거진형 Bento 비주얼 그리드 (장식용 데모)
export default function BentoGrid() {
  return (
    <div className="bento" aria-hidden="true">
      <div className="bento__main">
        <span className="bento__label">Today&apos;s Mood</span>
        <span className="bento__title">도회적인 미니멀</span>
      </div>
      <div className="bento__sub bento__sub--top">
        <span className="bento__label">Color</span>
        <span className="bento__title">뉴트럴 톤</span>
      </div>
      <div className="bento__sub bento__sub--bottom">
        <span className="bento__label">Code</span>
        <span className="bento__title">오버핏 레이어드</span>
      </div>
    </div>
  );
}
