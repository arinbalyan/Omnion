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
      setLoading(true);
      const params = new URLSearchParams();
      if (filterStatus !== 'all') params.set('status', filterStatus);
      if (filterTag) params.set('tag', filterTag);

      const res = await fetch(`/api/books?${params}`);
      const data = await res.json();
      console.log('Fetched books response:', data);
      
      // Handle both response formats
      const booksData = data.data?.books || data.books || [];
      setBooks(booksData);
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

      console.log('Submitting book:', { url, method, data });

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const responseData = await res.json();
      console.log('Response:', res.status, responseData);

      if (res.ok) {
        setShowForm(false);
        setEditingBook(null);
        fetchBooks();
      } else {
        console.error('Error saving book:', responseData);
        alert(responseData.error || 'Failed to save book');
      }
    } catch (error) {
      console.error('Failed to save book:', error);
      alert('Network error. Check console for details.');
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
    <div className="min-h-screen bg-[var(--background)]">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Stats */}
        <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-lg bg-[var(--card-bg)] p-4 text-center shadow-sm border border-[var(--card-border)]">
            <p className="text-2xl font-bold text-[var(--foreground)]">{stats.total}</p>
            <p className="text-sm text-[var(--muted)]">Total Books</p>
          </div>
          <div className="rounded-lg bg-[var(--card-bg)] p-4 text-center shadow-sm border border-[var(--card-border)]">
            <p className="text-2xl font-bold text-[var(--muted)]">{stats.wantToRead}</p>
            <p className="text-sm text-[var(--muted)]">Want to Read</p>
          </div>
          <div className="rounded-lg bg-[var(--card-bg)] p-4 text-center shadow-sm border border-[var(--card-border)]">
            <p className="text-2xl font-bold text-blue-400">{stats.reading}</p>
            <p className="text-sm text-[var(--muted)]">Reading</p>
          </div>
          <div className="rounded-lg bg-[var(--card-bg)] p-4 text-center shadow-sm border border-[var(--card-border)]">
            <p className="text-2xl font-bold text-green-400">{stats.completed}</p>
            <p className="text-sm text-[var(--muted)]">Completed</p>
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
                    : 'bg-[var(--card-bg)] text-[var(--muted)] hover:bg-[var(--card-border)] border border-[var(--card-border)]'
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
            className="rounded-md border border-[var(--card-border)] bg-[var(--input-bg)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]"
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
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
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
          <p className="text-center text-[var(--muted)]">Loading...</p>
        ) : books.length === 0 ? (
          <p className="text-center text-[var(--muted)]">No books yet. Add your first book!</p>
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
