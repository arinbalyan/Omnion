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
