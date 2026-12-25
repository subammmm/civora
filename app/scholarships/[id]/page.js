import Link from 'next/link';
import { notFound } from 'next/navigation';
import { scholarships } from '../scholarships-data';
import DateLeaf from '../../components/DateLeaf';
import { daysLeft } from '../../../lib/deadlines';
import { SITE_URL } from '../../../lib/site';

// "Days left" is rendered on the server: re-render daily so it does not freeze at build time.
export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return scholarships.map((s) => ({ id: s.id }));
}

const find = (id) => scholarships.find((s) => s.id === id);
const fundingLabel = { 'fully-funded': 'Fully funded', partial: 'Partly funded', stipend: 'Stipend' };
const formatDate = (isoDate) =>
  new Date(isoDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export async function generateMetadata({ params }) {
  const s = find((await params).id);
  if (!s) return {};
  const description = `${s.name} (${s.organizer}): ${s.level.join(', ')} in ${s.country}. Deadline: ${s.deadline}.`;
  return {
    title: s.name,
    description,
    openGraph: { title: s.name, description, url: './', type: 'article', siteName: 'Civora', images: ['/assets/og-image.jpg'] },
  };
}

export default async function ScholarshipPage({ params }) {
  const s = find((await params).id);
  if (!s) notFound();

  // Server-rendered and revalidated daily, so reading the clock here is intended.
  const now = new Date().getTime();
  const days = daysLeft(s, now);
  const pageUrl = `${SITE_URL}/scholarships/${s.id}`;

  // A scholarship is a grant, not a course, so this is a MonetaryGrant. schema.org has no deadline property
  // for grants (applicationDeadline belongs to programmes), so the deadline is stated in the description.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MonetaryGrant',
    name: s.name,
    description: `${s.description} Application deadline: ${s.deadline}.`,
    url: pageUrl,
    sameAs: s.url,
    funder: { '@type': 'Organization', name: s.organizer },
  };

  return (
    <main className="container page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <header className={`masthead ${days !== null && days >= 0 ? '' : 'calm'}`}>
      <p><Link href="/scholarships">All scholarships</Link></p>
      <div className="record">
        <DateLeaf scholarship={s} now={now} large />
        <div>
          <h1>{s.name}</h1>
          <p className="lede">{s.organizer}, {s.country}</p>
          <div className="actions">
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="btn">Go to the official site</a>
            {days !== null && days >= 0 && <a href={`/api/scholarships/calendar.ics?ids=${s.id}`} download className="btn-quiet">Add to my calendar</a>}
          </div>
        </div>
      </div>
      </header>

      <div className="record-body">
        <div className="prose">
          <p className="summary">{s.description}</p>
          <h2>Who can apply</h2>
          <ul>{s.eligibility.map((e) => <li key={e}>{e}</li>)}</ul>
          <h2>What it pays for</h2>
          <ul>{s.covers.map((c) => <li key={c}>{c}</li>)}</ul>
          <p>Getting ready? Start with the <Link href="/resources">guides</Link>.</p>
        </div>
        <dl className="facts-list">
          <div><dt>Deadline</dt><dd>{s.deadline}{s.deadline.includes('~') && <small>~ marks a date the organiser has not confirmed yet.</small>}{days !== null && days < 0 && <small>Check the official site for the next round.</small>}</dd></div>
          <div><dt>Funding</dt><dd>{fundingLabel[s.fundingType]}</dd></div>
          <div><dt>Level</dt><dd>{s.level.join(', ')}</dd></div>
          <div><dt>Field</dt><dd>{s.field}</dd></div>
          <div>
            <dt>Checked</dt>
            <dd>
              {s.lastVerified ? <>{formatDate(s.lastVerified)}, against the official site</> : 'Not fully confirmed against the official site yet'}
              {s.source && s.source !== s.url && <> (<a href={s.source} target="_blank" rel="noopener noreferrer">source</a>)</>}
              <small>Always confirm on the official site before you apply.</small>
            </dd>
          </div>
        </dl>
      </div>
    </main>
  );
}
