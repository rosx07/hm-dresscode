"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { MapLocation } from "@/lib/locations";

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

interface Props {
  locations: MapLocation[];
  activeId: string;
  onSelect: (id: string) => void;
}

export default function LocationMap({ locations, activeId, onSelect }: Props) {
  const active =
    locations.find((l) => l.id === activeId) ?? locations[0];

  return (
    <MapContainer
      center={[active.lat, active.lng]}
      zoom={13}
      scrollWheelZoom={false}
      className="map-canvas"
      attributionControl={false}
    >
      {/* 순정 OpenStreetMap 타일 — API 키 불필요 */}
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; OpenStreetMap contributors'
        maxZoom={19}
      />
      <Recenter lat={active.lat} lng={active.lng} />
      {locations.map((loc) => (
        <Marker
          key={loc.id}
          position={[loc.lat, loc.lng]}
          icon={makeIcon(loc.id === active.id)}
          eventHandlers={{ click: () => onSelect(loc.id) }}
        >
          <Popup>
            <strong className="map-popup__name">{loc.name}</strong>
            <span className="map-popup__area">{loc.area}</span>
            <span className="map-popup__addr">{loc.address}</span>
            <span className="map-popup__desc">{loc.description}</span>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
