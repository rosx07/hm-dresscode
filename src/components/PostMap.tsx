"use client";

import { useEffect, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Post } from "@/lib/types";

// 에디토리얼 톤에 맞춘 심플한 핀 아이콘 (이미지 에셋 의존 제거)
function makeIcon(active: boolean) {
  const color = active ? "#2b3445" : "#6b87b8";
  return L.divIcon({
    className: "map-pin",
    html: `<span class="map-pin__dot" style="background:${color}"></span>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
    popupAnchor: [0, -10],
  });
}

// 선택된 위치로 지도 중심을 부드럽게 이동
function Recenter({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lng], Math.max(map.getZoom(), 14), { duration: 0.6 });
  }, [lat, lng, map]);
  return null;
}

// 좌표가 있는 게시물만 지도에 표시 가능
interface MappablePost {
  id: string;
  location: string;
  latitude: number;
  longitude: number;
  moodTags: string[];
  outfit: string;
}

interface Props {
  posts: Post[];
  activeId: string | null;
  onSelect: (id: string) => void;
}

// 서울시청을 기본 중심으로 (좌표 있는 게시물이 없을 때)
const DEFAULT_CENTER: [number, number] = [37.5665, 126.978];

export default function PostMap({ posts, activeId, onSelect }: Props) {
  const mappable = useMemo<MappablePost[]>(
    () =>
      posts.filter(
        (p): p is Post & { latitude: number; longitude: number } =>
          typeof p.latitude === "number" &&
          Number.isFinite(p.latitude) &&
          typeof p.longitude === "number" &&
          Number.isFinite(p.longitude)
      ) as MappablePost[],
    [posts]
  );

  const active =
    mappable.find((p) => p.id === activeId) ?? mappable[0] ?? null;

  const center: [number, number] = active
    ? [active.latitude, active.longitude]
    : DEFAULT_CENTER;

  return (
    <MapContainer
      center={center}
      zoom={active ? 13 : 11}
      scrollWheelZoom={false}
      className="map-canvas"
      attributionControl={false}
    >
      {/* 순정 OpenStreetMap 타일 — API 키 불필요 */}
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
        maxZoom={19}
      />
      {active ? <Recenter lat={active.latitude} lng={active.longitude} /> : null}
      {mappable.map((p) => (
        <Marker
          key={p.id}
          position={[p.latitude, p.longitude]}
          icon={makeIcon(p.id === active?.id)}
          eventHandlers={{ click: () => onSelect(p.id) }}
        >
          <Popup>
            <strong className="map-popup__name">{p.location}</strong>
            <span className="map-popup__area">
              {p.moodTags.map((t) => `#${t}`).join(" ")}
            </span>
            {p.outfit ? (
              <span className="map-popup__desc">{p.outfit}</span>
            ) : null}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
