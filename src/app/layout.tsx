import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI 로또 계산기 - 역사의 숫자로 행운을 잡아라",
  description: "한국의 역사적 인물과 사건을 기반으로 AI가 로또 번호를 추천합니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
