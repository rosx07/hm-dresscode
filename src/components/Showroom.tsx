"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { LOCATIONS } from "@/lib/locations";

// Leaflet은 window에 의존하므로 SSR 비활성화 + 로딩 폴백.
const LocationMap = dynamic(() => import("./LocationMap"), {
  ssr: false,
  loading: () => (
    <div className="map-canvas map-canvas--fallback">
      <span className="map-fallback__text">지도를 불러오는 중…</span>
    </div>
  ),
});

export default function Showroom() {
  const [activeId, setActiveId] = useState(LOCATIONS[0].id);
  const [copied, setCopied] = useState(false);

  const active = useMemo(
    () => LOCATIONS.find((l) => l.id === activeId) ?? LOCATIONS[0],
    [activeId]
  );

  function handleSelect(id: string) {
    setActiveId(id);
    setCopied(false);
  }

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(active.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  // 길찾기: OSM 길찾기 페이지로 (외부 지도, 키 불필요)
  const directionsHref = `https://www.openstreetmap.org/directions?to=${active.lat}%2C${active.lng}`;

  return (
    <section className="showroom" id="visit">
      <div className="rail">
        <span className="rail__label">Visit &amp; Mood Map</span>
        <a href="#record" className="rail__more">
          see more&nbsp;→
        </a>
      </div>

      <div className="showroom__grid">
        {/* 좌: 지도 */}
        <div className="showroom__map">
          <LocationMap
            locations={LOCATIONS}
            activeId={activeId}
            onSelect={handleSelect}
          />
        </div>

        {/* 우: 정보 패널 */}
        <aside className="showroom__panel">
          <span className="info__mood">#{active.mood}</span>
          <h3 className="info__name">{active.name}</h3>
          <span className="info__area">{active.area}</span>

          <dl className="info__rows">
            <div className="info__row">
              <dt>Address</dt>
              <dd>{active.address}</dd>
            </div>
            <div className="info__row">
              <dt>Hours</dt>
              <dd>{active.hours}</dd>
            </div>
            <div className="info__row">
              <dt>About</dt>
              <dd>{active.description}</dd>
            </div>
          </dl>

          <div className="info__actions">
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--pill"
            >
              길찾기
            </a>
            <button
              type="button"
              className="btn btn--ghost btn--pill"
              onClick={copyAddress}
            >
              {copied ? "복사됨 ✓" : "주소 복사"}
            </button>
          </div>
        </aside>
      </div>

      {/* 하단: 장소 선택 리스트 */}
      <ul className="place-switch">
        {LOCATIONS.map((loc) => (
          <li key={loc.id}>
            <button
              type="button"
              className={`place-switch__item ${
                loc.id === active.id ? "place-switch__item--active" : ""
              }`}
              onClick={() => handleSelect(loc.id)}
              aria-pressed={loc.id === active.id}
            >
              <span className="place-switch__name">{loc.name}</span>
              <span className="place-switch__area">{loc.area}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
