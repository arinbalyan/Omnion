'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';

export default function Navbar() {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  };

  return (
    <nav
      style={{
        background: 'var(--cream)',
        borderBottom: '1px solid var(--cream-border)',
        position: 'sticky',
        top: 0,
        zIndex: 40,
        boxShadow: '0 1px 12px rgba(15, 23, 42, 0.05)',
      }}
    >
      <div
        style={{
          maxWidth: '80rem',
          margin: '0 auto',
          padding: '0 clamp(1rem, 3vw, 2rem)',
          height: '4rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Wordmark */}
        <Link
          href="/dashboard"
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontWeight: 600,
            fontSize: '1.375rem',
            color: 'var(--navy)',
            textDecoration: 'none',
            letterSpacing: '-0.01em',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          Omnion
          {/* Amber accent dot */}
          <span
            style={{
              width: '5px',
              height: '5px',
              borderRadius: '50%',
              background: 'var(--amber)',
              display: 'inline-block',
              marginTop: '2px',
              flexShrink: 0,
            }}
          />
        </Link>

        {/* Right nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <ThemeToggle />
          <span
            style={{
              fontSize: '0.8125rem',
              color: 'var(--muted-light)',
              letterSpacing: '0.04em',
              fontStyle: 'italic',
              fontFamily: 'var(--font-display)',
            }}
          >
            Your Library
          </span>

          <div
            style={{
              width: '1px',
              height: '1rem',
              background: 'var(--cream-border)',
            }}
          />

          <button
            onClick={handleLogout}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.875rem',
              color: 'var(--muted)',
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
              padding: '0.375rem 0.75rem',
              borderRadius: 'var(--radius-sm)',
              transition: 'color 0.2s, background 0.2s',
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLButtonElement).style.color = 'var(--amber)';
              (e.target as HTMLButtonElement).style.background = 'var(--amber-pale)';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLButtonElement).style.color = 'var(--muted)';
              (e.target as HTMLButtonElement).style.background = 'transparent';
            }}
          >
            Sign Out
          </button>
        </div>
      </div>
    </nav>
  );
}
