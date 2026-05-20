// app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'

// 페이지 메타데이터 (SEO 용)
export const metadata: Metadata = {
  title: 'My Next App',
  description: 'Next.js 학습 프로젝트',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode  // 각 페이지 컴포넌트가 여기에 들어옴
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}