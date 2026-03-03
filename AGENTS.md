# AGENTS.md - Personal Book Manager

This file provides guidance for AI agents working on the Personal Book Manager project. All agents must follow these guidelines strictly.

## Project Overview

The Personal Book Manager is a full-stack MERN application (MongoDB, Express, React/Next.js, Node.js) built with Next.js for the frontend and API routes. It allows users to authenticate securely, manage a personal book collection with tags and reading status, and view insights on a dashboard.

**Stack**: Next.js (App Router), MongoDB, JWT Authentication, Tailwind CSS (optional).
**Deadline**: 3 days (6-8 hours of focused work).
**Requirement**: Use only official documentation. No AI code generators (ChatGPT, Copilot, etc.) allowed.

---

## 1. Build, Lint, and Test Commands

All commands use **npm** as the package manager. Run from the project root.

### 1.1 Installation

```bash
npm install
```

### 1.2 Development

```bash
npm run dev          # Start development server (http://localhost:3000)
npm run build        # Build for production
npm run start        # Start production server
```

### 1.3 Linting and Formatting

```bash
npm run lint         # Run ESLint
npm run lint:fix     # Run ESLint with auto-fix
npm run format       # Run Prettier (if configured)
```

### 1.4 Testing

This project uses **Jest** with React Testing Library. Add tests in `__tests__` or `*.test.tsx` files.

```bash
npm test             # Run all tests
npm test -- --watch  # Run tests in watch mode
npm test -- --coverage  # Run tests with coverage report
```

#### Running a Single Test

```bash
# Run a specific test file
npm test -- auth.test.ts

# Run tests matching a name pattern
npm test -- --testNamePattern="login"

# Run a specific test in a specific file
npm test -- bookController.test.ts --testNamePattern="should add a book"
```

---

## 2. Code Style Guidelines

Agents must write clean, modular, and maintainable code. Follow these conventions strictly.

### 2.1 General Principles

- **Simplicity over complexity** — The assignment emphasizes clarity. Write code that is easy to understand at first glance.
- **Modularity** — Separate concerns into distinct files and folders. Avoid large monolithic files.
- **No magic** — Do not use hidden global state or undocumented conventions.
- **Self-documenting code** — Use descriptive names for variables, functions, and files.

### 2.2 File and Folder Structure

```
personal-book-manager/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth routes (login, register)
│   ├── dashboard/         # Protected dashboard
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   └── books/         # Book CRUD endpoints
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable UI components
│   ├── BookCard.tsx
│   ├── BookForm.tsx
│   └── Navbar.tsx
├── lib/                    # Utilities and configurations
│   ├── db.ts              # MongoDB connection
│   ├── auth.ts           # JWT utilities
│   └── models/           # Mongoose models
├── middleware.ts         # Next.js middleware for auth
├── types/                 # TypeScript type definitions
├── .env.local             # Local environment variables
├── .env.example           # Example environment variables
└── package.json
```

### 2.3 Imports

- Use **absolute imports** when importing from `app`, `components`, `lib`, or `types`.
- Use **relative imports** for sibling files within the same module.
- Group imports in the following order: external libraries, internal modules, types, and styles.

```typescript
// External libraries
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import mongoose from 'mongoose';

// Internal modules
import BookCard from '@/components/BookCard';
import { connectDB } from '@/lib/db';
import { Book } from '@/types';
```

### 2.4 Naming Conventions

| Element | Convention | Example |
|---------|------------|---------|
| Files (components) | PascalCase | `BookCard.tsx`, `Navbar.tsx` |
| Files (utilities) | camelCase | `auth.ts`, `db.ts` |
| Functions | camelCase | `getBooks()`, `addBook()` |
| Variables | camelCase | `currentUser`, `bookList` |
| Constants | UPPER_SNAKE_CASE | `MAX_BOOKS_PER_USER` |
| React Components | PascalCase | `function BookList() {}` |
| Database Models | PascalCase | `User`, `Book` |
| Routes | kebab-case | `/api/books`, `/dashboard` |

### 2.5 TypeScript Guidelines

- Always define types for API responses, function parameters, and component props.
- Avoid `any`. Use `unknown` when the type is truly uncertain, then narrow it.
- Use interfaces for objects and types for unions or aliases.

```typescript
// Good
interface Book {
  _id: string;
  title: string;
  author: string;
  tags: string[];
  status: 'want_to_read' | 'reading' | 'completed';
  userId: string;
  createdAt: Date;
}

// Good
type BookStatus = 'want_to_read' | 'reading' | 'completed';

// Avoid
const book: any = getBook();
```

### 2.6 Error Handling

- Use proper HTTP status codes (200 for success, 201 for created, 400 for bad request, 401 for unauthorized, 404 for not found, 500 for server errors).
- Return consistent error responses from API routes.

```typescript
// API route error response
return Response.json(
  { error: 'Book not found' },
  { status: 404 }
);
```

- Wrap async route handlers in try-catch blocks and return 500 on unexpected errors.
- Validate all user inputs using Zod or manual validation.

### 2.7 Authentication (JWT)

- Store JWT in **HTTP-only cookies**, never in localStorage.
- Use short-lived access tokens (15 minutes) and longer refresh tokens (7 days).
- Verify tokens in both middleware and API routes (defense in depth).
- Hash passwords with bcryptjs before storing.

```typescript
// Password hashing
import bcrypt from 'bcryptjs';
const hashedPassword = await bcrypt.hash(password, 12);
```

- Sign tokens with environment variable `JWT_SECRET`.

### 2.8 Database (MongoDB/Mongoose)

- Define Mongoose schemas with TypeScript interfaces.
- Use meaningful field names matching the domain.
- Index frequently queried fields (e.g., `userId`, `status`).

```typescript
const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  tags: [{ type: String }],
  status: { 
    type: String, 
    enum: ['want_to_read', 'reading', 'completed'],
    default: 'want_to_read'
  },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

bookSchema.index({ userId: 1, status: 1 });
```

---

## 3. Testing Guidelines

Write tests for critical paths. Prioritize unit tests for utilities and integration tests for API routes.

### 3.1 Test File Location

- Unit tests: `__tests__/unit/` or alongside source files as `*.test.ts`.
- Integration tests: `__tests__/integration/` or `tests/`.

### 3.2 Testing API Routes

```typescript
// Example: testing an API route
import { POST } from '@/app/api/books/route';
import { GET } from '@/app/api/books/route';

describe('Books API', () => {
  it('should create a new book', async () => {
    const request = new Request('http://localhost:3000/api/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        tags: ['classic'],
        status: 'completed'
      })
    });
    
    const response = await POST(request);
    expect(response.status).toBe(201);
  });
});
```

### 3.3 Running Tests

See Section 1.4 for single-test execution commands.

---

## 4. Environment Variables

Never commit secrets. Use `.env.local` for local development and `.env.example` for templates.

### Required Variables

```
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/books
JWT_SECRET=your-super-secret-key
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

---

## 5. Git and Commit Conventions

### 5.1 Commit Messages

Use clear, descriptive commit messages. Start with a verb.

```
feat: add user registration endpoint
feat: implement book CRUD operations
fix: resolve JWT token expiration issue
style: adjust navbar layout
refactor: extract auth logic to middleware
```

### 5.2 Branch Naming

```
feature/authentication
feature/book-collection
bugfix/login-redirect
```

### 5.3 Pull Requests

- Keep PRs small and focused.
- Include a clear description of changes.
- Link to related issues if applicable.

---

## 6. Security Notes

- Sanitize all user inputs to prevent injection attacks.
- Use parameterized queries or Mongoose built-in protection.
- Enable CORS only for trusted domains in API routes.
- Keep dependencies updated to patch vulnerabilities.

---

## 7. Important Reminders

1. **No AI assistants** — Do not use ChatGPT, Copilot, or similar tools to generate code. Write all code yourself.
2. **Use official docs** — Reference React.dev, MongoDB docs, and Next.js docs for patterns.
3. **Focus on quality** — The evaluation criteria emphasize clean code, correct auth flow, and thoughtful database design.
4. **Deploy to Vercel** — Set up deployment with MongoDB Atlas for the live URL.

---

## 8. Useful Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Node.js Driver](https://www.mongodb.com/docs/drivers/node/current/)
- [Mongoose Documentation](https://mongoosejs.com/docs/)
- [JWT.io](https://jwt.io/introduction)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)

---

*Last updated: March 2026*
