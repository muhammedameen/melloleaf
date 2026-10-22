import Link from 'next/link';

export default function NotFound() {
  return (
    <main
      className="min-h-screen flex flex-col items-center px-6 text-center"
      style={{ backgroundColor: '#0A0B1E', paddingTop: 140 }}
    >
      {/* Decorative glow */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: 80,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 400,
          height: 300,
          background: 'radial-gradient(ellipse, rgba(192,132,252,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        className="font-heading relative"
        style={{
          fontSize: 'clamp(80px, 15vw, 120px)',
          fontWeight: 800,
          lineHeight: 1,
          background: 'linear-gradient(135deg, #C084FC, #A78BFA)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        404
      </div>
      <h1
        className="font-heading"
        style={{ fontWeight: 600, fontSize: 'clamp(22px, 4vw, 32px)', color: '#F5F3FF', marginTop: 24 }}
      >
        This page doesn&apos;t exist.
      </h1>
      <p
        style={{ fontFamily: 'Inter,sans-serif', fontSize: 16, color: '#9B8EC4', marginTop: 12, maxWidth: 360 }}
      >
        But a great night&apos;s sleep does. Let&apos;s get you back on track.
      </p>
      <div style={{ display: 'flex', gap: 12, marginTop: 32, flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link
          href="/"
          style={{
            background: '#C084FC',
            color: '#0A0B1E',
            borderRadius: 999,
            padding: '14px 32px',
            fontFamily: 'var(--font-heading),sans-serif',
            fontWeight: 700,
            fontSize: 15,
            textDecoration: 'none',
          }}
        >
          Back to Home
        </Link>
        <Link
          href="/sleep-quiz"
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
          Take the Sleep Quiz →
        </Link>
      </div>
      {/* Stars */}
      {[
        { top: '15%', left: '10%', size: 4 },
        { top: '25%', right: '12%', size: 3 },
        { top: '60%', left: '5%', size: 2 },
        { top: '70%', right: '8%', size: 3 },
      ].map((star, i) => (
        <div
          key={i}
          aria-hidden
          style={{
            position: 'fixed',
            top: star.top,
            left: (star as { left?: string }).left,
            right: (star as { right?: string }).right,
            width: star.size,
            height: star.size,
            borderRadius: '50%',
            background: '#A78BFA',
            opacity: 0.4,
          }}
        />
      ))}
    </main>
  );
}
