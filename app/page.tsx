import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <main
      style={{
        fontFamily: 'var(--font-body)',
        background: 'var(--background)',
        color: 'var(--foreground)',
        minHeight: '100vh',
        overflowX: 'hidden',
      }}
    >
      {/* ── Top Nav ──────────────────────────────────── */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1.25rem 2.5rem',
          background: 'color-mix(in srgb, var(--background) 88%, transparent)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--card-border)',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontWeight: 600,
            fontSize: '1.375rem',
            color: 'var(--navy)',
            letterSpacing: '-0.01em',
          }}
        >
          Omnion
        </span>
        <nav style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <Link href="/login" className="btn-ghost nav-signin-hide" style={{ padding: '0.5rem 1.25rem', fontSize: '0.875rem' }}>
            Sign In
          </Link>
          <Link href="/register" className="btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.875rem' }}>
            Get Started
          </Link>
        </nav>
      </header>

      {/* ── Hero ─────────────────────────────────────── */}
      <section className="layout-hero">
        {/* Left — Text */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: 'clamp(3rem, 8vw, 7rem) clamp(2rem, 5vw, 5rem)',
            background: 'var(--cream)',
          }}
        >
          {/* Eyebrow */}
          <p
            className="animate-fade-up opacity-0"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--amber)',
              marginBottom: '1.25rem',
              animationDelay: '0.05s',
            }}
          >
            Your Personal Library
          </p>

          {/* Headline */}
          <h1
            className="animate-fade-up opacity-0"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.75rem, 5.5vw, 4.5rem)',
              fontWeight: 700,
              lineHeight: 1.1,
              color: 'var(--navy)',
              marginBottom: '1.75rem',
              animationDelay: '0.15s',
            }}
          >
            Every book you&apos;ve{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--amber)' }}>loved,</span>
            <br />
            curated in one
            <br />
            <span style={{ fontStyle: 'italic' }}>elegant place.</span>
          </h1>

          {/* Sub */}
          <p
            className="animate-fade-up opacity-0"
            style={{
              fontSize: '1.0625rem',
              color: 'var(--muted)',
              maxWidth: '28rem',
              lineHeight: 1.75,
              marginBottom: '2.5rem',
              animationDelay: '0.28s',
            }}
          >
            Track what you&apos;re reading, rediscover what you&apos;ve finished, and keep
            your reading list beautifully organized — all in your private library.
          </p>

          {/* CTAs */}
          <div
            className="animate-fade-up opacity-0"
            style={{
              display: 'flex',
              gap: '1rem',
              flexWrap: 'wrap',
              animationDelay: '0.42s',
            }}
          >
            <Link href="/register" className="btn-primary">
              Start Your Library
            </Link>
            <Link href="/login" className="btn-ghost">
              I have an account
            </Link>
          </div>

          {/* Social proof */}
          <p
            className="animate-fade-up opacity-0"
            style={{
              marginTop: '2.5rem',
              fontSize: '0.8125rem',
              color: 'var(--muted-light)',
              letterSpacing: '0.03em',
              animationDelay: '0.55s',
            }}
          >
            Free to use · No ads · Your books, your data
          </p>
        </div>

        {/* Right — Image */}
        <div
          className="animate-fade-in opacity-0 layout-hero-image"
          style={{ animationDelay: '0.1s' }}
        >
          <Image
            src="/images/hero-reading.jpg"
            alt="A reader immersed in a book in warm light"
            fill
            style={{ objectFit: 'cover', objectPosition: 'center' }}
            priority
          />
          {/* Warm amber overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(135deg, rgba(200, 131, 10, 0.18) 0%, rgba(15, 23, 42, 0.25) 100%)',
            }}
          />
          {/* Left fade into cream */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(90deg, color-mix(in srgb, var(--background) 35%, transparent) 0%, transparent 30%)',
            }}
          />
          {/* Bottom quote card */}
          <div
            className="animate-fade-up opacity-0 hero-quote-card"
            style={{ animationDelay: '0.7s' }}
          >
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: '0.9375rem',
                color: 'var(--navy)',
                lineHeight: 1.6,
                marginBottom: '0.5rem',
              }}
            >
              &ldquo;A reader lives a thousand lives before he dies.&rdquo;
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 500 }}>
              — George R.R. Martin
            </p>
          </div>
        </div>
      </section>

      {/* ── Stats ribbon ─────────────────────────────── */}
      <div className="layout-stats-ribbon">
        {[
          { num: '10,000+', label: 'Books Tracked' },
          { num: '3', label: 'Reading Statuses' },
          { num: '∞', label: 'Tags & Collections' },
          { num: '100%', label: 'Private & Secure' },
        ].map((stat) => (
          <div key={stat.label} style={{ textAlign: 'center' }}>
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '1.5rem',
                color: 'var(--amber-light)',
                lineHeight: 1,
              }}
            >
              {stat.num}
            </p>
            <p
              style={{
                fontSize: '0.75rem',
                color: 'rgba(203, 213, 225, 0.7)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginTop: '0.25rem',
              }}
            >
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* ── Features ─────────────────────────────────── */}
      <section
        style={{
          position: 'relative',
          padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 5rem)',
          background: 'var(--cream)',
          overflow: 'hidden',
        }}
      >
        {/* Subtle texture bg element */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '40%',
            height: '100%',
            opacity: 0.06,
            backgroundImage: 'url(/images/books-texture.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        <div style={{ maxWidth: '72rem', margin: '0 auto', position: 'relative' }}>
          {/* Section heading */}
          <div style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 5vw, 4.5rem)' }}>
            <p
              style={{
                fontSize: '0.7rem',
                fontWeight: 600,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'var(--amber)',
                marginBottom: '0.875rem',
              }}
            >
              Features
            </p>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.875rem, 3.5vw, 3rem)',
                fontWeight: 700,
                color: 'var(--navy)',
                lineHeight: 1.2,
              }}
            >
              Everything a devoted reader needs
            </h2>
          </div>

          {/* Feature grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {[
              {
                icon: '◈',
                title: 'Track Your Reading',
                body: 'Organize books across three statuses — Want to Read, Reading, and Completed. Always know where you left off.',
                accent: 'var(--amber)',
              },
              {
                icon: '◉',
                title: 'Tag & Discover',
                body: 'Create personal tags to categorize your books. Filter your library instantly by genre, mood, or any label you choose.',
                accent: 'var(--teal)',
              },
              {
                icon: '◎',
                title: 'Beautiful Dashboard',
                body: 'See your library at a glance — stats, trends, and your current reads — in a clean, distraction-free view.',
                accent: 'var(--sage)',
              },
            ].map((feat) => (
              <div
                key={feat.title}
                className="card"
                style={{
                  padding: '2rem',
                  borderTop: `3px solid ${feat.accent}`,
                }}
              >
                <span
                  style={{
                    fontSize: '1.75rem',
                    color: feat.accent,
                    display: 'block',
                    marginBottom: '1rem',
                    lineHeight: 1,
                  }}
                >
                  {feat.icon}
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.1875rem',
                    fontWeight: 600,
                    color: 'var(--navy)',
                    marginBottom: '0.625rem',
                  }}
                >
                  {feat.title}
                </h3>
                <p style={{ fontSize: '0.9375rem', color: 'var(--muted)', lineHeight: 1.7 }}>
                  {feat.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Texture / Quote CTA section ──────────────── */}
      <section
        style={{
          position: 'relative',
          minHeight: '26rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Background image */}
        <Image
          src="/images/books-texture.jpg"
          alt="Rows of beautiful vintage books"
          fill
          style={{ objectFit: 'cover', objectPosition: 'center 40%' }}
        />
        {/* Dark overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.82) 0%, rgba(26, 58, 74, 0.75) 100%)',
          }}
        />

        {/* Content */}
        <div
          style={{
            position: 'relative',
            textAlign: 'center',
            padding: '3rem 2rem',
            maxWidth: '44rem',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontSize: 'clamp(1.375rem, 3vw, 2rem)',
              color: 'rgba(253, 248, 240, 0.95)',
              lineHeight: 1.55,
              marginBottom: '1rem',
            }}
          >
            &ldquo;Not all those who wander are lost — but all those who read
            know exactly where they&apos;ve been.&rdquo;
          </p>
          <p
            style={{
              fontSize: '0.8125rem',
              color: 'var(--amber-light)',
              letterSpacing: '0.08em',
              marginBottom: '2.25rem',
              fontWeight: 500,
            }}
          >
            Begin your collection today
          </p>
          <Link href="/register" className="btn-primary">
            Create Your Library
          </Link>
        </div>
      </section>

      {/* ── Books Detail section ──────────────────────── */}
      <section className="layout-detail">
        {/* Image */}
        <div className="layout-detail-image">
          <Image
            src="/images/books-detail.jpg"
            alt="Minimalist bookshelf"
            fill
            style={{ objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(90deg, transparent 60%, color-mix(in srgb, var(--background) 50%, transparent) 100%)',
            }}
          />
        </div>

        {/* Text */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: 'clamp(3rem, 6vw, 5rem)',
            background: 'var(--cream-dark)',
          }}
        >
          <p
            style={{
              fontSize: '0.7rem',
              fontWeight: 600,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'var(--amber)',
              marginBottom: '1rem',
            }}
          >
            Designed for Readers
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              fontWeight: 700,
              color: 'var(--navy)',
              lineHeight: 1.25,
              marginBottom: '1.25rem',
            }}
          >
            A library that feels as good as the books inside it
          </h2>
          <p
            style={{
              fontSize: '0.9375rem',
              color: 'var(--muted)',
              lineHeight: 1.75,
              maxWidth: '28rem',
              marginBottom: '2rem',
            }}
          >
            Omnion was built with the same care and attention to detail as the
            books it holds. No clutter, no noise — just your reading life,
            beautifully presented.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            {[
              'Add books in seconds with title, author & status',
              'Filter by reading status or custom tags',
              'Secure account — your data is private',
            ].map((item) => (
              <div
                key={item}
                style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}
              >
                <span
                  style={{
                    width: '1.25rem',
                    height: '1.25rem',
                    minWidth: '1.25rem',
                    borderRadius: '50%',
                    background: 'var(--amber)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.625rem',
                    color: 'white',
                    marginTop: '0.15rem',
                    fontWeight: 700,
                  }}
                >
                  ✓
                </span>
                <span style={{ fontSize: '0.9375rem', color: 'var(--muted)', lineHeight: 1.5 }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────── */}
      <footer className="layout-footer">
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontWeight: 600,
            fontSize: '1.25rem',
            color: 'rgba(241, 245, 249, 0.9)',
          }}
        >
          Omnion
        </span>
        <p
          style={{
            fontSize: '0.8125rem',
            color: 'rgba(203, 213, 225, 0.5)',
            letterSpacing: '0.04em',
          }}
        >
          Your personal library, always with you.
        </p>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <Link
            href="/login"
            style={{
              fontSize: '0.8125rem',
              color: 'rgba(203, 213, 225, 0.6)',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
          >
            Sign In
          </Link>
          <Link
            href="/register"
            style={{
              fontSize: '0.8125rem',
              color: 'var(--amber-light)',
              textDecoration: 'none',
              fontWeight: 500,
            }}
          >
            Get Started
          </Link>
        </div>
      </footer>
    </main>
  );
}
