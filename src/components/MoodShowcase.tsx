"use client";

import { useState } from "react";

// 쇼케이스용 더미 데이터.
// 실제 등록 데이터(post)와는 별개인 '룩북 데모' 콘텐츠입니다.
// 추후 지도/장소 데이터와 연동할 때 이 구조를 교체하면 됩니다.
interface ShowcaseItem {
  id: string;
  place: string;
  area: string;
  mood: string;
  dresscode: string;
  tags: string[];
  palette: string[];
  thumbs: string[]; // 썸네일 배경(그라데이션)
  hero: string; // 대표 카드 배경(그라데이션)
}

const ITEMS: ShowcaseItem[] = [
  {
    id: "seongsu",
    place: "성수 카페",
    area: "Seoul · Seongsu",
    mood: "인더스트리얼 미니멀",
    dresscode: "오버핏 니트에 와이드 슬랙스, 레더 로퍼로 도회적인 무드를 완성하세요.",
    tags: ["미니멀", "모던", "뉴트럴"],
    palette: ["#2b3445", "#6b87b8", "#c9d2e4", "#f4f4f2"],
    thumbs: [
      "linear-gradient(135deg,#dfe5f1,#aeb9d4)",
      "linear-gradient(135deg,#eef0f4,#cdd4e2)",
    ],
    hero: "linear-gradient(145deg,#c7d0e6,#8ea0c8)",
  },
  {
    id: "hangang",
    place: "한강 피크닉",
    area: "Seoul · Hangang",
    mood: "소프트 캐주얼",
    dresscode: "라이트 셔츠에 코튼 쇼츠, 캔버스 스니커즈로 가볍고 산뜻하게.",
    tags: ["캐주얼", "프레시", "데일리"],
    palette: ["#3f8763", "#a9cdbb", "#dfeee6", "#ffffff"],
    thumbs: [
      "linear-gradient(135deg,#dcefe4,#aad0bb)",
      "linear-gradient(135deg,#eef6f1,#c7e2d3)",
    ],
    hero: "linear-gradient(145deg,#cdeadb,#8fc2a6)",
  },
  {
    id: "exhibition",
    place: "전시회",
    area: "Seoul · Hannam",
    mood: "아티스틱 모노톤",
    dresscode: "블랙 셋업에 포인트 액세서리 하나, 절제된 라인으로 감각을 더하세요.",
    tags: ["모노톤", "시크", "아트"],
    palette: ["#1d2029", "#5c6475", "#b7bdca", "#f5f6f8"],
    thumbs: [
      "linear-gradient(135deg,#e2e4ea,#b0b6c4)",
      "linear-gradient(135deg,#f0f1f4,#d2d6e0)",
    ],
    hero: "linear-gradient(145deg,#cfd3dd,#8b92a4)",
  },
  {
    id: "itaewon",
    place: "이태원 디너",
    area: "Seoul · Itaewon",
    mood: "웜 엘레강스",
    dresscode: "딥톤 실크 블라우스에 테일러드 팬츠, 골드 디테일로 저녁의 품격을.",
    tags: ["엘레강스", "딥톤", "이브닝"],
    palette: ["#5a3a3a", "#b08968", "#e3d2c3", "#faf6f1"],
    thumbs: [
      "linear-gradient(135deg,#efe1d6,#cbab93)",
      "linear-gradient(135deg,#f6efe8,#ddc8b5)",
    ],
    hero: "linear-gradient(145deg,#e7d4c4,#bd9b7e)",
  },
];

export default function MoodShowcase() {
  const [activeId, setActiveId] = useState(ITEMS[0].id);
  const active = ITEMS.find((i) => i.id === activeId) ?? ITEMS[0];

  return (
    <section className="showcase" id="showcase">
      <div className="section-head">
        <span className="section-head__eyebrow">Lookbook</span>
        <h2 className="section-head__title">장소별 무드 &amp; 드레스코드</h2>
        <p className="section-head__sub">
          장소를 고르면 어울리는 무드와 옷차림을 미리 볼 수 있어요.
        </p>
      </div>

      <div className="dashboard">
        {/* 좌측: 카테고리 리스트 */}
        <div className="dashboard__col dashboard__list">
          {ITEMS.map((item) => {
            const selected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`place-item ${selected ? "place-item--active" : ""}`}
                onClick={() => setActiveId(item.id)}
                aria-pressed={selected}
              >
                <span className="place-item__swatch" style={{ background: item.hero }} />
                <span className="place-item__text">
                  <span className="place-item__place">{item.place}</span>
                  <span className="place-item__area">{item.area}</span>
                </span>
                <span className="place-item__arrow" aria-hidden="true">
                  ↗
                </span>
              </button>
            );
          })}
        </div>

        {/* 중앙: 대표 무드 카드 + 썸네일 */}
        <div className="dashboard__col dashboard__preview">
          <div className="preview-card" style={{ background: active.hero }}>
            <span className="preview-card__mood">{active.mood}</span>
            <span className="preview-card__place">{active.place}</span>
          </div>
          <div className="preview-thumbs">
            {active.thumbs.map((bg, i) => (
              <span key={i} className="preview-thumb" style={{ background: bg }} />
            ))}
            <span className="preview-thumb preview-thumb--more">+12</span>
          </div>
        </div>

        {/* 우측: 상세 정보 */}
        <div className="dashboard__col dashboard__detail">
          <div className="detail-block">
            <span className="detail-block__label">추천 드레스코드</span>
            <p className="detail-block__text">{active.dresscode}</p>
          </div>

          <div className="detail-block">
            <span className="detail-block__label">핵심 해시태그</span>
            <div className="detail-tags">
              {active.tags.map((t) => (
                <span key={t} className="detail-tag">
                  #{t}
                </span>
              ))}
            </div>
          </div>

          <div className="detail-block">
            <span className="detail-block__label">컬러 팔레트</span>
            <div className="palette">
              {active.palette.map((c) => (
                <span
                  key={c}
                  className="palette__dot"
                  style={{ background: c }}
                  title={c}
                />
              ))}
            </div>
          </div>

          <a href="#record" className="btn btn--primary btn--pill">
            내 무드 기록하기
          </a>
        </div>
      </div>
    </section>
  );
}
