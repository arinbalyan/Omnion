'use client';

import { IBook } from '@/types/book';

interface BookCardProps {
  book: IBook;
  onEdit: (book: IBook) => void;
  onDelete: (id: string) => void;
}

const statusConfig = {
  want_to_read: {
    label: 'Want to Read',
    bandColor: 'var(--status-want-border)',
    badgeBg: 'var(--status-want-bg)',
    badgeText: 'var(--status-want-text)',
    badgeBorder: 'var(--status-want-border)',
  },
  reading: {
    label: 'Reading',
    bandColor: 'var(--teal-light)',
    badgeBg: 'var(--status-reading-bg)',
    badgeText: 'var(--status-reading-text)',
    badgeBorder: 'var(--status-reading-border)',
  },
  completed: {
    label: 'Completed',
    bandColor: 'var(--sage)',
    badgeBg: 'var(--status-done-bg)',
    badgeText: 'var(--status-done-text)',
    badgeBorder: 'var(--status-done-border)',
  },
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div style={{ display: 'flex', gap: '0.125rem', alignItems: 'center' }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          style={{
            fontSize: '0.75rem',
            color: star <= rating ? 'var(--amber)' : 'var(--cream-border)',
            lineHeight: 1,
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function BookCard({ book, onEdit, onDelete }: BookCardProps) {
  const config = statusConfig[book.status];
  const hasCover = !!book.coverImage;

  return (
    <article
      className="card"
      style={{
        display: 'flex',
        overflow: 'hidden',
        fontFamily: 'var(--font-body)',
      }}
    >
      {/* Left side: Cover image or status color band */}
      {hasCover ? (
        <div
          style={{
            width: '5rem',
            flexShrink: 0,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <img
            src={book.coverImage}
            alt={`Cover of ${book.title}`}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
          {/* Subtle gradient overlay at bottom for continuity */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '2rem',
              background: 'linear-gradient(transparent, rgba(0,0,0,0.08))',
            }}
          />
        </div>
      ) : (
        <div
          style={{
            width: '4px',
            flexShrink: 0,
            background: config.bandColor,
            borderRadius: 'var(--radius-md) 0 0 var(--radius-md)',
          }}
        />
      )}

      {/* Card body */}
      <div style={{ flex: 1, padding: '1.25rem 1.25rem 1rem 1.25rem', minWidth: 0 }}>
        {/* Top row — title + badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '0.75rem',
            marginBottom: '0.25rem',
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.0625rem',
              fontWeight: 600,
              color: 'var(--navy)',
              lineHeight: 1.35,
              flex: 1,
            }}
          >
            {book.title}
          </h3>

          <span
            className="status-badge"
            style={{
              background: config.badgeBg,
              color: config.badgeText,
              borderColor: config.badgeBorder,
              flexShrink: 0,
            }}
          >
            {config.label}
          </span>
        </div>

        {/* Author */}
        <p
          style={{
            fontSize: '0.875rem',
            color: 'var(--muted)',
            fontStyle: 'italic',
            fontFamily: 'var(--font-display)',
            marginBottom: '0.375rem',
          }}
        >
          {book.author}
        </p>

        {/* Rating + Page count row */}
        {(book.rating || book.pageCount) && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '0.5rem',
            }}
          >
            {book.rating && <StarRating rating={book.rating} />}
            {book.pageCount && (
              <span
                style={{
                  fontSize: '0.7rem',
                  color: 'var(--muted-light)',
                  fontWeight: 500,
                }}
              >
                {book.pageCount} pages
              </span>
            )}
          </div>
        )}

        {/* Tags */}
        {book.tags.length > 0 && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.375rem',
              marginBottom: '0',
            }}
          >
            {book.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  background: 'var(--cream-dark)',
                  color: 'var(--muted)',
                  border: '1px solid var(--cream-border)',
                  borderRadius: 'var(--radius-xs)',
                  padding: '0.1rem 0.5rem',
                  fontSize: '0.7rem',
                  fontWeight: 500,
                  letterSpacing: '0.04em',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Review snippet */}
        {book.review && (
          <p
            style={{
              fontSize: '0.75rem',
              color: 'var(--muted)',
              marginTop: '0.5rem',
              fontStyle: 'italic',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              lineHeight: 1.5,
            }}
          >
            &ldquo;{book.review}&rdquo;
          </p>
        )}

        {/* Divider + actions */}
        <div
          style={{
            marginTop: '0.875rem',
            paddingTop: '0.75rem',
            borderTop: '1px solid var(--cream-border)',
            display: 'flex',
            gap: '0.25rem',
            alignItems: 'center',
          }}
        >
          <button
            onClick={() => onEdit(book)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.8125rem',
              fontWeight: 500,
              color: 'var(--amber)',
              fontFamily: 'var(--font-body)',
              padding: '0.25rem 0.5rem',
              borderRadius: 'var(--radius-xs)',
              transition: 'background 0.15s',
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.background = 'var(--amber-pale)')
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.background = 'transparent')
            }
          >
            Edit
          </button>
          <span style={{ color: 'var(--cream-border)', fontSize: '0.875rem' }}>·</span>
          <button
            onClick={() => onDelete(book._id.toString())}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.8125rem',
              fontWeight: 500,
              color: 'var(--muted-light)',
              fontFamily: 'var(--font-body)',
              padding: '0.25rem 0.5rem',
              borderRadius: 'var(--radius-xs)',
              transition: 'color 0.15s, background 0.15s',
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.color = '#991B1B';
              (e.target as HTMLElement).style.background = '#FEF2F2';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.color = 'var(--muted-light)';
              (e.target as HTMLElement).style.background = 'transparent';
            }}
          >
            Remove
          </button>
        </div>
      </div>
    </article>
  );
}
