import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '상상우리 - 시니어 일자리 매칭',
  description: '시니어와 일자리를 자동으로 매칭해주는 시스템',
};

const navLinkStyle: React.CSSProperties = {
  fontSize: 20,
  fontWeight: 600,
  color: '#111',
  textDecoration: 'none',
  padding: '10px 16px',
  borderRadius: 8,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body
        style={{
          fontFamily: 'system-ui, sans-serif',
          margin: 0,
          color: '#111',
          background: '#fff',
        }}
      >
        <nav
          style={{
            padding: '20px 32px',
            borderBottom: '2px solid #111',
            display: 'flex',
            gap: 8,
            flexWrap: 'wrap',
            alignItems: 'center',
          }}
        >
          <Link href="/" style={{ ...navLinkStyle, fontSize: 24, marginRight: 16 }}>
            상상우리
          </Link>
          <Link href="/register" style={navLinkStyle}>
            시니어 등록
          </Link>
          <Link href="/recommendations" style={navLinkStyle}>
            매칭 결과
          </Link>
          <Link href="/admin" style={navLinkStyle}>
            담당자 대시보드
          </Link>
        </nav>
        <main style={{ padding: '32px 32px 64px', maxWidth: 960, margin: '0 auto' }}>
          {children}
        </main>
      </body>
    </html>
  );
}
