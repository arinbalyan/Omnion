'use client';

import { useEffect, useState, useMemo, useCallback } from 'react';
import { useDebounce } from 'use-debounce';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import BookCard from '@/components/BookCard';
import BookForm from '@/components/BookForm';
import AnalyticsDashboard from '@/components/AnalyticsDashboard';
// import AIChatPanel from '@/components/AIChatPanel'; // TODO: re-enable when Gemini API is fixed
import { IBook, BookStatus } from '@/types/book';

type FilterStatus = 'all' | BookStatus;

const filterLabels: { value: FilterStatus; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'want_to_read', label: 'Want to Read' },
  { value: 'reading', label: 'Reading' },
  { value: 'completed', label: 'Completed' },
];

export default function DashboardPage() {
  const router = useRouter();
  const [books, setBooks] = useState<IBook[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState<IBook | null>(null);
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [filterTag, setFilterTag] = useState('');
  const [debouncedFilterTag] = useDebounce(filterTag, 400);

  useEffect(() => {
    checkAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

  const fetchBooks = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filterStatus !== 'all') params.set('status', filterStatus);
      if (debouncedFilterTag) params.set('tag', debouncedFilterTag);

      const res = await fetch(`/api/books?${params}`);
      const data = await res.json();

      const booksData = data.data?.books || data.books || [];
      setBooks(booksData);
    } catch (error) {
      console.error('Failed to fetch books:', error);
    } finally {
      setLoading(false);
    }
  }, [filterStatus, debouncedFilterTag]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handleSubmit = useCallback(async (data: {
    title: string;
    author: string;
    tags: string[];
    status: BookStatus;
    coverImage?: string;
    description?: string;
    pageCount?: number;
    isbn?: string;
    rating?: number;
    review?: string;
  }) => {
    try {
      const url = editingBook ? `/api/books/${editingBook._id}` : '/api/books';
      const method = editingBook ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const responseData = await res.json();

      if (res.ok) {
        setShowForm(false);
        setEditingBook(null);
        fetchBooks();
      } else {
        alert(responseData.error || 'Failed to save book');
      }
    } catch (error) {
      console.error('Failed to save book:', error);
      alert('Network error. Please try again.');
    }
  }, [editingBook, fetchBooks]);

  const handleDelete = useCallback(async (id: string) => {
    if (!confirm('Remove this book from your library?')) return;
    try {
      const res = await fetch(`/api/books/${id}`, { method: 'DELETE' });
      if (res.ok) fetchBooks();
    } catch (error) {
      console.error('Failed to delete book:', error);
    }
  }, [fetchBooks]);

  const handleEdit = useCallback((book: IBook) => {
    setEditingBook(book);
    setShowForm(true);
  }, []);

  const stats = useMemo(() => ({
    total: books.length,
    wantToRead: books.filter((b) => b.status === 'want_to_read').length,
    reading: books.filter((b) => b.status === 'reading').length,
    completed: books.filter((b) => b.status === 'completed').length,
  }), [books]);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--cream)',
        fontFamily: 'var(--font-body)',
      }}
    >
      <Navbar />

      <main
        style={{
          maxWidth: '80rem',
          margin: '0 auto',
          padding: 'clamp(1.5rem, 4vw, 3rem) clamp(1rem, 3vw, 2rem)',
        }}
      >
        {/* ── Page header ──────────────────────────── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: '2rem',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div>
            <p
              style={{
                fontSize: '0.7rem',
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--amber)',
                marginBottom: '0.375rem',
              }}
            >
              My Collection
            </p>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                fontWeight: 700,
                color: 'var(--navy)',
                lineHeight: 1.15,
              }}
            >
              Your Library
            </h1>
          </div>

          <button
            onClick={() => {
              setEditingBook(null);
              setShowForm(true);
            }}
            className="btn-primary"
            style={{ fontSize: '0.875rem', padding: '0.625rem 1.375rem' }}
          >
            + Add Book
          </button>
        </div>

        {/* ── Stats grid ───────────────────────────── */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(10rem, 1fr))',
            gap: '1rem',
            marginBottom: '2rem',
          }}
        >
          {[
            {
              value: stats.total,
              label: 'Total Books',
              accent: 'var(--navy)',
              border: 'var(--navy)',
            },
            {
              value: stats.wantToRead,
              label: 'Want to Read',
              accent: 'var(--status-want-border)',
              border: 'var(--status-want-border)',
            },
            {
              value: stats.reading,
              label: 'Reading',
              accent: 'var(--teal-light)',
              border: 'var(--teal-light)',
            },
            {
              value: stats.completed,
              label: 'Completed',
              accent: 'var(--sage)',
              border: 'var(--sage)',
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="card"
              style={{
                padding: '1.25rem 1.5rem',
                borderBottom: `3px solid ${stat.border}`,
                textAlign: 'center',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2rem',
                  fontWeight: 700,
                  color: stat.accent,
                  lineHeight: 1,
                  marginBottom: '0.375rem',
                }}
              >
                {stat.value}
              </p>
              <p
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--muted)',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  fontWeight: 500,
                }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* ── Filters ──────────────────────────────── */}
        <div className="dashboard-filters">
          {/* Status pills */}
          <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap' }}>
            {filterLabels.map(({ value, label }) => {
              const active = filterStatus === value;
              return (
                <button
                  key={value}
                  onClick={() => setFilterStatus(value)}
                  style={{
                    padding: '0.375rem 0.875rem',
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    fontSize: '0.875rem',
                    fontFamily: 'var(--font-body)',
                    fontWeight: active ? 600 : 400,
                    color: active ? 'var(--amber)' : 'var(--muted)',
                    borderBottom: active ? '2px solid var(--amber)' : '2px solid transparent',
                    borderRadius: '0',
                    transition: 'all 0.15s ease',
                    paddingBottom: '0.4rem',
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Tag filter */}
          <input
            type="text"
            placeholder="Search by tag…"
            value={filterTag}
            onChange={(e) => setFilterTag(e.target.value)}
            className="input-base dashboard-tag-filter"
            style={{ fontSize: '0.875rem', padding: '0.5rem 0.875rem' }}
          />
        </div>

        {/* ── Book Grid ────────────────────────────── */}
        {loading ? (
          /* Skeleton */
          <div
            style={{
              display: 'grid',
              gap: '1rem',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            }}
          >
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                style={{
                  height: '9rem',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  display: 'flex',
                }}
              >
                <div
                  style={{
                    width: '4px',
                    background: 'var(--cream-border)',
                    flexShrink: 0,
                  }}
                />
                <div
                  className="skeleton"
                  style={{ flex: 1, animationDelay: `${i * 0.12}s` }}
                />
              </div>
            ))}
          </div>
        ) : books.length === 0 ? (
          /* Empty state */
          <div
            style={{
              textAlign: 'center',
              padding: 'clamp(3rem, 8vw, 6rem) 2rem',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)',
                color: 'var(--muted)',
                marginBottom: '1.25rem',
                lineHeight: 1.5,
              }}
            >
              &ldquo;A room without books is like a body without a soul.&rdquo;
            </p>
            <p
              style={{
                fontSize: '0.8125rem',
                color: 'var(--muted-light)',
                marginBottom: '2rem',
              }}
            >
              {filterStatus !== 'all' || debouncedFilterTag
                ? 'No books match your current filters.'
                : 'Your library is empty. Add your first book to begin.'}
            </p>
            {filterStatus === 'all' && !debouncedFilterTag && (
              <button
                onClick={() => setShowForm(true)}
                className="btn-primary"
                style={{ fontSize: '0.875rem' }}
              >
                Add Your First Book
              </button>
            )}
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gap: '1rem',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            }}
          >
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

        {/* ── Analytics Dashboard ─────────────────────── */}
        {!loading && books.length >= 2 && (
          <div style={{ marginTop: '2.5rem' }}>
            <AnalyticsDashboard books={books} />
          </div>
        )}
      </main>

      {/* ── AI Chat Assistant ──────────────────────── */}
      {/* <AIChatPanel /> */}{/* TODO: re-enable when Gemini API is fixed */}

      {/* ── Book Form Modal ───────────────────────── */}
      {showForm && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 50,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            background: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(4px)',
            WebkitBackdropFilter: 'blur(4px)',
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowForm(false);
              setEditingBook(null);
            }
          }}
        >
          <div className="animate-scale-in">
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
    </div>
  );
}
