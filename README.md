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
   
   Edit `.env.local` with your MongoDB URI and JWT secret:
   ```
   MONGODB_URI=your-mongodb-atlas-connection-string
   JWT_SECRET=your-secret-key-at-least-32-characters
   NEXT_PUBLIC_API_URL=http://localhost:3000/api
   ```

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
3. Add environment variables (MONGODB_URI, JWT_SECRET)
4. Deploy

## License

MIT
