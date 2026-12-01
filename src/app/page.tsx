import PostForm from "@/components/PostForm";
import PostList from "@/components/PostList";
import HeroCards from "@/components/HeroCards";
import ReadyToWear from "@/components/ReadyToWear";
import Showroom from "@/components/Showroom";
import { getRepository } from "@/lib/repository";

// 저장된 최신 상태를 매 요청마다 읽습니다.
export const dynamic = "force-dynamic";

export default async function Home() {
  const posts = await getRepository().list();

  return (
    <div className="site" id="top">
      {/* ── 1줄 미니멀 헤더 ───────────────── */}
      <header className="topbar">
        <div className="topbar__side topbar__side--left">
          <a href="#showcase" className="iconbtn" aria-label="검색">
            {/* search */}
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
              <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </a>
        </div>

        <a href="#top" className="topbar__logo">
          moodmap
        </a>

        <div className="topbar__side topbar__side--right">
          <a href="#record" className="iconbtn" aria-label="장바구니">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <path d="M6 7h12l-1 12H7L6 7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M9 7a3 3 0 016 0" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </a>
          <a href="#showcase" className="iconbtn" aria-label="찜">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <path d="M12 20s-7-4.5-7-9.5A3.5 3.5 0 0112 7a3.5 3.5 0 017 3.5c0 5-7 9.5-7 9.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="#record" className="iconbtn" aria-label="계정">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </a>
          <a href="#visit" className="iconbtn" aria-label="오시는 길">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <path d="M12 21s-6-5.3-6-10a6 6 0 1112 0c0 4.7-6 10-6 10z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <circle cx="12" cy="11" r="2.2" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </a>
        </div>
      </header>

      {/* ── 히어로 룩북 배너 ──────────────── */}
      <section className="hero">
        <HeroCards />
        <a href="#record" className="hero__cta">
          SHOP NOW
        </a>
      </section>

      <main className="page">
        {/* ── READY-TO-WEAR + CATEGORIES ───── */}
        <ReadyToWear />

        {/* ── 지도: 장소 안내 ──────────────── */}
        <Showroom />

        {/* ── 내 무드 기록하기 (실제 기능) ──── */}
        <section className="record" id="record">
          <div className="rail">
            <span className="rail__label">Record</span>
          </div>
          <h2 className="record__title">내 무드 기록하기</h2>
          <p className="record__sub">
            다녀온 장소의 분위기와 옷차림을 직접 남겨보세요.
          </p>
          <div className="grid">
            <PostForm />
            <PostList posts={posts} />
          </div>
        </section>
      </main>

      <footer className="footer">
        <span className="footer__logo">moodmap</span>
        <span className="footer__copy">장소의 분위기를 기록하다</span>
      </footer>
    </div>
  );
}
