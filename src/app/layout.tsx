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
      <body>{children}</body>
    </html>
  );
}
