'use client';

import Link from 'next/link';

export default function Error({ reset }) {
  return (
    <main className="container page">
      <header className="masthead">
        <h1>This page did not load</h1>
        <p className="lede">Something went wrong on our side. Trying again often works.</p>
        <div className="actions">
          <button onClick={() => reset()} className="btn">Try again</button>
          <Link href="/scholarships" className="btn-quiet">All scholarships</Link>
        </div>
      </header>
    </main>
  );
}
