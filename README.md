<div align="center">
  <img src="https://placehold.co/1200x300/0f172a/6366f1.png?text=P.A.L.+|+Navigate+Campus+Life+on+Autopilot&font=inter" alt="P.A.L. Banner" />
  <br />
  <br />
  <p><b>Your AI Co-Pilot for the College Experience.</b></p>
  <p>
    <a href="https://github.com/yourusername/pal-platform/stargazers"><img src="https://img.shields.io/github/stars/yourusername/pal-platform?style=for-the-badge&color=6366f1" alt="Stars" /></a>
    <a href="https://github.com/yourusername/pal-platform/network/members"><img src="https://img.shields.io/github/forks/yourusername/pal-platform?style=for-the-badge&color=6366f1" alt="Forks" /></a>
    <a href="https://github.com/yourusername/pal-platform/issues"><img src="https://img.shields.io/github/issues/yourusername/pal-platform?style=for-the-badge&color=6366f1" alt="Issues" /></a>
    <a href="https://pal-platform.demo.com"><img src="https://img.shields.io/badge/Live_Demo-Online-6366f1?style=for-the-badge" alt="Live Demo" /></a>
  </p>
</div>

---

## 🎯 The Problem
College onboarding is chaotic. Freshmen face overwhelming information from PDFs and emails, tight deadlines, and anxiety about document verification. Administrators simultaneously struggle with manual document checks, repetitive queries, and poor visibility into student progress. The result? High stress and operational inefficiency.

## 💡 Our Solution
**P.A.L. (Personal Assistant for Life on Campus)** is an AI-powered platform that transforms the onboarding experience into a seamless, automated journey for both students and administration.

## ✨ Key Features
- **🤖 RAG-Powered AI Chat**: Instant, 24/7 answers to campus queries based directly on the institutional knowledge base.
- **📸 Smart-Scan Documents**: Upload IDs and marksheets for instant AI-based validation and discrepancy flagging.
- **📊 Lifecycle Dashboard**: Track onboarding progress from registration to fee payment and hostel allotment in real-time.
- **🤝 Find My Tribe**: AI-driven social matching to help freshmen connect with peers based on shared interests and hobbies.

## 🛠 Tech Stack

| Category | Technologies |
| --- | --- |
| **Frontend** | Next.js 15 (App Router), TypeScript, Tailwind CSS, Radix UI |
| **Backend** | Node.js, Express.js, TypeScript |
| **Database & Auth** | PostgreSQL (Supabase), Drizzle ORM |
| **AI & ML** | Google Gemini 1.5 Pro, LangChain, ChromaDB (Vector Search) |
| **Infrastructure**| Vercel, Railway, Redis Cloud |

## 📸 Screenshots

<div align="center">
  <img src="https://placehold.co/800x450/0f172a/6366f1.png?text=Student+Dashboard+View&font=inter" alt="Dashboard Screenshot" width="48%" />
  &nbsp;
  <img src="https://placehold.co/800x450/0f172a/6366f1.png?text=AI+RAG+Chat+Interface&font=inter" alt="Chat Screenshot" width="48%" />
</div>

## 🚀 Local Setup Instructions

### 1. Prerequisites
- Node.js (v18+)
- PostgreSQL (or Supabase local instance)
- Redis Server
- Python 3.9+ (For ChromaDB)

### 2. Clone the Repository
```bash
git clone https://github.com/yourusername/pal-platform.git
cd pal-platform
```

### 3. Install Dependencies
```bash
# Frontend
npm install

# Backend
cd backend && npm install
```

### 4. Database Setup
```bash
cd backend
npm run db:migrate
npm run db:seed
```

### 5. Run the Application
Start the frontend and backend servers concurrently from the root directory:
```bash
npm run dev:all
```
- **Frontend**: `http://localhost:3000`
- **Backend API**: `http://localhost:3002`

## 🔐 Environment Variables

You will need to create `.env.local` for the frontend and `.env` for the backend. Below are the required variables. Reference the included `.env.example` file for a complete list.

**Frontend (`.env.local`)**
```env
NEXT_PUBLIC_API_URL="http://localhost:3002/api/v1"
UPLOADTHING_TOKEN="your_uploadthing_token"
UPLOADTHING_SECRET="your_uploadthing_secret"
UPLOADTHING_APP_ID="your_uploadthing_app_id"
```

**Backend (`backend/.env`)**
```env
PORT=3002
NODE_ENV="development"
SUPABASE_URL="your_supabase_url"
DATABASE_URL="postgresql://user:pass@host:5432/db"
GOOGLE_API_KEY="your_gemini_api_key"
REDIS_URL="redis://localhost:6379"
CHROMA_HOST="localhost"
CHROMA_PORT="8000"
JWT_SECRET="your_jwt_secret"
```

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
