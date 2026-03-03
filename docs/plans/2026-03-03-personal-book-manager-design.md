# Design: Personal Book Manager

**Date**: 2026-03-03  
**Status**: Approved

## 1. Overview

Build a full-stack Personal Book Manager using MERN stack with Next.js App Router. Users can sign up, log in, and manage a personal book collection with tags and reading status.

## 2. Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14+ (App Router) |
| Styling | Tailwind CSS |
| Backend | Next.js API Routes |
| Database | MongoDB Atlas |
| Auth | JWT (HTTP-only cookies) |

## 3. Architecture

**Monolithic Next.js App** — Single application containing both frontend and API. Simpler deployment, unified codebase.

### Folder Structure

```
personal-book-manager/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth routes group
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── dashboard/         # Protected dashboard
│   │   └── page.tsx
│   ├── api/              # API routes
│   │   ├── auth/         # Auth endpoints
│   │   │   ├── register/route.ts
│   │   │   ├── login/route.ts
│   │   │   └── logout/route.ts
│   │   └── books/        # Book CRUD
│   │       ├── route.ts
│   │       └── [id]/route.ts
│   ├── layout.tsx        # Root layout
│   └── page.tsx         # Landing page
├── components/           # Reusable UI
│   ├── Navbar.tsx
│   ├── BookCard.tsx
│   ├── BookForm.tsx
│   └── Button.tsx
├── lib/                  # Utilities
│   ├── db.ts            # MongoDB connection
│   ├── auth.ts          # JWT utilities
│   └── models/          # Mongoose models
│       ├── User.ts
│       └── Book.ts
├── middleware.ts        # Auth protection
├── types/               # TypeScript types
└── .env.local          # Environment variables
```

## 4. Database Schema

### User Model

```typescript
{
  _id: ObjectId,
  name: string,
  email: string (unique),
  password: string (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Book Model

```typescript
{
  _id: ObjectId,
  title: string,
  author: string,
  tags: string[],
  status: 'want_to_read' | 'reading' | 'completed',
  userId: ObjectId (ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**: `userId`, `userId + status`

## 5. API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create new user |
| POST | `/api/auth/login` | Authenticate user |
| POST | `/api/auth/logout` | Clear auth cookie |
| GET | `/api/books` | Get user's books |
| POST | `/api/books` | Create new book |
| PUT | `/api/books/[id]` | Update book |
| DELETE | `/api/books/[id]` | Delete book |

## 6. Authentication Flow

1. User submits credentials to `/api/auth/register` or `/api/auth/login`
2. Server validates, creates JWT access token
3. JWT stored in **HTTP-only cookie** (not localStorage)
4. Middleware protects `/dashboard` routes
5. API routes verify token for data access
6. Defense in depth: verify in both middleware AND API

## 7. Security Requirements

- Passwords hashed with bcrypt (12 rounds)
- JWT secrets from environment variables
- HTTP-only cookies for token storage
- Input validation on all endpoints
- CORS restricted to known origins
- No sensitive data in logs

## 8. UI/UX

- Landing page with call-to-action
- Login/Register forms with validation
- Dashboard showing:
  - Total books count
  - Filter by status (tabs)
  - Filter by tag
  - Book list with edit/delete
  - Add book form (modal or inline)
- Responsive design with Tailwind

## 9. Deployment

- **Platform**: Vercel
- **Database**: MongoDB Atlas
- **Environment**: Production-ready .env setup
