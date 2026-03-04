'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { IBook, BookStatus, GoogleBookResult } from '@/types/book';

interface BookFormProps {
  book?: IBook | null;
  onSubmit: (data: {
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
  }) => void;
  onCancel: () => void;
}

const statusOptions: { value: BookStatus; label: string }[] = [
  { value: 'want_to_read', label: 'Want to Read' },
  { value: 'reading', label: 'Currently Reading' },
  { value: 'completed', label: 'Completed' },
];

export default function BookForm({ book, onSubmit, onCancel }: BookFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    tags: '',
    status: 'want_to_read' as BookStatus,
    coverImage: '',
    description: '',
    pageCount: undefined as number | undefined,
    isbn: '',
    rating: undefined as number | undefined,
    review: '',
  });

  // Google Books search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<GoogleBookResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const searchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Hover rating state
  const [hoverRating, setHoverRating] = useState(0);

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title,
        author: book.author,
        tags: book.tags.join(', '),
        status: book.status,
        coverImage: book.coverImage || '',
        description: book.description || '',
        pageCount: book.pageCount,
        isbn: book.isbn || '',
        rating: book.rating,
        review: book.review || '',
      });
    }
  }, [book]);

  // Close search results on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setShowResults(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchBooks = useCallback(async (query: string) => {
    if (query.trim().length < 2) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    setIsSearching(true);
    try {
      const res = await fetch(`/api/books/search?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      const results = data.data?.results || data.results || [];
      setSearchResults(results);
      setShowResults(true);
    } catch (err) {
      console.error('Search failed:', err);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  }, []);

  const handleSearchInput = (value: string) => {
    setSearchQuery(value);
    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
    searchTimeoutRef.current = setTimeout(() => searchBooks(value), 400);
  };

  const selectSearchResult = (result: GoogleBookResult) => {
    setFormData((prev) => ({
      ...prev,
      title: result.title,
      author: result.authors.join(', '),
      coverImage: result.coverImage || '',
      description: result.description || '',
      pageCount: result.pageCount,
      isbn: result.isbn || '',
      tags: result.categories
        ? result.categories.map((c) => c.toLowerCase()).slice(0, 3).join(', ')
        : prev.tags,
    }));
    setSearchQuery('');
    setShowResults(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      title: formData.title,
      author: formData.author,
      tags: formData.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      status: formData.status,
      ...(formData.coverImage && { coverImage: formData.coverImage }),
      ...(formData.description && { description: formData.description }),
      ...(formData.pageCount && { pageCount: formData.pageCount }),
      ...(formData.isbn && { isbn: formData.isbn }),
      ...(formData.rating && { rating: formData.rating }),
      ...(formData.review && { review: formData.review }),
    });
  };

  const isEditing = Boolean(book);

  return (
    <div
      style={{
        background: 'var(--cream)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-xl)',
        overflow: 'hidden',
        fontFamily: 'var(--font-body)',
        width: '100%',
        maxWidth: '32rem',
        maxHeight: '90vh',
        overflowY: 'auto',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '1.75rem 2rem 1.25rem',
          borderBottom: '1px solid var(--cream-border)',
          background: 'var(--cream)',
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
          <div
            style={{
              width: '3px',
              height: '1.5rem',
              background: 'var(--amber)',
              borderRadius: '2px',
              flexShrink: 0,
            }}
          />
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.25rem',
              color: 'var(--navy)',
              lineHeight: 1.2,
            }}
          >
            {isEditing ? 'Update Book' : 'Add to Your Library'}
          </h2>
        </div>
        <p
          style={{
            fontSize: '0.8125rem',
            color: 'var(--muted)',
            marginLeft: '1.125rem',
            paddingLeft: '0.625rem',
          }}
        >
          {isEditing ? 'Make changes to this book' : 'Search Google Books or add manually'}
        </p>
      </div>

      {/* Form body */}
      <form onSubmit={handleSubmit} style={{ padding: '1.75rem 2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Google Books Search */}
          {!isEditing && (
            <div ref={searchContainerRef} style={{ position: 'relative' }}>
              <label className="label-base">Search Google Books</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchInput(e.target.value)}
                  placeholder="Search by title, author, or ISBN…"
                  className="input-base"
                  style={{
                    paddingRight: '2.5rem',
                    borderColor: isSearching ? 'var(--amber)' : undefined,
                  }}
                />
                {isSearching && (
                  <div
                    style={{
                      position: 'absolute',
                      right: '0.75rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '1rem',
                      height: '1rem',
                      border: '2px solid var(--cream-border)',
                      borderTopColor: 'var(--amber)',
                      borderRadius: '50%',
                      animation: 'spin 0.6s linear infinite',
                    }}
                  />
                )}
                {!isSearching && searchQuery && (
                  <button
                    type="button"
                    onClick={() => { setSearchQuery(''); setShowResults(false); }}
                    style={{
                      position: 'absolute',
                      right: '0.75rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: 'var(--muted-light)',
                      fontSize: '1.125rem',
                      lineHeight: 1,
                    }}
                  >
                    ×
                  </button>
                )}
              </div>

              {/* Search Results Dropdown */}
              {showResults && searchResults.length > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    zIndex: 20,
                    background: 'var(--card-bg)',
                    border: '1px solid var(--cream-border)',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: 'var(--shadow-lg)',
                    maxHeight: '18rem',
                    overflowY: 'auto',
                    marginTop: '0.25rem',
                  }}
                >
                  {searchResults.map((result) => (
                    <button
                      key={result.volumeId}
                      type="button"
                      onClick={() => selectSearchResult(result)}
                      style={{
                        display: 'flex',
                        gap: '0.75rem',
                        width: '100%',
                        padding: '0.75rem 1rem',
                        background: 'transparent',
                        border: 'none',
                        borderBottom: '1px solid var(--cream-border)',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'background 0.15s',
                        alignItems: 'center',
                      }}
                      onMouseEnter={(e) =>
                        ((e.currentTarget as HTMLElement).style.background = 'var(--amber-pale)')
                      }
                      onMouseLeave={(e) =>
                        ((e.currentTarget as HTMLElement).style.background = 'transparent')
                      }
                    >
                      {result.coverImage ? (
                        <img
                          src={result.coverImage}
                          alt=""
                          style={{
                            width: '2.5rem',
                            height: '3.5rem',
                            objectFit: 'cover',
                            borderRadius: 'var(--radius-xs)',
                            flexShrink: 0,
                          }}
                        />
                      ) : (
                        <div
                          style={{
                            width: '2.5rem',
                            height: '3.5rem',
                            background: 'var(--cream-dark)',
                            borderRadius: 'var(--radius-xs)',
                            flexShrink: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '0.75rem',
                            color: 'var(--muted-light)',
                          }}
                        >
                          📖
                        </div>
                      )}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p
                          style={{
                            fontWeight: 600,
                            fontSize: '0.875rem',
                            color: 'var(--navy)',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {result.title}
                        </p>
                        <p
                          style={{
                            fontSize: '0.75rem',
                            color: 'var(--muted)',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {result.authors.join(', ') || 'Unknown author'}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Cover Preview + Title/Author row */}
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            {/* Cover preview */}
            {formData.coverImage && (
              <div style={{ flexShrink: 0 }}>
                <img
                  src={formData.coverImage}
                  alt="Book cover"
                  style={{
                    width: '4.5rem',
                    height: '6.5rem',
                    objectFit: 'cover',
                    borderRadius: 'var(--radius-sm)',
                    boxShadow: 'var(--shadow-md)',
                  }}
                />
              </div>
            )}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* Title */}
              <div>
                <label className="label-base" htmlFor="book-title">Title</label>
                <input
                  id="book-title"
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. The Brothers Karamazov"
                  className="input-base"
                  required
                />
              </div>

              {/* Author */}
              <div>
                <label className="label-base" htmlFor="book-author">Author</label>
                <input
                  id="book-author"
                  type="text"
                  value={formData.author}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  placeholder="e.g. Fyodor Dostoevsky"
                  className="input-base"
                  required
                />
              </div>
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="label-base">Reading Status</label>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {statusOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, status: opt.value })}
                  style={{
                    flex: 1,
                    minWidth: '7rem',
                    padding: '0.5rem 0.75rem',
                    border: `1.5px solid ${formData.status === opt.value ? 'var(--amber)' : 'var(--cream-border)'
                      }`,
                    borderRadius: 'var(--radius-sm)',
                    background:
                      formData.status === opt.value ? 'var(--amber-pale)' : 'var(--input-bg)',
                    color:
                      formData.status === opt.value ? 'var(--amber)' : 'var(--muted)',
                    fontSize: '0.8125rem',
                    fontWeight: formData.status === opt.value ? 600 : 400,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    fontFamily: 'var(--font-body)',
                    textAlign: 'center',
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Star Rating */}
          <div>
            <label className="label-base">Rating</label>
            <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setFormData({ ...formData, rating: formData.rating === star ? undefined : star })}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '1.5rem',
                    color: star <= (hoverRating || formData.rating || 0)
                      ? 'var(--amber)'
                      : 'var(--cream-border)',
                    transition: 'color 0.15s, transform 0.15s',
                    transform: star <= (hoverRating || 0) ? 'scale(1.15)' : 'scale(1)',
                    padding: '0.125rem',
                    lineHeight: 1,
                  }}
                  aria-label={`Rate ${star} stars`}
                >
                  ★
                </button>
              ))}
              {formData.rating && (
                <span
                  style={{
                    fontSize: '0.75rem',
                    color: 'var(--muted)',
                    marginLeft: '0.5rem',
                  }}
                >
                  {formData.rating}/5
                </span>
              )}
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="label-base" htmlFor="book-tags">Tags</label>
            <input
              id="book-tags"
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              placeholder="fiction, classic, must-read"
              className="input-base"
            />
            <p
              style={{
                marginTop: '0.375rem',
                fontSize: '0.75rem',
                color: 'var(--muted-light)',
              }}
            >
              Separate tags with commas
            </p>
          </div>

          {/* Review */}
          <div>
            <label className="label-base" htmlFor="book-review">Review / Notes</label>
            <textarea
              id="book-review"
              value={formData.review}
              onChange={(e) => setFormData({ ...formData, review: e.target.value })}
              placeholder="Your thoughts on this book…"
              className="input-base"
              rows={3}
              style={{ resize: 'vertical', minHeight: '4rem' }}
            />
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.75rem' }}>
          <button
            type="submit"
            className="btn-primary"
            style={{ flex: 1 }}
          >
            {isEditing ? 'Save Changes' : 'Add to Library'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="btn-ghost"
            style={{ padding: '0.75rem 1.25rem' }}
          >
            Cancel
          </button>
        </div>
      </form>

      {/* Inline spinner keyframe */}
      <style>{`
        @keyframes spin {
          to { transform: translateY(-50%) rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
