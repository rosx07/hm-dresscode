import PostForm from "@/components/PostForm";
import PostList from "@/components/PostList";
import { getRepository } from "@/lib/repository";

// 저장된 최신 상태를 매 요청마다 읽습니다.
export const dynamic = "force-dynamic";

export default async function Home() {
  const posts = await getRepository().list();

  return (
    <main className="page">
      <header className="hero">
        <div className="hero__glass">
          <p className="hero__brand">MOODMAP</p>
          <h1 className="hero__title">장소의 분위기를 기록하다</h1>
          <p className="hero__sub">
            전국 어디든 장소를 입력하고, 그곳의 분위기를 해시태그로 남기세요.
            어울리는 옷차림도 함께 공유할 수 있어요.
          </p>
        </div>
      </header>

      <div className="grid">
        <PostForm />
        <PostList posts={posts} />
      </div>
    </main>
  );
}
