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
    <form onSubmit={handleSubmit} className="space-y-4 rounded-lg bg-[var(--card-bg)] p-6 shadow-lg border border-[var(--card-border)]">
      <div>
        <label className="block text-sm font-medium text-[var(--foreground)]">Title</label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="mt-1 block w-full rounded-md border border-[var(--card-border)] bg-[var(--input-bg)] px-3 py-2 text-[var(--foreground)]"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[var(--foreground)]">Author</label>
        <input
          type="text"
          value={formData.author}
          onChange={(e) => setFormData({ ...formData, author: e.target.value })}
          className="mt-1 block w-full rounded-md border border-[var(--card-border)] bg-[var(--input-bg)] px-3 py-2 text-[var(--foreground)]"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[var(--foreground)]">Tags (comma-separated)</label>
        <input
          type="text"
          value={formData.tags}
          onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
          placeholder="fiction, classic, must-read"
          className="mt-1 block w-full rounded-md border border-[var(--card-border)] bg-[var(--input-bg)] px-3 py-2 text-[var(--foreground)]"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[var(--foreground)]">Status</label>
        <select
          value={formData.status}
          onChange={(e) => setFormData({ ...formData, status: e.target.value as BookStatus })}
          className="mt-1 block w-full rounded-md border border-[var(--card-border)] bg-[var(--input-bg)] px-3 py-2 text-[var(--foreground)]"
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
          className="rounded-md border border-[var(--card-border)] px-4 py-2 text-[var(--foreground)] hover:bg-[var(--card-border)]"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
