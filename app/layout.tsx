// app/layout.tsx
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "강송월의 Art Gallery",
  description: "학생이 만든 짧은 영상을 거는 가상 전시장",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        {children}
        {/* 방문 통계. public/ 의 HTML 은 public/analytics.js 가 셉니다 */}
        <Analytics />
      </body>
    </html>
  );
}
