"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import type { Post } from "@/lib/types";
import { collectUniqueMoods, filterPostsByMoods } from "@/lib/filter";
import PostCard from "./PostCard";

// Leaflet은 window에 의존하므로 SSR 비활성화 + 로딩 폴백.
const PostMap = dynamic(() => import("./PostMap"), {
  ssr: false,
  loading: () => (
    <div className="map-canvas map-canvas--fallback">
      <span className="map-fallback__text">지도를 불러오는 중…</span>
    </div>
  ),
});

export default function MoodExplorer({ posts }: { posts: Post[] }) {
  // 선택된 분위기 키워드 (여러 개 = OR 매칭)
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);
  // 지도-카드 연동 선택 상태
  const [activeId, setActiveId] = useState<string | null>(null);

  // 전체 게시물에서 고유 키워드 추출 (필터 칩)
  const allMoods = useMemo(() => collectUniqueMoods(posts), [posts]);

  // 필터 적용 결과 — 지도와 카드가 같은 데이터를 사용 (F09 동시 연동)
  const filtered = useMemo(
    () => filterPostsByMoods(posts, selectedMoods),
    [posts, selectedMoods]
  );

  // 지도에 찍히는 것은 좌표가 있는 게시물뿐
  const mappableCount = useMemo(
    () =>
      filtered.filter(
        (p) =>
          typeof p.latitude === "number" &&
          Number.isFinite(p.latitude) &&
          typeof p.longitude === "number" &&
          Number.isFinite(p.longitude)
      ).length,
    [filtered]
  );

  function toggleMood(mood: string) {
    setSelectedMoods((prev) =>
      prev.includes(mood)
        ? prev.filter((m) => m !== mood)
        : [...prev, mood]
    );
    setActiveId(null);
  }

  function clearMoods() {
    setSelectedMoods([]);
    setActiveId(null);
  }

  return (
    <section className="explorer" id="visit">
      <div className="rail">
        <span className="rail__label">Visit &amp; Mood Map</span>
      </div>

      {/* ── 분위기 키워드 필터 (F08) ─────────── */}
      {allMoods.length > 0 ? (
        <div className="mood-filter">
          <button
            type="button"
            className={`mood-filter__chip ${
              selectedMoods.length === 0 ? "mood-filter__chip--active" : ""
            }`}
            onClick={clearMoods}
          >
            전체
          </button>
          {allMoods.map((mood) => (
            <button
              key={mood}
              type="button"
              className={`mood-filter__chip ${
                selectedMoods.includes(mood)
                  ? "mood-filter__chip--active"
                  : ""
              }`}
              onClick={() => toggleMood(mood)}
            >
              #{mood}
            </button>
          ))}
        </div>
      ) : null}

      {/* ── 지도(F07) + 카드 목록(F09 연동) ──── */}
      <div className="explorer__grid">
        <div className="explorer__map">
          {mappableCount > 0 ? (
            <PostMap
              posts={filtered}
              activeId={activeId}
              onSelect={setActiveId}
            />
          ) : (
            <div className="map-canvas map-canvas--fallback">
              <span className="map-fallback__text">
                {posts.length === 0
                  ? "등록된 장소가 없어요. 아래에서 장소를 기록해 보세요."
                  : "조건에 맞는 좌표가 있는 장소가 없어요."}
              </span>
            </div>
          )}
        </div>

        <div className="explorer__list">
          <div className="list-section__head">
            <h2 className="list-section__title">등록된 장소</h2>
            <span className="count-badge">{filtered.length}개</span>
          </div>
          {filtered.length === 0 ? (
            <p className="empty">
              {posts.length === 0
                ? "아직 기록된 장소가 없어요. 아래에서 첫 장소의 분위기를 남겨 보세요."
                : "선택한 분위기에 해당하는 장소가 없어요."}
            </p>
          ) : (
            <ul className="post-list">
              {filtered.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  active={post.id === activeId}
                  onSelect={setActiveId}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
