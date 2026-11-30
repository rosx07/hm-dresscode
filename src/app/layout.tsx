import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MOODMAP — 장소의 분위기를 기록하다",
  description:
    "MOODMAP은 장소마다 가진 분위기를 해시태그로 기록하고, 그곳에 어울리는 옷차림을 공유하는 서비스입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        {/* 한글 본문: Pretendard */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        {/* 영문 포인트: Playfair Display(세리프) + Inter(산세리프) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
