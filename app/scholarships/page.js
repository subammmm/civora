import ScholarshipsList from './ScholarshipsList';
import { scholarships } from './scholarships-data';
import { pageOpenGraph } from '../../lib/open-graph';

// Only what the list shows or searches: the rest is on each scholarship's own page.
const entries = scholarships.map(({ id, name, country, countryCode, organizer, level, field, fundingType, covers, deadline, deadlineDate, lastVerified, url }) =>
  ({ id, name, country, countryCode, organizer, level, field, fundingType, covers, deadline, deadlineDate, lastVerified, url }));

// The prerendered list is sorted and labelled by days left: re-render daily so it does not freeze at build time.
export const revalidate = 86400;

const title = 'Scholarships Database';
const description = 'Discover and compare scholarships tailored for Nepali students worldwide.';
export const metadata = { title, description, openGraph: pageOpenGraph(title, description) };

export default function ScholarshipsPage() {
  // Server-rendered and revalidated daily, so reading the clock here is intended.
  const now = new Date().getTime();
  return <ScholarshipsList scholarships={entries} initialNow={now} />;
}
