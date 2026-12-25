export default function LegalPageLayout({ title, lastUpdated, children }) {
  return (
    <main className="container page prose">
      <header className="masthead">
        <h1>{title}</h1>
        <p className="lede">Last updated: {lastUpdated}</p>
      </header>
      {children}
    </main>
  );
}
