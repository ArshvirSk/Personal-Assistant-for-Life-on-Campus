<!-- Banner: add docs/banner.png here -->

<h1 align="center">P.A.L. — Personal Assistant for Life on Campus</h1>

<p align="center">Campus onboarding on autopilot: a RAG chat assistant, AI document checks, bulk uploads, task and quest tracking, and an admin view of where every student actually is.</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" />
  <img alt="Express" src="https://img.shields.io/badge/Express-Backend-000000?logo=express&logoColor=white" />
  <img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-Supabase-4169E1?logo=postgresql&logoColor=white" />
  <img alt="Gemini" src="https://img.shields.io/badge/Gemini_+_LangChain-RAG-4285F4?logo=google&logoColor=white" />
  <img alt="Chroma" src="https://img.shields.io/badge/Chroma-Vector_DB-FF6B35?logo=databricks&logoColor=white" />
</p>

## What is P.A.L.?

New students get buried in PDFs, emails and deadlines, while administrators re-check the same documents by hand and answer the same questions. P.A.L. splits that work: a retrieval-augmented chat assistant answers questions from the institution's own knowledge base, document uploads are parsed and checked with AI, and a lifecycle dashboard shows each student's onboarding state from registration through fee payment and hostel allotment. It is built as a monorepo — a Next.js app for students and admins, and a TypeScript API that does the retrieval, document processing and background jobs.

## Screenshots

Not included. Every screen sits behind Supabase auth and a running API backed by Postgres, Chroma and Redis; standing that stack up was outside the time budget for this audit, and the app is not mocked here to fill the gap.

## Features

### Implemented

| Area | What it does | Where |
| --- | --- | --- |
| RAG chat | Retrieval over a Chroma collection with Gemini/LangChain, backed by a Redis queue for ingestion | `backend/src/routes/chat.routes.ts`, `backend/src/services/` |
| Documents | Upload (Uploadthing), parsing, storage and retrieval | `backend/src/routes/document.routes.ts`, `models/Document.ts` |
| Document organisation | Grouping and categorisation of a student's documents | `document-organization.routes.ts` |
| Bulk upload | Batch import flow for many records at once | `bulk-upload.routes.ts` |
| Autofill | Prefills forms from already-extracted document data | `autofill.routes.ts` |
| Tasks | Create and track onboarding tasks | `task.routes.ts`, `models/Task.ts` |
| Quests | Gamified onboarding steps | `quest.routes.ts` |
| Calendar | Academic calendar and events | `calendar.routes.ts` |
| Project matcher | Suggests projects/teams to a student | `project-matcher.routes.ts` |
| Social | Campus social surface (tribe) | `social.routes.ts` |
| Notifications | In-app plus WhatsApp delivery through Twilio | `notification.routes.ts` |
| Auth & roles | JWT auth with student/admin separation | `auth.routes.ts`, `middleware/` |
| Student pages | Dashboard, documents, chat, academics, quests, wellness, portals, settings | `src/app/*/page.tsx` |
| Admin pages | Admin console for verification and progress | `src/app/admin/page.tsx` |

### Status / Roadmap

- **Heavy infrastructure dependency.** Postgres, Chroma, Redis, Supabase storage, Uploadthing and a Gemini key are all expected; without them most routes fail rather than degrade.
- **The UI uses shadcn/Radix components**, so much of the design surface is stock and the product polish is concentrated in the dashboard flows.
- Several design documents (`BUSINESS_MODEL.md`, `COCOMO_COST_ESTIMATION.md`, `AGENTIC_AI_SCALING_THEORY.md`) are planning material, not implemented behaviour.

## Architecture

```
Personal-Assistant-for-Life-on-Campus/
├─ src/app/                    # Next.js pages: dashboard, documents, chat, academics,
│                              # quests, wellness, portals, tribe, admin, login
├─ src/components/ , src/lib/
├─ backend/
│  ├─ src/index.ts             # Express app
│  ├─ routes/                  # auth, chat, document, bulk-upload, autofill, task, quest,
│  │                           # calendar, social, notification, project-matcher, admin, user
│  ├─ models/                  # User, Document, Task (Postgres via pg)
│  ├─ services/ , repositories/ , db/ , config/ , middleware/
│  └─ scripts/                 # seeding and demo data
├─ docs (root): BULK_UPLOAD_*.md, DOCUMENT_MANAGEMENT_SYSTEM.md, DEPLOYMENT.md
└─ .env.example
```

```mermaid
flowchart LR
    S[Student] --> WEB[Next.js app]
    A[Admin] --> WEB
    WEB --> API[Express API]
    API --> PG[(Postgres / Supabase)]
    API --> CH[(Chroma vector store)]
    API --> R[(Redis + Bull queue)]
    API --> G[Gemini via LangChain]
    API --> U[Uploadthing]
    API --> T[Twilio WhatsApp]
```

## Tech stack

| Layer | Choice |
| --- | --- |
| Frontend | Next.js 15 (App Router), React, Tailwind CSS 4, shadcn/Radix, React Hook Form + Zod |
| Backend | Node.js, Express, TypeScript, Zod, Helmet, express-rate-limit, winston |
| Data | PostgreSQL (`pg`) / Supabase |
| Retrieval | ChromaDB, LangChain, `@langchain/google-genai` |
| Jobs & cache | Redis with Bull queues |
| Files | Uploadthing |
| Messaging | Twilio WhatsApp, Nodemailer SMTP |
| Auth | JWT + Supabase |

## Setup

### Prerequisites

- Node.js 20+ and npm
- PostgreSQL (Supabase or local), Redis, and a Chroma instance
- Gemini API key, plus Uploadthing and Twilio credentials for the upload and WhatsApp paths

### Install

```bash
git clone https://github.com/ArshvirSk/Personal-Assistant-for-Life-on-Campus.git
cd Personal-Assistant-for-Life-on-Campus
npm install
npm run setup:backend
cp .env.example .env                 # Windows: copy .env.example .env
cp backend/.env.example backend/.env
```

### Run

```bash
npm run dev:all        # frontend + backend together (concurrently)
# or separately
npm run dev            # Next.js on :3000
npm run dev:backend    # API
```

`backend/scripts/` contains seeders (including `seed-demo-data.sql`) for a working demo dataset.

### Environment variables

Frontend `.env`: `NEXT_PUBLIC_API_URL`, `UPLOADTHING_TOKEN`, `UPLOADTHING_SECRET`, `UPLOADTHING_APP_ID`, `PORT`, `NODE_ENV`, `SUPABASE_URL`, `DATABASE_URL`, `GOOGLE_API_KEY`, `CHROMA_HOST`, `CHROMA_PORT`, `REDIS_URL`, `JWT_SECRET`.

Backend `backend/.env`: the same core values plus `API_BASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_KEY`, `REDIS_PASSWORD`, `GOOGLE_CLOUD_PROJECT_ID`, `CHROMA_API_KEY`, `CHROMA_TENANT`, `CHROMA_DATABASE`, `CHROMA_COLLECTION_NAME`, `JWT_EXPIRES_IN`, `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_WHATSAPP_NUMBER`, `MAX_FILE_SIZE`, `UPLOAD_DIR`, `SMTP_*`, `RATE_LIMIT_*`, `LOG_LEVEL`, `GEMINI_API_KEY`, `DOCUMENT_STORAGE_PATH`, `FRONTEND_URL`.

## API

The Express API groups routes as: `/auth`, `/user`, `/chat`, `/document`, `/bulk-upload`, `/autofill`, `/task`, `/quest`, `/calendar`, `/social`, `/notification`, `/project-matcher`, `/admin`, plus document-organisation endpoints.

## Status

The ingestion/retrieval pipeline, document handling and the dashboard flows are implemented against real services; the app expects the full stack (Postgres + Chroma + Redis) to be running. Social, project-matching and wellness surfaces are thinner than the onboarding core.

## License

No license file is present in this repository.

---

Built by [Arshvir Singh Kalsi](https://github.com/ArshvirSk)
