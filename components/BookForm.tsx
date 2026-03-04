'use client';

import { useState, useEffect } from 'react';
import { IBook, BookStatus } from '@/types/book';

interface BookFormProps {
  book?: IBook | null;
  onSubmit: (data: { title: string; author: string; tags: string[]; status: BookStatus }) => void;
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
        maxWidth: '28rem',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '1.75rem 2rem 1.25rem',
          borderBottom: '1px solid var(--cream-border)',
          background: 'var(--cream)',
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
          {isEditing ? 'Make changes to this book' : 'Add a new book to your collection'}
        </p>
      </div>

      {/* Form body */}
      <form onSubmit={handleSubmit} style={{ padding: '1.75rem 2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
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
                    border: `1.5px solid ${
                      formData.status === opt.value ? 'var(--amber)' : 'var(--cream-border)'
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
    </div>
  );
}
