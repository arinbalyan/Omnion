# Personal Book Manager Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a full-stack Personal Book Manager with Next.js App Router, MongoDB, JWT auth, and Tailwind CSS.

**Architecture:** Monolithic Next.js app with API routes. JWT in HTTP-only cookies. MongoDB Atlas for database.

**Tech Stack:** Next.js 14+, Tailwind CSS, MongoDB (Mongoose), JWT (jsonwebtoken + bcryptjs)

---

## Phase 1: Project Setup

### Task 1: Initialize Next.js Project

**Files:**
- Create: `package.json`
- Create: `next.config.js`
- Create: `tsconfig.json`
- Create: `tailwind.config.ts`
- Create: `postcss.config.js`

**Step 1: Create package.json**

```bash
npm init -y
npm install next@latest react@latest react-dom@latest
npm install -D typescript @types/react @types/node @types/react-dom tailwindcss postcss autoprefixer eslint eslint-config-next
npm install mongoose bcryptjs jsonwebtoken jose
npm install -D @types/mongoose @types/bcryptjs @types/jsonwebtoken
```

**Step 2: Create next.config.js**

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

module.exports = nextConfig;
```

**Step 3: Create tsconfig.json**

```bash
npx tsc --init --jsx preserve --module esnext --moduleResolution bundler --target esnext --lib esnext --allowJs --noEmit --strict --skipLibCheck
```

**Step 4: Create tailwind.config.ts**

```typescript
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
```

**Step 5: Create postcss.config.js**

```javascript
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

**Step 6: Commit**

```bash
git add package.json package-lock.json next.config.js tsconfig.json tailwind.config.ts postcss.config.js
git commit -m "chore: initialize Next.js project with TypeScript and Tailwind"
```

---

### Task 2: Create Environment Configuration

**Files:**
- Create: `.env.example`
- Create: `.env.local`
- Modify: `.gitignore`

**Step 1: Create .env.example**

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/books
JWT_SECRET=your-super-secret-key-at-least-32-chars
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

**Step 2: Create .env.local**

```
MONGODB_URI=your-mongodb-atlas-connection-string
JWT_SECRET=dev-secret-key-change-in-production
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

**Step 3: Update .gitignore**

```
# Environment
.env.local
.env*.local

# Next.js
.next/
out/

# Dependencies
node_modules/

# Debug
npm-debug.log*

# IDE
.idea/
.vscode/
```

**Step 4: Commit**

```bash
git add .env.example .gitignore
git commit -m "chore: add environment configuration files"
```

---

## Phase 2: Database & Models

### Task 3: MongoDB Connection

**Files:**
- Create: `lib/db.ts`

**Step 1: Write the code**

```typescript
import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable');
}

interface Cached {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var mongoose: Cached | undefined;
}

const cached: Cached = global.mongoose || { conn: null, promise: null };

if (!global.mongoose) {
  global.mongoose = cached;
}

async function connectDB(): Promise<typeof mongoose> {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      return mongoose;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default connectDB;
```

**Step 2: Commit**

```bash
git add lib/db.ts
git commit -m "feat: add MongoDB connection utility"
```

---

### Task 4: User Model

**Files:**
- Create: `lib/models/User.ts`
- Create: `types/user.ts`

**Step 1: Create types/user.ts**

```typescript
import mongoose from 'mongoose';

export interface IUser {
  _id: mongoose.Types.ObjectId;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IUserDocument extends IUser, mongoose.Document {
  _id: mongoose.Types.ObjectId;
}

export interface IUserModel extends mongoose.Model<IUserDocument> {
  findByEmail(email: string): Promise<IUserDocument | null>;
}
```

**Step 2: Create lib/models/User.ts**

```typescript
import mongoose, { Schema, Document, Model } from 'mongoose';
import { IUserDocument } from '@/types/user';

const userSchema = new Schema<IUserDocument>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false,
    },
  },
  {
    timestamps: true,
  }
);

userSchema.index({ email: 1 });

const User = (mongoose.models.User as Model<IUserDocument>) || 
  mongoose.model<IUserDocument>('User', userSchema);

export default User;
```

**Step 3: Commit**

```bash
git add types/user.ts lib/models/User.ts
git commit -m "feat: add User model with Mongoose schema"
```

---

### Task 5: Book Model

**Files:**
- Create: `lib/models/Book.ts`
- Create: `types/book.ts`

**Step 1: Create types/book.ts**

```typescript
import mongoose from 'mongoose';

export type BookStatus = 'want_to_read' | 'reading' | 'completed';

export interface IBook {
  _id: mongoose.Types.ObjectId;
  title: string;
  author: string;
  tags: string[];
  status: BookStatus;
  userId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export interface IBookDocument extends IBook, mongoose.Document {
  _id: mongoose.Types.ObjectId;
}

export interface IBookModel extends mongoose.Model<IBookDocument> {
  findByUser(userId: string): Promise<IBookDocument[]>;
}
```

**Step 2: Create lib/models/Book.ts**

```typescript
import mongoose, { Schema, Document, Model } from 'mongoose';
import { IBookDocument, BookStatus } from '@/types/book';

const bookSchema = new Schema<IBookDocument>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    author: {
      type: String,
      required: [true, 'Author is required'],
      trim: true,
      maxlength: [100, 'Author cannot exceed 100 characters'],
    },
    tags: {
      type: [String],
      default: [],
      validate: {
        validator: (tags: string[]) => tags.every((tag) => tag.length <= 30),
        message: 'Each tag must be 30 characters or less',
      },
    },
    status: {
      type: String,
      enum: ['want_to_read', 'reading', 'completed'] as BookStatus[],
      default: 'want_to_read',
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
  },
  {
    timestamps: true,
  }
);

bookSchema.index({ userId: 1 });
bookSchema.index({ userId: 1, status: 1 });
bookSchema.index({ userId: 1, tags: 1 });

const Book = (mongoose.models.Book as Model<IBookDocument>) ||
  mongoose.model<IBookDocument>('Book', bookSchema);

export default Book;
```

**Step 3: Commit**

```bash
git add types/book.ts lib/models/Book.ts
git commit -m "feat: add Book model with Mongoose schema"
```

---

## Phase 3: Authentication

### Task 6: JWT Utilities

**Files:**
- Create: `lib/auth.ts`

**Step 1: Write JWT utilities**

```typescript
import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET!);
const COOKIE_NAME = 'auth-token';

export interface JWTPayload {
  userId: string;
  email: string;
}

export async function createToken(payload: JWTPayload): Promise<string> {
  return new SignJWT({ userId: payload.userId, email: payload.email })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(JWT_SECRET);
}

export async function verifyToken(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as unknown as JWTPayload;
  } catch {
    return null;
  }
}

export async function getAuthFromCookie(): Promise<JWTPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}

export function createAuthResponse(data: unknown, status = 200): NextResponse {
  const response = NextResponse.json(data, { status });
  return response;
}

export function setAuthCookie(token: string): NextResponse {
  const response = NextResponse.json({ success: true });
  response.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  });
  return response;
}

export function clearAuthCookie(): NextResponse {
  const response = NextResponse.json({ success: true });
  response.cookies.delete(COOKIE_NAME);
  return response;
}

export { COOKIE_NAME };
```

**Step 2: Commit**

```bash
git add lib/auth.ts
git commit -m "feat: add JWT authentication utilities"
```

---

### Task 7: Register API

**Files:**
- Create: `app/api/auth/register/route.ts`

**Step 1: Write the API route**

```typescript
import { NextRequest } from 'next/server';
import bcrypt from 'bcryptjs';
import connectDB from '@/lib/db';
import User from '@/lib/models/User';
import { createToken, setAuthCookie, createAuthResponse } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json();

    // Validation
    if (!name || !email || !password) {
      return createAuthResponse(
        { error: 'Name, email, and password are required' },
        400
      );
    }

    if (password.length < 6) {
      return createAuthResponse(
        { error: 'Password must be at least 6 characters' },
        400
      );
    }

    await connectDB();

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return createAuthResponse(
        { error: 'Email already registered' },
        400
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // Create token
    const token = await createToken({
      userId: user._id.toString(),
      email: user.email,
    });

    return setAuthCookie(token);
  } catch (error) {
    console.error('Register error:', error);
    return createAuthResponse(
      { error: 'Internal server error' },
      500
    );
  }
}
```

**Step 2: Commit**

```bash
git add app/api/auth/register/route.ts
git commit -m "feat: add user registration API endpoint"
```

---

### Task 8: Login API

**Files:**
- Create: `app/api/auth/login/route.ts`

**Step 1: Write the API route**

```typescript
import bcrypt from 'bcryptjs';
import connectDB from '@/lib/db';
import User from '@/lib/models/User';
import { createToken, setAuthCookie, createAuthResponse } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // Validation
    if (!email || !password) {
      return createAuthResponse(
        { error: 'Email and password are required' },
        400
      );
    }

    await connectDB();

    // Find user
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return createAuthResponse(
        { error: 'Invalid email or password' },
        401
      );
    }

    // Check password
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return createAuthResponse(
        { error: 'Invalid email or password' },
        401
      );
    }

    // Create token
    const token = await createToken({
      userId: user._id.toString(),
      email: user.email,
    });

    return setAuthCookie(token);
  } catch (error) {
    console.error('Login error:', error);
    return createAuthResponse(
      { error: 'Internal server error' },
      500
    );
  }
}
```

**Step 2: Commit**

```bash
git add app/api/auth/login/route.ts
git commit -m "feat: add user login API endpoint"
```

---

### Task 9: Logout API

**Files:**
- Create: `app/api/auth/logout/route.ts`

**Step 1: Write the API route**

```typescript
import { clearAuthCookie, createAuthResponse } from '@/lib/auth';

export async function POST() {
  try {
    return clearAuthCookie();
  } catch (error) {
    console.error('Logout error:', error);
    return createAuthResponse(
      { error: 'Internal server error' },
      500
    );
  }
}
```

**Step 2: Commit**

```bash
git add app/api/auth/logout/route.ts
git commit -m "feat: add logout API endpoint"
```

---

### Task 10: Auth Middleware

**Files:**
- Create: `middleware.ts`

**Step 1: Write middleware**

```typescript
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken, COOKIE_NAME } from '@/lib/auth';

const protectedRoutes = ['/dashboard'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check for auth cookie
  const token = request.cookies.get(COOKIE_NAME)?.value;

  // If no token and trying to access protected route
  if (!token && protectedRoutes.some(route => pathname.startsWith(route))) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // If token and trying to access auth pages
  if (token && ['/login', '/register'].some(route => pathname === route)) {
    // Verify token is valid
    const payload = await verifyToken(token);
    if (payload) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/login', '/register'],
};
```

**Step 2: Commit**

```bash
git add middleware.ts
git commit -m "feat: add authentication middleware for route protection"
```

---

## Phase 4: Book CRUD

### Task 11: Get Books API

**Files:**
- Create: `app/api/books/route.ts`

**Step 1: Write GET endpoint**

```typescript
import { NextRequest } from 'next/server';
import connectDB from '@/lib/db';
import Book from '@/lib/models/Book';
import { getAuthFromCookie, createAuthResponse } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const user = await getAuthFromCookie();
    if (!user) {
      return createAuthResponse({ error: 'Unauthorized' }, 401);
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const tag = searchParams.get('tag');

    await connectDB();

    const query: Record<string, unknown> = { userId: user.userId };

    if (status) {
      query.status = status;
    }

    if (tag) {
      query.tags = tag;
    }

    const books = await Book.find(query).sort({ createdAt: -1 });

    return createAuthResponse({ books });
  } catch (error) {
    console.error('Get books error:', error);
    return createAuthResponse({ error: 'Internal server error' }, 500);
  }
}
```

**Step 2: Write POST endpoint**

```typescript
export async function POST(request: NextRequest) {
  try {
    const user = await getAuthFromCookie();
    if (!user) {
      return createAuthResponse({ error: 'Unauthorized' }, 401);
    }

    const { title, author, tags, status } = await request.json();

    // Validation
    if (!title || !author) {
      return createAuthResponse(
        { error: 'Title and author are required' },
        400
      );
    }

    await connectDB();

    const book = await Book.create({
      title,
      author,
      tags: tags || [],
      status: status || 'want_to_read',
      userId: user.userId,
    });

    return createAuthResponse({ book }, 201);
  } catch (error) {
    console.error('Create book error:', error);
    return createAuthResponse({ error: 'Internal server error' }, 500);
  }
}
```

**Step 3: Commit**

```bash
git add app/api/books/route.ts
git commit -m "feat: add books GET and POST API endpoints"
```

---

### Task 12: Update/Delete Book API

**Files:**
- Create: `app/api/books/[id]/route.ts`

**Step 1: Write PUT endpoint**

```typescript
import { NextRequest } from 'next/server';
import connectDB from '@/lib/db';
import Book from '@/lib/models/Book';
import { getAuthFromCookie, createAuthResponse } from '@/lib/auth';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getAuthFromCookie();
    if (!user) {
      return createAuthResponse({ error: 'Unauthorized' }, 401);
    }

    const { id } = await params;
    const body = await request.json();

    await connectDB();

    const book = await Book.findOneAndUpdate(
      { _id: id, userId: user.userId },
      body,
      { new: true }
    );

    if (!book) {
      return createAuthResponse({ error: 'Book not found' }, 404);
    }

    return createAuthResponse({ book });
  } catch (error) {
    console.error('Update book error:', error);
    return createAuthResponse({ error: 'Internal server error' }, 500);
  }
}
```

**Step 2: Write DELETE endpoint**

```typescript
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getAuthFromCookie();
    if (!user) {
      return createAuthResponse({ error: 'Unauthorized' }, 401);
    }

    const { id } = await params;

    await connectDB();

    const book = await Book.findOneAndDelete({ _id: id, userId: user.userId });

    if (!book) {
      return createAuthResponse({ error: 'Book not found' }, 404);
    }

    return createAuthResponse({ success: true });
  } catch (error) {
    console.error('Delete book error:', error);
    return createAuthResponse({ error: 'Internal server error' }, 500);
  }
}
```

**Step 3: Commit**

```bash
git add app/api/books/[id]/route.ts
git commit -m "feat: add books PUT and DELETE API endpoints"
```

---

## Phase 5: Frontend Pages

### Task 13: Root Layout & Global Styles

**Files:**
- Create: `app/globals.css`
- Create: `app/layout.tsx`

**Step 1: Create app/globals.css**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --foreground: #171717;
  --background: #ffffff;
}

@media (prefers-color-scheme: dark) {
  :root {
    --foreground: #ededed;
    --background: #0a0a0a;
  }
}

body {
  color: var(--foreground);
  background: var(--background);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
    Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}
```

**Step 2: Create app/layout.tsx**

```typescript
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Personal Book Manager',
  description: 'Manage your book collection',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">{children}</body>
    </html>
  );
}
```

**Step 3: Commit**

```bash
git add app/globals.css app/layout.tsx
git commit -m "feat: add global styles and root layout"
```

---

### Task 14: Landing Page

**Files:**
- Create: `app/page.tsx`

**Step 1: Write landing page**

```typescript
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="max-w-md text-center">
        <h1 className="mb-4 text-4xl font-bold">Personal Book Manager</h1>
        <p className="mb-8 text-lg text-gray-600">
          Track your reading journey. Organize your books. Discover your favorite authors.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/login"
            className="rounded-lg bg-blue-600 px-6 py-3 text-white font-medium hover:bg-blue-700 transition"
          >
            Log In
          </Link>
          <Link
            href="/register"
            className="rounded-lg border border-gray-300 px-6 py-3 font-medium hover:bg-gray-100 transition"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </main>
  );
}
```

**Step 2: Commit**

```bash
git add app/page.tsx
git commit -m "feat: add landing page"
```

---

### Task 15: Login Page

**Files:**
- Create: `app/(auth)/login/page.tsx`
- Create: `components/AuthForm.tsx` (reusable)

**Step 1: Create components/AuthForm.tsx**

```typescript
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface AuthFormProps {
  mode: 'login' | 'register';
}

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Something went wrong');
        return;
      }

      router.push('/dashboard');
      router.refresh();
    } catch {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
        <h1 className="mb-6 text-2xl font-bold text-center">
          {mode === 'login' ? 'Welcome Back' : 'Create Account'}
        </h1>

        {error && (
          <div className="mb-4 rounded bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                required
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              required
              minLength={6}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-blue-600 py-2 text-white font-medium hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Loading...' : mode === 'login' ? 'Log In' : 'Sign Up'}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <Link
            href={mode === 'login' ? '/register' : '/login'}
            className="text-blue-600 hover:underline"
          >
            {mode === 'login' ? 'Sign Up' : 'Log In'}
          </Link>
        </p>
      </div>
    </div>
  );
}
```

**Step 2: Create login page**

```typescript
import AuthForm from '@/components/AuthForm';

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
```

**Step 3: Commit**

```bash
git add components/AuthForm.tsx app/\(auth\)/login/page.tsx
git commit -m "feat: add login page and reusable auth form"
```

---

### Task 16: Register Page

**Files:**
- Create: `app/(auth)/register/page.tsx`

**Step 1: Create register page**

```typescript
import AuthForm from '@/components/AuthForm';

export default function RegisterPage() {
  return <AuthForm mode="register" />;
}
```

**Step 2: Commit**

```bash
git add app/\(auth\)/register/page.tsx
git commit -m "feat: add register page"
```

---

### Task 17: Dashboard

**Files:**
- Create: `components/Navbar.tsx`
- Create: `components/BookCard.tsx`
- Create: `components/BookForm.tsx`
- Create: `app/dashboard/page.tsx`

**Step 1: Create Navbar component**

```typescript
'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Navbar() {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  };

  return (
    <nav className="bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/dashboard" className="text-xl font-bold text-gray-900">
            Book Manager
          </Link>
          <button
            onClick={handleLogout}
            className="text-sm text-gray-600 hover:text-gray-900"
          >
            Log Out
          </button>
        </div>
      </div>
    </nav>
  );
}
```

**Step 2: Create BookCard component**

```typescript
'use client';

import { IBook } from '@/types/book';

interface BookCardProps {
  book: IBook;
  onEdit: (book: IBook) => void;
  onDelete: (id: string) => void;
}

const statusLabels = {
  want_to_read: 'Want to Read',
  reading: 'Reading',
  completed: 'Completed',
};

const statusColors = {
  want_to_read: 'bg-gray-100 text-gray-800',
  reading: 'bg-blue-100 text-blue-800',
  completed: 'bg-green-100 text-green-800',
};

export default function BookCard({ book, onEdit, onDelete }: BookCardProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900">{book.title}</h3>
          <p className="text-sm text-gray-600">{book.author}</p>
        </div>
        <span
          className={`rounded-full px-2 py-1 text-xs font-medium ${
            statusColors[book.status]
          }`}
        >
          {statusLabels[book.status]}
        </span>
      </div>

      {book.tags.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {book.tags.map((tag) => (
            <span
              key={tag}
              className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-3 flex gap-2">
        <button
          onClick={() => onEdit(book)}
          className="text-sm text-blue-600 hover:underline"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(book._id.toString())}
          className="text-sm text-red-600 hover:underline"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
```

**Step 3: Create BookForm component**

```typescript
'use client';

import { useState, useEffect } from 'react';
import { IBook, BookStatus } from '@/types/book';

interface BookFormProps {
  book?: IBook | null;
  onSubmit: (data: { title: string; author: string; tags: string[]; status: BookStatus }) => void;
  onCancel: () => void;
}

export default function BookForm({ book, onSubmit, onCancel }: BookFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    tags: '',
    status: 'want_to_read' as BookStatus,
  });

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title,
        author: book.author,
        tags: book.tags.join(', '),
        status: book.status,
      });
    }
  }, [book]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      tags: formData.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-lg bg-white p-4 shadow-sm">
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Author</label>
        <input
          type="text"
          value={formData.author}
          onChange={(e) => setFormData({ ...formData, author: e.target.value })}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Tags (comma-separated)</label>
        <input
          type="text"
          value={formData.tags}
          onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
          placeholder="fiction, classic, must-read"
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Status</label>
        <select
          value={formData.status}
          onChange={(e) => setFormData({ ...formData, status: e.target.value as BookStatus })}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
        >
          <option value="want_to_read">Want to Read</option>
          <option value="reading">Reading</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          className="flex-1 rounded-md bg-blue-600 py-2 text-white hover:bg-blue-700"
        >
          {book ? 'Update' : 'Add'} Book
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-md border border-gray-300 px-4 py-2 hover:bg-gray-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
```

**Step 4: Create dashboard page**

```typescript
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import BookCard from '@/components/BookCard';
import BookForm from '@/components/BookForm';
import { IBook, BookStatus } from '@/types/book';

type FilterStatus = 'all' | BookStatus;

export default function DashboardPage() {
  const router = useRouter();
  const [books, setBooks] = useState<IBook[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState<IBook | null>(null);
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [filterTag, setFilterTag] = useState('');

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/books');
      if (!res.ok) {
        router.push('/login');
        return;
      }
      fetchBooks();
    } catch {
      router.push('/login');
    }
  };

  const fetchBooks = async () => {
    try {
      const params = new URLSearchParams();
      if (filterStatus !== 'all') params.set('status', filterStatus);
      if (filterTag) params.set('tag', filterTag);

      const res = await fetch(`/api/books?${params}`);
      const data = await res.json();
      setBooks(data.books || []);
    } catch (error) {
      console.error('Failed to fetch books:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [filterStatus, filterTag]);

  const handleSubmit = async (data: { title: string; author: string; tags: string[]; status: BookStatus }) => {
    try {
      const url = editingBook ? `/api/books/${editingBook._id}` : '/api/books';
      const method = editingBook ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setShowForm(false);
        setEditingBook(null);
        fetchBooks();
      }
    } catch (error) {
      console.error('Failed to save book:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this book?')) return;

    try {
      const res = await fetch(`/api/books/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchBooks();
      }
    } catch (error) {
      console.error('Failed to delete book:', error);
    }
  };

  const handleEdit = (book: IBook) => {
    setEditingBook(book);
    setShowForm(true);
  };

  const stats = {
    total: books.length,
    wantToRead: books.filter((b) => b.status === 'want_to_read').length,
    reading: books.filter((b) => b.status === 'reading').length,
    completed: books.filter((b) => b.status === 'completed').length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Stats */}
        <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-lg bg-white p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            <p className="text-sm text-gray-600">Total Books</p>
          </div>
          <div className="rounded-lg bg-white p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-gray-600">{stats.wantToRead}</p>
            <p className="text-sm text-gray-600">Want to Read</p>
          </div>
          <div className="rounded-lg bg-white p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-blue-600">{stats.reading}</p>
            <p className="text-sm text-gray-600">Reading</p>
          </div>
          <div className="rounded-lg bg-white p-4 text-center shadow-sm">
            <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
            <p className="text-sm text-gray-600">Completed</p>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-2">
            {(['all', 'want_to_read', 'reading', 'completed'] as FilterStatus[]).map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`rounded-full px-3 py-1 text-sm font-medium transition ${
                  filterStatus === status
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {status === 'all' ? 'All' : status.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
              </button>
            ))}
          </div>

          <input
            type="text"
            placeholder="Filter by tag..."
            value={filterTag}
            onChange={(e) => setFilterTag(e.target.value)}
            className="rounded-md border border-gray-300 px-3 py-2 text-sm"
          />
        </div>

        {/* Add Book Button */}
        <button
          onClick={() => {
            setEditingBook(null);
            setShowForm(true);
          }}
          className="mb-6 rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          + Add Book
        </button>

        {/* Book Form Modal */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md">
              <BookForm
                book={editingBook}
                onSubmit={handleSubmit}
                onCancel={() => {
                  setShowForm(false);
                  setEditingBook(null);
                }}
              />
            </div>
          </div>
        )}

        {/* Book List */}
        {loading ? (
          <p className="text-center text-gray-600">Loading...</p>
        ) : books.length === 0 ? (
          <p className="text-center text-gray-600">No books yet. Add your first book!</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {books.map((book) => (
              <BookCard
                key={book._id.toString()}
                book={book}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
```

**Step 5: Commit**

```bash
git add components/Navbar.tsx components/BookCard.tsx components/BookForm.tsx app/dashboard/page.tsx
git commit -m "feat: add dashboard with book management UI"
```

---

## Phase 6: Final Steps

### Task 18: Verify & Build

**Step 1: Install dependencies**

```bash
npm install
```

**Step 2: Run build**

```bash
npm run build
```

**Step 3: Start development server**

```bash
npm run dev
```

**Step 4: Test manually**
- Visit http://localhost:3000
- Register a new account
- Add books with different statuses
- Test filtering by status and tags
- Test edit and delete
- Log out and log back in

**Step 5: Commit**

```bash
git add .
git commit -m "chore: verify build and test application"
```

---

### Task 19: README.md

**Files:**
- Create: `README.md`

**Step 1: Create comprehensive README**

```markdown
# Personal Book Manager

A full-stack MERN application for managing your personal book collection.

## Features

- User authentication (signup, login, logout)
- Add, edit, and delete books
- Track reading status (Want to Read, Reading, Completed)
- Filter books by status and tags
- Dashboard with reading statistics

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB (Mongoose)
- **Authentication**: JWT (HTTP-only cookies)

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account

### Installation

1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd personal-book-manager
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your MongoDB URI and JWT secret.

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | User login |
| POST | /api/auth/logout | User logout |
| GET | /api/books | Get user's books |
| POST | /api/books | Create new book |
| PUT | /api/books/[id] | Update book |
| DELETE | /api/books/[id] | Delete book |

## Deployment

Deploy to Vercel:

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

## License

MIT
```

**Step 2: Commit**

```bash
git add README.md
git commit -m "docs: add README with setup instructions"
```

---

## Execution Summary

| Phase | Tasks |
|-------|-------|
| 1. Setup | 2 tasks |
| 2. Database | 3 tasks |
| 3. Auth | 5 tasks |
| 4. Books API | 2 tasks |
| 5. Frontend | 5 tasks |
| 6. Final | 2 tasks |

**Total: 19 tasks**

---

Plan complete and saved to `docs/plans/2026-03-03-personal-book-manager-design.md`.

**Two execution options:**

1. **Subagent-Driven (this session)** - I dispatch fresh subagent per task, review between tasks, fast iteration

2. **Parallel Session (separate)** - Open new session with executing-plans, batch execution with checkpoints

Which approach?
