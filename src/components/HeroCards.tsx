// 히어로 룩북 배너 — 모델/룩북 플레이스홀더 위에 큰 세리프 브랜드 타이포 겹침
export default function HeroCards() {
  return (
    <div className="lookbook" aria-hidden="true">
      <div className="lookbook__pane lookbook__pane--1" />
      <div className="lookbook__pane lookbook__pane--2" />
      <div className="lookbook__pane lookbook__pane--3" />
      <span className="lookbook__wordmark">moodmap</span>
    </div>
  );
}
