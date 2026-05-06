import Link from 'next/link';

const cardStyle: React.CSSProperties = {
  display: 'block',
  padding: 24,
  border: '2px solid #111',
  borderRadius: 12,
  textDecoration: 'none',
  color: '#111',
  background: '#fff',
};

export default function HomePage() {
  return (
    <div>
      <h1 style={{ fontSize: 40, marginTop: 0, marginBottom: 8 }}>상상우리</h1>
      <p style={{ fontSize: 22, color: '#333', marginTop: 0 }}>
        시니어와 일자리를 자동으로 이어드립니다.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 16,
          marginTop: 32,
        }}
      >
        <Link href="/register" style={cardStyle}>
          <div style={{ fontSize: 24, fontWeight: 700 }}>시니어 등록</div>
          <div style={{ fontSize: 18, marginTop: 8, color: '#444' }}>
            이름·지역·희망 직종·경력을 입력합니다.
          </div>
        </Link>
        <Link href="/recommendations" style={cardStyle}>
          <div style={{ fontSize: 24, fontWeight: 700 }}>매칭 결과</div>
          <div style={{ fontSize: 18, marginTop: 8, color: '#444' }}>
            점수 순으로 추천된 일자리를 봅니다.
          </div>
        </Link>
        <Link href="/admin" style={cardStyle}>
          <div style={{ fontSize: 24, fontWeight: 700 }}>담당자 대시보드</div>
          <div style={{ fontSize: 18, marginTop: 8, color: '#444' }}>
            미매칭·매칭 대기·배정 완료를 관리합니다.
          </div>
        </Link>
      </div>
    </div>
  );
}
