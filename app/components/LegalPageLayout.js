export default function LegalPageLayout({ title, lastUpdated, children }) {
  return (
    <main className="container page prose">
      <h1>{title}</h1>
      <p className="lede">Last updated: {lastUpdated}</p>
      {children}
    </main>
  );
}
