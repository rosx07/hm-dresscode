// READY-TO-WEAR 상품 그리드 + CATEGORIES 행 리스트 (에디토리얼 룩북 데모)
// 실제 상품 데이터는 없어 룩북 스타일 플레이스홀더로 구성합니다.

interface Item {
  name: string;
  price: string;
  mood: string;
  bg: string; // 컷아웃 플레이스홀더 배경
}

const ITEMS: Item[] = [
  { name: "Urban Commuter", price: "160 $", mood: "미니멀", bg: "linear-gradient(160deg,#eef0f4,#c9d2e4)" },
  { name: "Charcoal Layer", price: "185 $", mood: "모던", bg: "linear-gradient(160deg,#e7e9ee,#b7bdca)" },
  { name: "Winter Trench", price: "210 $", mood: "클래식", bg: "linear-gradient(160deg,#edeef1,#c3c9d6)" },
  { name: "Soft Trench", price: "260 $", mood: "뉴트럴", bg: "linear-gradient(160deg,#eef0f4,#cdd4e2)" },
  { name: "Winter City Layer", price: "300 $", mood: "시크", bg: "linear-gradient(160deg,#e6e8ee,#aeb9d4)" },
];

const CATEGORIES = [
  "Essentials & Core",
  "Outerwear & Layers",
  "The Soft Palette",
  "Accessories",
];

// 무드별 컬러 팔레트 (이전 쇼케이스에서 쓰던 요소 복원)
interface Palette {
  mood: string;
  colors: string[];
}

const PALETTES: Palette[] = [
  { mood: "인더스트리얼 미니멀", colors: ["#2b3445", "#6b87b8", "#c9d2e4", "#f4f4f2"] },
  { mood: "소프트 캐주얼", colors: ["#3f8763", "#a9cdbb", "#dfeee6", "#ffffff"] },
  { mood: "아티스틱 모노톤", colors: ["#1d2029", "#5c6475", "#b7bdca", "#f5f6f8"] },
  { mood: "웜 엘레강스", colors: ["#5a3a3a", "#b08968", "#e3d2c3", "#faf6f1"] },
];

export default function ReadyToWear() {
  return (
    <>
      {/* ── READY-TO-WEAR 상품 그리드 ─────── */}
      <section className="rtw" id="showcase">
        <div className="rail">
          <span className="rail__label">Ready-to-wear</span>
          <a href="#record" className="rail__more">
            see more&nbsp;→
          </a>
        </div>

        <div className="product-grid">
          {ITEMS.map((item) => (
            <article className="product" key={item.name}>
              <div className="product__shot" style={{ background: item.bg }}>
                <span className="product__mood">#{item.mood}</span>
              </div>
              <div className="product__meta">
                <span className="product__name">{item.name}</span>
                <span className="product__price">{item.price}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── CATEGORIES 행 리스트 ──────────── */}
      <section className="categories" id="intro">
        <div className="rail">
          <span className="rail__label">Categories</span>
        </div>

        <ul className="cat-list">
          {CATEGORIES.map((c) => (
            <li className="cat-row" key={c}>
              <a href="#showcase" className="cat-row__link">
                <span className="cat-row__name">
                  {c} <span className="cat-row__slash">/</span>
                </span>
                <span className="cat-row__arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* ── COLOR PALETTE 행 리스트 ──────── */}
      <section className="palettes">
        <div className="rail">
          <span className="rail__label">Color Palette</span>
        </div>

        <ul className="pal-list">
          {PALETTES.map((p) => (
            <li className="pal-row" key={p.mood}>
              <span className="pal-row__mood">{p.mood}</span>
              <span className="pal-row__dots">
                {p.colors.map((c) => (
                  <span
                    key={c}
                    className="pal-dot"
                    style={{ background: c }}
                    title={c}
                  />
                ))}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
