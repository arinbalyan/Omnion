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
  want_to_read: 'bg-gray-700 text-gray-300',
  reading: 'bg-blue-900/50 text-blue-300',
  completed: 'bg-green-900/50 text-green-300',
};

export default function BookCard({ book, onEdit, onDelete }: BookCardProps) {
  return (
    <div className="rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-[var(--foreground)]">{book.title}</h3>
          <p className="text-sm text-[var(--muted)]">{book.author}</p>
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
              className="rounded bg-[var(--input-bg)] px-2 py-0.5 text-xs text-[var(--muted)]"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-3 flex gap-2">
        <button
          onClick={() => onEdit(book)}
          className="text-sm text-blue-400 hover:underline"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(book._id.toString())}
          className="text-sm text-red-400 hover:underline"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
