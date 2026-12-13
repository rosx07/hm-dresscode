"use client";

import { useState, useTransition } from "react";
import { deletePost } from "@/app/actions";
import { hasCoordinates, type Post } from "@/lib/types";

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

interface PostCardProps {
  post: Post;
  // 지도와 연동되는 선택 상태 (선택 사항)
  active?: boolean;
  onSelect?: (id: string) => void;
}

export default function PostCard({ post, active, onSelect }: PostCardProps) {
  const [pending, startTransition] = useTransition();
  const [removed, setRemoved] = useState(false);
  // 추천 옷차림 펼침 상태
  const [outfitOpen, setOutfitOpen] = useState(false);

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
    <li
      className={`post ${active ? "post--active" : ""}`}
      onClick={onSelect ? () => onSelect(post.id) : undefined}
    >
      <div className="post__head">
        <h3 className="post__location">{post.location}</h3>
        <button
          type="button"
          className="post__delete"
          onClick={(e) => {
            e.stopPropagation();
            handleDelete();
          }}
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
        <div className="outfit">
          <button
            type="button"
            className="outfit__toggle"
            aria-expanded={outfitOpen}
            onClick={(e) => {
              e.stopPropagation();
              setOutfitOpen((v) => !v);
            }}
          >
            <span>추천 옷차림 확인하기</span>
            <span
              className={`outfit__chevron ${outfitOpen ? "outfit__chevron--open" : ""}`}
              aria-hidden="true"
            >
              ⌄
            </span>
          </button>
          {outfitOpen ? (
            <p className="outfit__text">{post.outfit}</p>
          ) : null}
        </div>
      ) : null}

      <div className="post__foot">
        <time className="post__date">{formatDate(post.createdAt)}</time>
        {!hasCoordinates(post) ? (
          <span className="post__nogeo" title="좌표를 찾지 못해 지도에 표시되지 않습니다">
            위치 미확정
          </span>
        ) : null}
      </div>
    </li>
  );
}
