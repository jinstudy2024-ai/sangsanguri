const columnStyle: React.CSSProperties = {
  border: '2px solid #111',
  borderRadius: 12,
  padding: 20,
  background: '#fff',
  minHeight: 220,
};

const columnTitleStyle: React.CSSProperties = {
  fontSize: 22,
  fontWeight: 700,
  marginTop: 0,
  marginBottom: 12,
};

const emptyStyle: React.CSSProperties = {
  fontSize: 18,
  color: '#666',
};

export default function AdminPage() {
  return (
    <div>
      <h1 style={{ fontSize: 36, marginTop: 0 }}>담당자 대시보드</h1>
      <p style={{ fontSize: 20, color: '#333' }}>
        매칭 진행 상태별로 일자리를 한눈에 확인합니다.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 16,
          marginTop: 32,
        }}
      >
        <section style={columnStyle}>
          <h2 style={columnTitleStyle}>미매칭</h2>
          <p style={emptyStyle}>아직 데이터가 없습니다.</p>
        </section>
        <section style={columnStyle}>
          <h2 style={columnTitleStyle}>매칭 대기</h2>
          <p style={emptyStyle}>아직 데이터가 없습니다.</p>
        </section>
        <section style={columnStyle}>
          <h2 style={columnTitleStyle}>배정 완료</h2>
          <p style={emptyStyle}>아직 데이터가 없습니다.</p>
        </section>
      </div>
    </div>
  );
}
