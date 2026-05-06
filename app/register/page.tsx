const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 20,
  fontWeight: 600,
  marginBottom: 8,
  color: '#111',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  fontSize: 20,
  padding: '14px 16px',
  border: '2px solid #111',
  borderRadius: 8,
  background: '#fff',
  color: '#111',
  boxSizing: 'border-box',
};

const fieldStyle: React.CSSProperties = { marginBottom: 24 };

export default function RegisterPage() {
  return (
    <div>
      <h1 style={{ fontSize: 36, marginTop: 0 }}>시니어 등록</h1>
      <p style={{ fontSize: 20, color: '#333' }}>
        아래 정보를 채워 주세요. 자동으로 어울리는 일자리를 찾아드립니다.
      </p>

      <form style={{ marginTop: 32 }}>
        <div style={fieldStyle}>
          <label htmlFor="name" style={labelStyle}>
            이름
          </label>
          <input id="name" name="name" type="text" placeholder="홍길동" style={inputStyle} disabled />
        </div>

        <div style={fieldStyle}>
          <label htmlFor="region" style={labelStyle}>
            지역
          </label>
          <input
            id="region"
            name="region"
            type="text"
            placeholder="서울 강남구"
            style={inputStyle}
            disabled
          />
        </div>

        <div style={fieldStyle}>
          <label htmlFor="desired_job" style={labelStyle}>
            희망 직종
          </label>
          <input
            id="desired_job"
            name="desired_job"
            type="text"
            placeholder="경비, 사무 보조 등"
            style={inputStyle}
            disabled
          />
        </div>

        <div style={fieldStyle}>
          <label htmlFor="career_years" style={labelStyle}>
            경력 (년)
          </label>
          <input
            id="career_years"
            name="career_years"
            type="number"
            min={0}
            placeholder="5"
            style={inputStyle}
            disabled
          />
        </div>

        <button
          type="button"
          disabled
          style={{
            fontSize: 22,
            fontWeight: 700,
            padding: '16px 28px',
            background: '#111',
            color: '#fff',
            border: 'none',
            borderRadius: 10,
            cursor: 'not-allowed',
            opacity: 0.6,
          }}
        >
          등록하기 (다음 단계에서 연결)
        </button>
      </form>
    </div>
  );
}
