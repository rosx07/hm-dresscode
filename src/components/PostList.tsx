import type { Post } from "@/lib/types";
import PostCard from "./PostCard";

export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <section className="list-section">
      <div className="list-section__head">
        <h2 className="list-section__title">등록된 장소</h2>
        <span className="count-badge">{posts.length}개</span>
      </div>

      {posts.length === 0 ? (
        <p className="empty">
          아직 기록된 장소가 없어요. 위에서 첫 장소의 분위기를 남겨 보세요.
        </p>
      ) : (
        <ul className="post-list">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </ul>
      )}
    </section>
  );
}
