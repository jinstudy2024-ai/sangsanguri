export default function RecommendationsPage() {
  return (
    <div>
      <h1 style={{ fontSize: 36, marginTop: 0 }}>매칭 결과</h1>
      <p style={{ fontSize: 20, color: '#333' }}>
        등록된 시니어에게 어울리는 일자리를 점수가 높은 순서로 보여드립니다.
      </p>

      <section style={{ marginTop: 32 }}>
        <h2 style={{ fontSize: 26 }}>추천 목록</h2>
        <div
          style={{
            border: '2px dashed #999',
            borderRadius: 12,
            padding: 32,
            fontSize: 20,
            color: '#555',
            textAlign: 'center',
          }}
        >
          아직 매칭 결과가 없습니다. 다음 단계에서 규칙 기반 매칭이 연결됩니다.
        </div>
      </section>
    </div>
  );
}
