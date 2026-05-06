-- 상상우리: 시니어 일자리 매칭 시스템 스키마
-- Supabase SQL Editor에서 실행하세요.

-- uuid 생성을 위한 확장 (Supabase에는 보통 기본 활성화되어 있음)
create extension if not exists "pgcrypto";

-- 시니어 테이블
create table if not exists seniors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  region text not null,
  desired_job text not null,
  career_years integer not null default 0,
  created_at timestamptz not null default now()
);

-- 일자리 테이블
create table if not exists jobs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  region text not null,
  job_type text not null,
  required_career integer not null default 0,
  created_at timestamptz not null default now()
);

-- 매칭 결과 테이블
create table if not exists matches (
  id uuid primary key default gen_random_uuid(),
  senior_id uuid not null references seniors(id) on delete cascade,
  job_id uuid not null references jobs(id) on delete cascade,
  score integer not null,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

-- 자주 쓰는 조회를 위한 인덱스
create index if not exists idx_seniors_region on seniors(region);
create index if not exists idx_jobs_region on jobs(region);
create index if not exists idx_matches_senior on matches(senior_id);
create index if not exists idx_matches_job on matches(job_id);
