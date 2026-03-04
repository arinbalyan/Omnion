# GEMINI.md — Omnion Personal Book Manager

## Quick Start

```bash
npm install
cp .env.example .env.local   # Fill in your values
npm run dev                   # http://localhost:3000
```

## Environment Setup

Copy `.env.example` to `.env.local` and fill in:

| Variable | Where to get it |
|----------|----------------|
| `MONGODB_URI` | [MongoDB Atlas](https://cloud.mongodb.com) → Connect → Drivers |
| `JWT_SECRET` | Any random 32+ character string |
| `NEXT_PUBLIC_API_URL` | `http://localhost:3000/api` |
| `GOOGLE_BOOKS_API_KEY` | [Google Cloud Console](https://console.cloud.google.com/apis/credentials) (enable Books API) |
| `GEMINI_API_KEY` | [Google AI Studio](https://aistudio.google.com/apikey) |

## Features

### Google Books Integration
- Search books when adding to your library → auto-fills title, author, cover, description, page count
- Book covers display on cards

### Ratings & Reviews
- 5-star clickable rating on each book
- Personal review/notes field
- Stars display on book cards

### Dark Mode
- 🌙/☀️ toggle in navbar
- Persists in localStorage
- Respects system preference on first visit

### AI Book Assistant
- Floating chat button (bottom-right)
- Powered by Gemini 1.5 Flash with RAG
- Uses your actual book collection as context
- Suggested prompts: recommendations, reading analysis, tag suggestions

### Analytics Dashboard
- Books completed per month (bar chart)
- Tag/genre distribution (donut chart)
- Yearly reading goal (progress ring)
- Rating distribution (bar chart)
- Appears when you have 2+ books

## Project Structure

```
app/
├── api/
│   ├── ai/chat/          # Gemini AI endpoint
│   ├── auth/             # Login, register, logout
│   └── books/            # CRUD + Google Books search
├── dashboard/            # Main dashboard page
└── (auth)/               # Login & register pages

components/
├── AIChatPanel.tsx       # Floating AI chat
├── AnalyticsDashboard.tsx # Charts & analytics
├── BookCard.tsx           # Book display card
├── BookForm.tsx           # Add/edit book form
├── Navbar.tsx             # Navigation bar
└── ThemeToggle.tsx        # Dark mode toggle

lib/
├── google-books.ts       # Google Books API helper
├── models/               # Mongoose models
├── validations.ts        # Zod schemas
├── auth.ts               # JWT helpers
└── db.ts                 # MongoDB connection
```
