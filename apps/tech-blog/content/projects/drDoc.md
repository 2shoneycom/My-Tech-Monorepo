---
id: drDoc
title: AI 문서 요약 서비스 Dr.Doc(똑똑)
description: 초경량 로컬 AI 모델만을 사용하여 만든 문서 요약 서비스
thumbnail: /images/drdoc_thumbnail.png
date: 'December 3, 2026'
featured: true
---
## 링크
- GitHub: [Dr.Doc(똑똑)](https://github.com/TheDaolDNC-Internship-7th/PDF_Summary_OCR)

<br><br>

## 개요
**Dr.Doc (똑똑)** — 문서(PDF 기본, PNG/JPEG 등 이미지 확장 + .hwpx/.docx/.pptx/.xlsx)를 올리면 **로컬 모델**로 OCR 텍스트 추출 후 요약까지 제공한다.
(인턴십 미니프로젝트: 생성형 AI 기반 PDF 문서 요약시스템 개발)<br>
- 개발 기간: 2026-11-27 ~ 12-04 (영업일 6일)

## 기술 스펙 (프로젝트 전체)
![기술 스펙](/images/drdoc_tech_stack.png)
| 영역 | 스펙 | 상태 |
|---|---|---|
| 프론트엔드 | React 19 + TypeScript + Vite, Axios, pdf.js(미리보기) — `frontend/` | 구현 (가짜 AI 로 화면 검증) |
| 백엔드 | Python ≥3.10, FastAPI + uvicorn, uv — `backend/` | 구현 (가짜 AI 로 API 검증) |
| DB | **PostgreSQL 16 + pgvector 0.5+ · pg_trgm**, 드라이버 psycopg 3 (연결 풀). Docker `pgvector/pgvector:pg16`, 컨테이너 `pdfbrief-db`, 127.0.0.1:5432, 접속 정보 `.env` DATABASE_URL | D12 (D8 대체) |
| 모델 서빙 | **llama.cpp `llama-server`** (백엔드가 자동 기동/종료), GGUF. 외부 AI API 는 쓰지 않음 (v0.16 ChatGPT 제거) | D6, D7, D20 |

## 모델 구성
| 역할 | 1차 후보 |
|---|---|
| OCR | Unlimited-OCR-2 (Q6_K) |
| 그림 읽기 | Surya 2.5 (Q8_0) — OCR 이 비운 그래프·표 조각|
| 임베딩 | bge-m3 — 유사 문서 검색에 사용 |
| 요약 LLM | Gemma 4 E2B-it (UD-Q4_K_XL) |

## 시스템 구성
![서비스 아키텍처](/images/drdoc_service_architecture.png)

## 텍스트 추출 비지니스 로직
![텍스트 추출 로직](/images/drdoc_text_extraction.png)
PyMuPDF 텍스트 레이어 우선 + 쪽 구조 분석으로 OCR 대상 선정 → OCR 이 비운 그림은 그림 읽기 모델로 채움. 결과는 쪽마다 블록(제목·본문·표·그림, 읽기 순서, 표는 마크다운). HWP/HWPX 는 rhwp, Office(docx/xlsx/pptx/doc/xls/ppt)는 LibreOffice 로 PDF 변환 후 같은 경로

## 주요 기능 화면
| **홈 화면** | **사용 중인 모델 정보** |
|---|---|
|![홈 화면](/images/drdoc_demo_home.png)|![모델 정보](/images/drdoc_demo_models.png)|

| **요약 진행 중** | **요약 결과** |
|---|---|
|![요약 진행 중](/images/drdoc_demo_processing.png)|![요약 결과](/images/drdoc_demo_result.png)|