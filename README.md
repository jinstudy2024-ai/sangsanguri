# 상상우리 (SangSangUri)
시니어 ↔ 일자리 자동 매칭 시스템

## 기술 스택
- **Frontend/Backend**: Next.js 14 (App Router) + TypeScript
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS
- **배포**: Vercel

## 설치 방법
```bash
git clone https://github.com/YOUR_USERNAME/sangsanguri.git
cd sangsanguri
npm install
```

## 환경변수 설정
`.env.local` 파일 생성 후 아래 값 입력:

```
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
```

값은 Supabase 프로젝트의 **Settings → API**에서 확인할 수 있습니다.

## 실행
```bash
npm run dev
```

기본 포트는 3000번이며, 점유 중이면 Next.js가 자동으로 빈 포트(3001/3002 …)로 폴백합니다.

## 라우트
| 경로 | 설명 |
| --- | --- |
| `/` | 홈 (3개 섹션 진입 카드) |
| `/register` | 시니어 등록 (이름·지역·희망 직종·경력) |
| `/recommendations` | 매칭 결과 (점수 높은 순) |
| `/admin` | 담당자 대시보드 (미매칭 / 매칭 대기 / 배정 완료) |

## 데이터베이스 스키마

```sql
create table public.seniors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  region text not null,
  desired_job text not null,
  career_years int not null default 0,
  created_at timestamptz not null default now()
);

create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  region text not null,
  job_type text not null,
  required_career int not null default 0,
  created_at timestamptz not null default now()
);

create table public.matches (
  id uuid primary key default gen_random_uuid(),
  senior_id uuid not null references public.seniors(id) on delete cascade,
  job_id uuid not null references public.jobs(id) on delete cascade,
  score int not null default 0,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);
```

> 학습 단계에서는 세 테이블 모두 RLS를 비활성화한 상태로 사용합니다.
> 운영 환경 전에는 반드시 RLS를 활성화하고 정책을 추가하세요.

## 매칭 규칙 (다음 블록에서 구현)
- 지역 일치: **+3점**
- 직종 일치: **+2점**
- 경력 충족 (`career_years >= required_career`): **+1점**
- 최대 6점, 점수 내림차순 정렬

## 디렉터리 구조
```
.
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx                  # 홈
│  ├─ register/page.tsx         # 시니어 등록
│  ├─ recommendations/page.tsx  # 매칭 결과
│  └─ admin/page.tsx            # 담당자 대시보드
├─ lib/
│  └─ supabase.ts               # Supabase 클라이언트 + 타입
├─ schema.sql                   # 초기 스키마
├─ .env.local                   # 로컬 환경변수 (커밋 금지)
└─ README.md
```

## 배포
[Vercel](https://vercel.com)에 GitHub 저장소를 연결한 뒤, 동일한 두 환경변수
(`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`)를 프로젝트
**Settings → Environment Variables**에 등록하면 자동 배포됩니다.
