# 상상우리 PRD v1.0

## 프로젝트 개요
시니어와 일자리를 자동으로 매칭해주는 웹 시스템

## 핵심 문제
담당자마다 매칭 기준이 달라 결과가 일관되지 않음

## 해결 방법
점수 기반 자동 매칭 알고리즘으로 기준을 코드에 고정

## 데이터베이스 테이블 (Supabase)

### seniors
- id (uuid, PK)
- name (text)
- region (text)
- desired_job (text)
- career_years (integer)
- created_at (timestamp)

### jobs
- id (uuid, PK)
- title (text)
- region (text)
- job_type (text)
- required_career (integer)
- created_at (timestamp)

### matches
- id (uuid, PK)
- senior_id (uuid, FK → seniors)
- job_id (uuid, FK → jobs)
- score (integer)
- status (text)
- created_at (timestamp)

## 매칭 규칙
- 지역 일치: +3점
- 직종 일치: +2점
- 경력 충족 (career_years >= required_career): +1점
- 최대 6점

## 페이지 구성
- /register : 시니어 등록 폼
- /admin : 일자리 CRUD (관리자)
- /recommendations : 매칭 결과 조회
- / : 대시보드 (매칭 현황 요약)

## 기술 스택
- Frontend/Backend: Next.js 14 (App Router)
- Database: Supabase (PostgreSQL)
- 배포: Vercel
- 언어: TypeScript