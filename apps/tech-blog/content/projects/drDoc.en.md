---
id: drDoc
title: Dr.Doc — AI Document Summarization Service
description: A document summarization service built entirely on ultra-lightweight local AI models
thumbnail: /images/drdoc_thumbnail.png
date: 'December 3, 2026'
featured: true
---
## Links
- GitHub: [Dr.Doc](https://github.com/TheDaolDNC-Internship-7th/PDF_Summary_OCR)

<br><br>

## Overview
**Dr.Doc** — Upload a document (PDF by default, plus images such as PNG/JPEG and .hwpx/.docx/.pptx/.xlsx), and it extracts the text with OCR and then summarizes it, all using **local models**.
(Internship mini-project: building a generative-AI-based PDF document summarization system)<br>
- Development period: 2026-11-27 ~ 12-04 (6 business days)

## Tech specs (whole project)
![Tech specs](/images/drdoc_tech_stack.png)
| Area | Spec | Status |
|---|---|---|
| Frontend | React 19 + TypeScript + Vite, Axios, pdf.js (preview) — `frontend/` | Implemented (UI verified with a mock AI) |
| Backend | Python ≥3.10, FastAPI + uvicorn, uv — `backend/` | Implemented (API verified with a mock AI) |
| DB | **PostgreSQL 16 + pgvector 0.5+ · pg_trgm**, psycopg 3 driver (connection pool). Docker `pgvector/pgvector:pg16`, container `pdfbrief-db`, 127.0.0.1:5432, connection info in `.env` DATABASE_URL | D12 (replaces D8) |
| Model serving | **llama.cpp `llama-server`** (started/stopped automatically by the backend), GGUF. No external AI APIs (ChatGPT removed in v0.16) | D6, D7, D20 |

## Model lineup
| Role | First candidate |
|---|---|
| OCR | Unlimited-OCR-2 (Q6_K) |
| Figure reading | Surya 2.5 (Q8_0) — fills in graph/table regions OCR left empty |
| Embedding | bge-m3 — used for similar-document search |
| Summarization LLM | Gemma 4 E2B-it (UD-Q4_K_XL) |

## System architecture
![Service architecture](/images/drdoc_service_architecture.png)

## Text extraction business logic
![Text extraction logic](/images/drdoc_text_extraction.png)
Prefer the PyMuPDF text layer, and use page layout analysis to decide which pages need OCR → figures that OCR left empty are filled in by the figure-reading model. The output is a list of blocks per page (heading, body, table, figure; in reading order; tables as Markdown). HWP/HWPX goes through rhwp, and Office files (docx/xlsx/pptx/doc/xls/ppt) are converted to PDF with LibreOffice and then follow the same path.

## Key screens
| **Home** | **Models in use** |
|---|---|
|![Home](/images/drdoc_demo_home.png)|![Model info](/images/drdoc_demo_models.png)|

| **Summarizing** | **Summary result** |
|---|---|
|![Summarizing](/images/drdoc_demo_processing.png)|![Summary result](/images/drdoc_demo_result.png)|