# 🚧 P.A.L. Project – Remaining Tasks, Bugs, and Fixes

_Last updated: March 13, 2026_

This document summarizes all remaining work, bugs, and pending features for the Personal Assistant for Life on Campus (P.A.L.) project. Please use this as a single source of truth for all collaborators. For full traceability, see `.kiro/specs/pal-campus-assistant/tasks.md`.

---

## 🟡 Major Remaining Tasks (MVP & Core)

### Backend & API

- [ ] **Knowledge Base Management**
  - PDF upload & parsing endpoint
  - Automatic chunking/vectorization
  - Duplicate detection
  - Version history & obsolete doc handling
- [ ] **Analytics Dashboard Backend**
  - Funnel metrics (per phase)
  - Bottleneck detection
  - FAQ analytics from query logs
  - Time-series aggregation
- [ ] **Bulk Operations System**
  - Bulk notification sending
  - Async processing with progress tracking
  - CSV import with validation
  - Operation summary reports
- [ ] **Mentor Dashboard Service**
  - Mentor dashboard backend
  - Inactivity monitoring (5-day rule)
- [ ] **External System Integrations**
  - Webhook handlers (fee gateway, ERP, LMS)
  - Retry logic, dead letter queue, audit logging
- [ ] **Security & Access Control**
  - RBAC middleware for API
  - Permission/resource validation
  - Audit logging (data access, admin/mentor actions)
  - AES-256 encryption for docs at rest
  - TLS 1.3 for all APIs

### Frontend–Backend Integration

- [ ] **API Client Utilities**
  - Axios client with interceptors
  - Auth token management
  - Error handling/retry logic
  - TypeScript types for API responses
- [ ] **Connect Pages to Services**
  - Dashboard ↔️ User Service (profile, progress, notifications)
  - Documents ↔️ Document Service (file upload, verification, Vision AI)
  - Chat ↔️ Chat Service (WebSocket, RAG, language detection)
  - Tribe ↔️ Social Service (interest matching, connections)
  - Admin ↔️ Admin Service (verification queue, analytics, bulk ops)
- [ ] **Integration Tests**
  - API error handling
  - Auth flow
  - Real-time updates

---

## 🟠 Advanced/Optional Features (Post-MVP)

- [ ] Campus navigation assistance (location DB, navigation generator)
- [ ] Syllabus & career mapping (course-career DB, recommendations)
- [ ] Gamification (points, badges, leaderboard, opt-out)
- [ ] Voice message support (OpenAI Whisper integration)
- [ ] Reporting & compliance (PDFs, audit trails, scheduled reports)
- [ ] Data retention & deletion (auto-purge, self-service deletion)

---

## 🐞 Known Bugs & Issues

- [ ] **Bulk upload error handling**: Some edge cases in CSV validation and error reporting (see `AI_BULK_UPLOAD_EXPLAINED.md`)
- [ ] **Document verification**: Occasional false negatives/positives in Vision AI extraction
- [ ] **Real-time updates**: WebSocket disconnects under high load
- [ ] **Admin analytics**: Funnel data sometimes lags behind real-time
- [ ] **Quest completion**: Rare race condition if two quests completed simultaneously
- [ ] **Error logging**: Not all backend errors are logged with request IDs

---

## 🧪 Testing & Validation

- [ ] Run all property-based tests (69 total, 100 iterations each)
- [ ] End-to-end testing: student onboarding, admin, mentor, social flows
- [ ] Load testing: 500 concurrent users, document upload concurrency
- [ ] Document any edge cases discovered

---

## 📝 Notes for Collaborators

- Tasks marked with `*` in the main spec are optional property-based tests (skip for MVP)
- Focus on tasks 1–18 for hackathon/MVP; 19+ are advanced
- Frontend UI is **already built** – backend & API integration is the main focus
- Maintain minimal, futuristic UI style (neumorphism, gradients, clean spacing)
- If you pick up a task, update this file and the main spec

---

**Let’s keep this file updated as we progress!**
