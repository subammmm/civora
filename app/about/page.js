import Link from 'next/link';
import MountainScene from '../components/MountainScene';
import { scholarships, countryCount } from '../scholarships/scholarships-data';
import { pageOpenGraph } from '../../lib/open-graph';

const title = 'About';
const description = 'Civora helps Nepali students find international scholarships and their official application pages. Who runs it and how entries are checked.';
export const metadata = { title, description, openGraph: pageOpenGraph(title, description) };

export default function AboutPage() {
  const verified = scholarships.filter((s) => s.lastVerified).length;
  const newest = new Date(scholarships.map((s) => s.lastVerified).filter(Boolean).sort().at(-1))
    .toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  return (
    <main className="container page">
      <header className="masthead with-art">
        <div className="masthead-art"><MountainScene /></div>
        <h1>About Civora</h1>
        <p className="lede">A free list of scholarships abroad, kept for students in Nepal.</p>
      </header>
      <div className="record-body">
      <div className="prose">
        <p>
          Hi, I&apos;m <strong>Shubham Dhakal</strong>, a Nepali student. Civora started as my own research notes and grew
          into a database that helps students find international scholarships and apply for them with confidence.
        </p>
        <p>
          Good information about scholarships should not depend on who you know. Everything here is free, and
          every entry links straight to the official application page, with no middlemen.
        </p>
        <h2>How entries are checked</h2>
        <p>
          {verified === scholarships.length
            ? 'Every entry has been checked against the official site and shows the date.'
            : `${verified} of the ${scholarships.length} entries have been checked against the official site, and each of those shows the date. The rest say that they are not fully confirmed yet.`}
          {' '}A date marked with ~ is one the organiser has not confirmed.
        </p>
        <h2>Something missing or wrong?</h2>
        <p>If you know a scholarship that should be here, or you see a mistake, please tell me.</p>
        <div className="actions">
          <Link href="/contact" className="btn">Send a message</Link>
          <a href="https://www.linkedin.com/in/shubhamdhakal" target="_blank" rel="noopener noreferrer" className="btn-quiet">Shubham on LinkedIn</a>
        </div>
      </div>
      <dl className="facts-list">
        <div><dt>Scholarships</dt><dd>{scholarships.length}</dd></div>
        <div><dt>Countries</dt><dd>{countryCount}</dd></div>
        <div><dt>Checked</dt><dd>{verified} of {scholarships.length}, last on {newest}</dd></div>
        <div><dt>Price</dt><dd>Free, with no account</dd></div>
        <div><dt>Deadlines</dt><dd><a href="/api/scholarships/calendar.ics">Calendar feed</a></dd></div>
      </dl>
      </div>
    </main>
  );
}
