"use client";

import { useState, useTransition } from "react";
import { deletePost } from "@/app/actions";
import type { Post } from "@/lib/types";

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("ko-KR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return iso;
  }
}

export default function PostCard({ post }: { post: Post }) {
  const [pending, startTransition] = useTransition();
  const [removed, setRemoved] = useState(false);

  function handleDelete() {
    startTransition(async () => {
      const result = await deletePost(post.id);
      if (result.success) {
        setRemoved(true);
      }
    });
  }

  // 삭제 성공 시 즉시 숨깁니다. (revalidate가 반영되기 전 체감 속도 개선)
  if (removed) return null;

  return (
    <li className="post">
      <div className="post__head">
        <h3 className="post__location">{post.location}</h3>
        <button
          type="button"
          className="post__delete"
          onClick={handleDelete}
          disabled={pending}
          aria-label="게시물 삭제"
        >
          {pending ? "삭제 중…" : "삭제"}
        </button>
      </div>

      <div className="post__tags">
        {post.moodTags.map((tag, i) => (
          <span key={`${tag}-${i}`} className="post__tag">
            #{tag}
          </span>
        ))}
      </div>

      {post.outfit ? (
        <div className="outfit-card">
          <div className="outfit-card__head">
            <span className="outfit-card__label">( 추천 코디 )</span>
            <span className="outfit-card__arrow" aria-hidden="true">
              ↗
            </span>
          </div>
          <p className="outfit-card__text">{post.outfit}</p>
        </div>
      ) : null}

      <time className="post__date">{formatDate(post.createdAt)}</time>
    </li>
  );
}
