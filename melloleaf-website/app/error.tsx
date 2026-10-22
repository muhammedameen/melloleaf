'use client';

import Link from 'next/link';

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{ backgroundColor: '#0A0B1E' }}
    >
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 400,
          height: 300,
          background: 'radial-gradient(ellipse, rgba(192,132,252,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <h1
        className="font-heading"
        style={{ fontWeight: 600, fontSize: 'clamp(22px, 4vw, 28px)', color: '#F5F3FF' }}
      >
        Something went wrong.
      </h1>
      <p
        style={{ fontFamily: 'Inter,sans-serif', fontSize: 16, color: '#9B8EC4', marginTop: 12, maxWidth: 340 }}
      >
        We are looking into it. Try refreshing the page.
      </p>
      <div style={{ display: 'flex', gap: 12, marginTop: 32, flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          onClick={reset}
          style={{
            background: '#C084FC',
            color: '#0A0B1E',
            borderRadius: 999,
            padding: '14px 32px',
            fontFamily: 'var(--font-heading),sans-serif',
            fontWeight: 700,
            fontSize: 15,
            border: 'none',
            cursor: 'pointer',
          }}
        >
          Try again
        </button>
        <Link
          href="/"
          style={{
            border: '1px solid rgba(192,132,252,0.3)',
            color: '#A78BFA',
            borderRadius: 999,
            padding: '14px 32px',
            fontFamily: 'var(--font-heading),sans-serif',
            fontWeight: 600,
            fontSize: 15,
            textDecoration: 'none',
          }}
        >
          Go home
        </Link>
      </div>
    </main>
  );
}
