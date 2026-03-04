'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

interface AuthFormProps {
  mode: 'login' | 'register';
}

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Something went wrong');
        return;
      }

      router.push('/dashboard');
      router.refresh();
    } catch {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  const isLogin = mode === 'login';

  return (
    <div className="layout-auth">
      {/* ── Left — Image Panel ─────────────────── */}
      <div className="layout-auth-image">
        <Image
          src="/images/hero-reading.jpg"
          alt="Reading atmosphere"
          fill
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          priority
        />
        {/* Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(160deg, rgba(15, 23, 42, 0.65) 0%, rgba(26, 74, 90, 0.7) 100%)',
          }}
        />

        {/* Top — Wordmark */}
        <div style={{ position: 'relative', padding: '2rem 2.5rem' }}>
          <Link
            href="/"
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontWeight: 600,
              fontSize: '1.5rem',
              color: 'rgba(253, 248, 240, 0.95)',
              textDecoration: 'none',
              letterSpacing: '-0.01em',
            }}
          >
            Omnion
          </Link>
        </div>

        {/* Bottom — Quote */}
        <div
          style={{
            position: 'relative',
            padding: '2.5rem',
            borderTop: '1px solid rgba(253, 248, 240, 0.12)',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontSize: '1.125rem',
              color: 'rgba(253, 248, 240, 0.9)',
              lineHeight: 1.65,
              marginBottom: '0.75rem',
            }}
          >
            &ldquo;I have always imagined that Paradise will be a kind of library.&rdquo;
          </p>
          <p
            style={{
              fontSize: '0.8rem',
              color: 'var(--amber-light)',
              fontWeight: 500,
              letterSpacing: '0.06em',
            }}
          >
            — Jorge Luis Borges
          </p>
        </div>
      </div>

      {/* ── Right — Form Panel ─────────────────── */}
      <div
        style={{
          background: 'var(--cream)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 'clamp(2rem, 5vw, 4rem) clamp(1.5rem, 5vw, 3.5rem)',
        }}
      >
        <div style={{ width: '100%', maxWidth: '22rem' }}>
          {/* Back link */}
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.375rem',
              fontSize: '0.8125rem',
              color: 'var(--muted)',
              textDecoration: 'none',
              marginBottom: '2.5rem',
              transition: 'color 0.2s',
            }}
          >
            ← Back to home
          </Link>

          {/* Heading */}
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '2rem',
              color: 'var(--navy)',
              marginBottom: '0.5rem',
              lineHeight: 1.2,
            }}
          >
            {isLogin ? 'Welcome back' : 'Begin your story'}
          </h1>
          <p
            style={{
              fontSize: '0.9375rem',
              color: 'var(--muted)',
              marginBottom: '2rem',
            }}
          >
            {isLogin
              ? 'Sign in to your library'
              : 'Create your personal library'}
          </p>

          {/* Error */}
          {error && (
            <div
              style={{
                marginBottom: '1.25rem',
                padding: '0.75rem 1rem',
                background: '#FEF2F2',
                border: '1px solid #FECACA',
                borderRadius: 'var(--radius-sm)',
                color: '#991B1B',
                fontSize: '0.875rem',
              }}
            >
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.125rem' }}>
            {!isLogin && (
              <div>
                <label className="label-base">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  className="input-base"
                  required
                />
              </div>
            )}

            <div>
              <label className="label-base">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="you@example.com"
                className="input-base"
                required
              />
            </div>

            <div>
              <label className="label-base">Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder={isLogin ? 'Your password' : 'At least 6 characters'}
                className="input-base"
                required
                minLength={6}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{
                width: '100%',
                marginTop: '0.5rem',
                opacity: loading ? 0.7 : 1,
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
            >
              {loading
                ? 'Please wait...'
                : isLogin
                ? 'Sign In to Library'
                : 'Create My Library'}
            </button>
          </form>

          {/* Switch mode */}
          <p
            style={{
              marginTop: '1.75rem',
              textAlign: 'center',
              fontSize: '0.875rem',
              color: 'var(--muted)',
            }}
          >
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <Link
              href={isLogin ? '/register' : '/login'}
              style={{
                color: 'var(--amber)',
                fontWeight: 500,
                textDecoration: 'none',
              }}
            >
              {isLogin ? 'Sign up free' : 'Sign in'}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
