import { scholarships } from "./scholarships/scholarships-data";
import { dayLabel, daysLeft, matchesDeadline } from "../lib/deadlines";
import { openGraph } from "../lib/open-graph";
import { DaysLeft } from "./components/DateLeaf";
import DeadlineCalendar from "./components/DeadlineCalendar";
import Link from "next/link";

// Static page with "days left" counters: re-render daily so they don't freeze at build time.
export const revalidate = 86400;

// On Vercel the layout's './' resolves to "/index" for the home page, so both URLs are set here.
export const metadata = {
  openGraph: { ...openGraph, url: "/" },
  alternates: { canonical: "/", types: { "application/atom+xml": "/feed.xml" } },
};

const GUIDES = [
  ["personal-statement", "Personal statement", "A five-part structure, and the mistakes that sink most drafts."],
  ["recommendation-letters", "Recommendation letters", "Who to ask, when to ask, and what to hand them."],
  ["english-tests", "IELTS, TOEFL or Duolingo", "What each costs, how long it takes, and the scores asked for."],
  ["nepal-tips", "Papers from Nepal", "Transcripts, attestation and bank documents, in order."],
];

const monthName = (isoDate) => new Date(isoDate).toLocaleDateString("en-US", { month: "long", timeZone: "UTC" });

export default function Home() {
  // Server-rendered and revalidated daily, so reading the clock here is intended.
  const now = new Date().getTime();

  const openNow = scholarships.filter((s) => matchesDeadline(s, "open", now));
  const dated = openNow
    .filter((s) => s.deadlineDate)
    .sort((a, b) => a.deadlineDate.localeCompare(b.deadlineDate));
  const undated = openNow.filter((s) => !s.deadlineDate);
  const fullyFunded = dated.filter((s) => s.fundingType === "fully-funded" && daysLeft(s, now) >= 0).slice(0, 6);

  const months = Map.groupBy(dated, (s) => s.deadlineDate.slice(0, 7));

  return (
    <main>
      <div className="hero-field">
      <div className="container hero">
        <div>
          <h1>{openNow.length} scholarships abroad are still ahead of you</h1>
          <p className="lede">For students in Nepal. Every deadline in one calendar, every link to the official site.</p>

          <form className="search-bar" action="/scholarships" method="get" role="search">
            <input type="search" name="q" aria-label="Search scholarships" placeholder="Name, country or field" />
            <button type="submit">Search</button>
          </form>

          <h2 className="hero-ask">I am applying for a</h2>
          <ul className="levels">
            {[["Bachelors", "Bachelor’s"], ["Masters", "Master’s"], ["PhD", "PhD"]].map(([level, label]) => (
              <li key={level}>
                <Link href={`/scholarships?deadline=open&level=${level.toLowerCase()}`}>
                  {label} <span>{openNow.filter((s) => s.level.includes(level)).length} ahead</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <DeadlineCalendar items={dated.map((s) => ({ id: s.id, name: s.name, country: s.country, date: s.deadlineDate, day: dayLabel(s) }))} />
      </div>
      </div>

      <section className="band" aria-labelledby="funded">
        <div className="container">
          <h2 id="funded">Fully funded, closing next</h2>
          <ul className="pages">
            {fullyFunded.map((s) => (
              <li key={s.id}>
                <Link href={`/scholarships/${s.id}`} prefetch={false}>
                  <span className="page-month">{monthName(s.deadlineDate)}</span>
                  <span className="page-left"><DaysLeft scholarship={{ deadlineDate: s.deadlineDate }} now={now} /></span>
                  <span className="page-day">{dayLabel(s)}</span>
                  <strong>{s.name}</strong>
                  <span className="page-place">{s.country}. {s.level.join(", ")}.</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/scholarships" className="btn">See all {scholarships.length} scholarships</Link>
        </div>
      </section>

      <section className="year" aria-labelledby="year">
        <div className="container">
          <h2 id="year">Every date ahead, month by month</h2>
          <p>A date with ~ has not been confirmed by the organiser yet.</p>
          <ol>
            {[...months].map(([month, items]) => (
              <li key={month}>
                <h3>{monthName(`${month}-01`)} <span>{month.slice(0, 4)}</span></h3>
                <ul>
                  {items.map((s) => (
                    <li key={s.id}>
                      <Link href={`/scholarships/${s.id}`} prefetch={false}><b>{dayLabel(s)}</b> {s.name}</Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div>
        {undated.length > 0 && (
          <section className="container undated" aria-labelledby="undated">
            <h2 id="undated">No single deadline</h2>
            <p>These depend on your university, course or year, so they are not on the calendar.</p>
            <ul className="lines">
              {undated.map((s) => (
                <li key={s.id}>
                  <Link href={`/scholarships/${s.id}`} prefetch={false}><strong>{s.name}</strong><span>{s.country}</span></Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <section className="guides" aria-labelledby="guides">
        <div className="container">
          <h2 id="guides">Before you apply</h2>
          <p>Short guides written for applicants from Nepal.</p>
          <ul>
            {GUIDES.map(([id, title, text]) => (
              <li key={id}>
                <Link href={`/resources#${id}`}><strong>{title}</strong><span>{text}</span></Link>
              </li>
            ))}
          </ul>
        </div>
        </section>
      </div>
    </main>
  );
}
