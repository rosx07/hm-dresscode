import PostForm from "@/components/PostForm";
import PostList from "@/components/PostList";
import HeroCards from "@/components/HeroCards";
import BentoGrid from "@/components/BentoGrid";
import MoodShowcase from "@/components/MoodShowcase";
import { getRepository } from "@/lib/repository";

// 저장된 최신 상태를 매 요청마다 읽습니다.
export const dynamic = "force-dynamic";

export default async function Home() {
  const posts = await getRepository().list();

  return (
    <div className="site">
      {/* ── 상단 투명 네비게이션 ───────────── */}
      <header className="nav">
        <div className="nav__inner">
          <a href="#top" className="nav__logo">
            MOODMAP
          </a>
          <nav className="nav__menu" aria-label="주요 메뉴">
            <a href="#showcase" className="nav__link">
              룩북
            </a>
            <a href="#intro" className="nav__link">
              소개
            </a>
            <a href="#record" className="nav__link">
              기록하기
            </a>
            <a href="#record" className="nav__link nav__link--cta">
              시작하기
            </a>
          </nav>
        </div>
      </header>

      {/* ── 풀블리드 아치 히어로 ───────────── */}
      <section className="hero" id="top">
        <div className="hero__inner">
          <div className="hero__left">
            <p className="hero__brand">MOODMAP</p>
            <div className="hero__glass">
              <h1 className="hero__title">장소의 분위기를 기록하다</h1>
              <p className="hero__sub">
                전국 어디든 장소를 입력하고, 그곳의 분위기를 해시태그로 남기세요.
                어울리는 옷차림도 함께 공유할 수 있어요.
              </p>
            </div>
            <a href="#record" className="hero__search" role="button">
              <span className="hero__search-text">장소를 입력해 무드 남기기</span>
              <span className="hero__search-go" aria-hidden="true">
                →
              </span>
            </a>
          </div>
          <div className="hero__right">
            <HeroCards />
          </div>
        </div>
      </section>

      <main className="page">
        {/* ── 비대칭 2단 소개 + Bento ───────── */}
        <section className="intro" id="intro">
          <div className="intro__left">
            <span className="section-head__eyebrow">Editorial</span>
            <h2 className="intro__title">
              장소의 무드를 읽고,
              <br />
              옷차림을 완성하다
            </h2>
            <p className="intro__text">
              같은 거리라도 분위기는 저마다 다릅니다. MOODMAP은 장소마다의 무드를
              해시태그로 모으고, 그에 어울리는 드레스코드를 함께 제안합니다.
              오늘의 공간에 꼭 맞는 옷차림을 찾아보세요.
            </p>
            <a href="#showcase" className="btn btn--primary btn--pill intro__cta">
              무드 룩북 둘러보기
            </a>
          </div>
          <div className="intro__right">
            <BentoGrid />
          </div>
        </section>

        {/* ── 3단 쇼케이스 대시보드 ─────────── */}
        <MoodShowcase />

        {/* ── 내 무드 기록하기 (실제 기능) ──── */}
        <section className="record" id="record">
          <div className="section-head">
            <span className="section-head__eyebrow">Record</span>
            <h2 className="section-head__title">내 무드 기록하기</h2>
            <p className="section-head__sub">
              다녀온 장소의 분위기와 옷차림을 직접 남겨보세요.
            </p>
          </div>
          <div className="grid">
            <PostForm />
            <PostList posts={posts} />
          </div>
        </section>
      </main>

      <footer className="footer">
        <span className="footer__logo">MOODMAP</span>
        <span className="footer__copy">장소의 분위기를 기록하다</span>
      </footer>
    </div>
  );
}
