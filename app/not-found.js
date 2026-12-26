import Link from 'next/link';

export const metadata = {
  title: 'Page not found',
  description: 'The page you are looking for does not exist.',
  robots: { index: false },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <main className="container page">
      <header className="masthead">
        <h1>There is no page here</h1>
        <p className="lede">The scholarship may have been taken off the list, or the address is mistyped.</p>
        <div className="actions">
          <Link href="/scholarships" className="btn">All scholarships</Link>
          <Link href="/" className="btn-quiet">Home</Link>
        </div>
      </header>
    </main>
  );
}
