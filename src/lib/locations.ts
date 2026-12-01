// 쇼룸/장소 안내용 위치 데이터.
// 지도 섹션(Leaflet)과 정보 패널에서 함께 사용합니다.
// 사용자가 등록하는 Post 데이터와는 별개인, 큐레이션된 장소 목록입니다.

export interface MapLocation {
  id: string;
  name: string; // 상호명/장소명
  area: string; // 지역 라벨
  address: string; // 주소
  hours: string; // 운영시간
  description: string; // 한 줄 설명
  mood: string; // 대표 무드 태그
  lat: number;
  lng: number;
}

export const LOCATIONS: MapLocation[] = [
  {
    id: "seongsu",
    name: "성수 카페거리",
    area: "Seoul · Seongsu",
    address: "서울 성동구 연무장길 일대",
    hours: "매일 11:00 – 22:00",
    description: "붉은 벽돌과 인더스트리얼 무드가 어우러진 카페 거리.",
    mood: "미니멀",
    lat: 37.5447,
    lng: 127.0557,
  },
  {
    id: "hangang",
    name: "한강 피크닉 (반포)",
    area: "Seoul · Hangang",
    address: "서울 서초구 신반포로11길 40 반포한강공원",
    hours: "연중무휴 · 24시간",
    description: "노을과 분수쇼로 유명한 반포 한강공원 피크닉 존.",
    mood: "프레시",
    lat: 37.5109,
    lng: 126.9968,
  },
  {
    id: "hannam",
    name: "한남 전시 거리",
    area: "Seoul · Hannam",
    address: "서울 용산구 이태원로 일대",
    hours: "화–일 11:00 – 19:00 (월 휴무)",
    description: "갤러리와 편집숍이 모인 조용한 모노톤 거리.",
    mood: "모노톤",
    lat: 37.5375,
    lng: 127.0012,
  },
  {
    id: "itaewon",
    name: "이태원 다이닝",
    area: "Seoul · Itaewon",
    address: "서울 용산구 이태원로 145 일대",
    hours: "매일 17:00 – 24:00",
    description: "다양한 국적의 레스토랑과 바가 밀집한 저녁 거리.",
    mood: "엘레강스",
    lat: 37.5345,
    lng: 126.9946,
  },
  {
    id: "bukchon",
    name: "북촌 한옥마을",
    area: "Seoul · Bukchon",
    address: "서울 종로구 계동길 37 일대",
    hours: "상시 개방 (관람 매너 시간 준수)",
    description: "고즈넉한 한옥 골목이 이어지는 클래식한 산책로.",
    mood: "클래식",
    lat: 37.5826,
    lng: 126.9831,
  },
];
