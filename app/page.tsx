import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--background)] p-8">
      <div className="max-w-md text-center">
        <h1 className="mb-4 text-4xl font-bold text-[var(--foreground)]">Personal Book Manager</h1>
        <p className="mb-8 text-lg text-[var(--muted)]">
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
            className="rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] px-6 py-3 font-medium text-[var(--foreground)] hover:bg-[var(--card-border)] transition"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </main>
  );
}
