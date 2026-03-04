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

### AI Book Assistant (Temporarily Disabled)
- Floating chat button (bottom-right)
- Powered by Gemini with RAG
- Uses your actual book collection as context
- Suggested prompts: recommendations, reading analysis, tag suggestions
- **Status**: Code exists but is commented out in dashboard pending Gemini API fix

### Analytics Dashboard
- Books completed per month (bar chart)
- Tag/genre distribution (donut chart)
- Yearly reading goal (progress ring)
- Rating distribution (bar chart)
- Appears when you have 2+ books

## Performance Optimizations
- `BookCard` wrapped in `React.memo` — prevents unnecessary re-renders
- Dashboard stats computed with `useMemo`
- All dashboard handlers wrapped in `useCallback`
- API routes use `.lean()` and `.select()` for lightweight MongoDB queries
- MongoDB indexes on `userId`, `userId+status`, `userId+tags`
- Connection pooling via global mongoose cache

## Project Structure

```
app/
├── api/
│   ├── ai/chat/          # Gemini AI endpoint (disabled)
│   ├── auth/             # Login, register, logout
│   └── books/            # CRUD + Google Books search
├── dashboard/            # Main dashboard page
└── (auth)/               # Login & register pages

components/
├── AIChatPanel.tsx       # Floating AI chat (disabled)
├── AnalyticsDashboard.tsx # Charts & analytics
├── BookCard.tsx           # Book display card (React.memo)
├── BookForm.tsx           # Add/edit book form
├── Navbar.tsx             # Navigation bar
└── ThemeToggle.tsx        # Dark mode toggle

lib/
├── api-utils.ts          # Centralized API error handling
├── google-books.ts       # Google Books API helper
├── models/               # Mongoose models (Book, User)
├── validations.ts        # Zod schemas
├── auth.ts               # JWT helpers (jose)
└── db.ts                 # MongoDB connection (pooled)
```
