'use client';

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { daysLeft, matchesDeadline } from '../../lib/deadlines';
import DateLeaf from '../components/DateLeaf';
import MountainScene from '../components/MountainScene';

const CALENDAR_URL = '/api/scholarships/calendar.ics';
const formatDate = (isoDate) =>
  new Date(isoDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

const FUNDING = { 'fully-funded': 'Fully funded', partial: 'Partly funded', stipend: 'Stipend' };
const LEVELS = ['Bachelors', 'Masters', 'PhD'];
const ALIASES = { usa: 'United States of America US', uk: 'United Kingdom Britain England Scotland', uae: 'United Arab Emirates', 'south-korea': 'Korea' };
const searchText = (s) => [s.name, s.id, s.country, ALIASES[s.countryCode], s.field, s.organizer, ...s.level].join(' ').toLowerCase();

// What a student has to pay is never cut short, so it gets its own line.
const isLimit = (text) => /not (covered|paid)|must pay/i.test(text);

const DEFAULTS = { q: '', country: '', level: '', funding: '', deadline: 'all', sort: 'deadline' };
const toQuery = (state) => new URLSearchParams(Object.entries(state).filter(([key, value]) => value !== DEFAULTS[key])).toString();

// Tells the list when the address changes, without making the whole list wait for the address.
function AddressWatcher({ onChange }) {
  const query = useSearchParams().toString();
  useEffect(() => onChange(query), [query, onChange]);
  return null;
}

// initialNow: the time the page was rendered on the server, so the prerendered HTML already sorts and labels
// deadlines correctly; the clock is read again after mount.
export default function ScholarshipsList({ scholarships, initialNow }) {
  const [state, setState] = useState(DEFAULTS);
  const [savedIds, setSavedIds] = useState([]);
  const [now, setNow] = useState(initialNow);

  const countries = useMemo(() => Object.entries(Object.fromEntries([...scholarships].reverse().map((s) => [s.countryCode, s.country])))
    .sort((a, b) => a[1].localeCompare(b[1])), [scholarships]);

  // Ids of entries that have since been removed from the list are dropped.
  const readSaved = useCallback(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('civora-saved') || '[]');
      return saved.filter((id) => scholarships.some((s) => s.id === id));
    } catch { return null; } // storage is blocked or damaged
  }, [scholarships]);

  useEffect(() => {
    // Deliberate post-mount read of the clock and localStorage (not available while prerendering).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(Date.now());
    const sync = () => setSavedIds(readSaved() ?? []);
    sync();
    window.addEventListener('storage', sync); // saved in another tab
    return () => window.removeEventListener('storage', sync);
  }, [readSaved]);

  // The address and the filters mirror each other, so a view can be shared and the menu link resets the list.
  const written = useRef(null); // the last query put in or read from the address bar
  const readAddress = useCallback((query) => {
    // Skip our own writes, and ones that further typing has already replaced
    if (query === written.current || query !== new URLSearchParams(window.location.search).toString()) return;
    written.current = query;
    const params = new URLSearchParams(query);
    const allowed = {
      country: countries.map(([code]) => code),
      level: LEVELS.map((level) => level.toLowerCase()),
      funding: Object.keys(FUNDING),
      deadline: ['open', '30d', 'saved'],
      sort: ['name'],
    };
    const next = { ...DEFAULTS, q: params.get('q') ?? '' };
    for (const [key, values] of Object.entries(allowed)) if (values.includes(params.get(key))) next[key] = params.get(key);
    setState(next);
  }, [countries]);

  const update = (changes) => {
    const next = { ...state, ...changes };
    setState(next);
    written.current = toQuery(next);
    window.history.replaceState(null, '', written.current ? `?${written.current}` : window.location.pathname);
  };

  const toggleSave = (id) => {
    const saved = readSaved() ?? savedIds;
    const next = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id];
    try { localStorage.setItem('civora-saved', JSON.stringify(next)); } catch {}
    setSavedIds(next);
  };

  const { q, country, level, funding, deadline: view, sort } = state;
  const filtered = useMemo(() => {
    let result = scholarships;

    if (view === 'saved') result = result.filter((s) => savedIds.includes(s.id));
    else if (view !== 'all') result = result.filter((s) => matchesDeadline(s, view, now));

    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length) result = result.filter((s) => words.every((word) => searchText(s).includes(word)));
    if (country) result = result.filter((s) => s.countryCode === country);
    if (level) result = result.filter((s) => s.level.some((l) => l.toLowerCase() === level));
    if (funding) result = result.filter((s) => s.fundingType === funding);

    if (sort === 'deadline') {
      // Soonest upcoming first, then the ones without a single date, then the passed ones.
      const rank = (s) => !s.deadlineDate ? 1 : daysLeft(s, now) < 0 ? 2 : 0;
      result = [...result].sort((a, b) =>
        rank(a) - rank(b) || new Date(a.deadlineDate) - new Date(b.deadlineDate));
    } else {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [scholarships, q, country, level, funding, sort, view, savedIds, now]);

  const closingSoon = scholarships.filter(s => matchesDeadline(s, '30d', now));
  const openNow = scholarships.filter(s => matchesDeadline(s, 'open', now));
  // Saved scholarships that still have a dated, upcoming deadline: the ones a calendar export can hold.
  const exportableIds = savedIds.filter(id => {
    const s = scholarships.find(x => x.id === id);
    return s && s.deadlineDate && daysLeft(s, now) >= 0;
  });

  const views = [['all', 'All', scholarships.length], ['open', 'Not closed', openNow.length], ['30d', 'Closing in 30 days', closingSoon.length], ['saved', 'Saved', savedIds.length]];
  const reset = () => update(DEFAULTS);

  // Sorted by deadline, the list reads like a calendar: one page per month.
  const groupOf = (s) => {
    if (sort !== 'deadline') return '';
    if (!s.deadlineDate) return 'No single date';
    if (daysLeft(s, now) < 0) return 'Closed for this round';
    return new Date(s.deadlineDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  };
  const groups = [];
  for (const s of filtered) {
    const title = groupOf(s);
    if (groups.at(-1)?.title !== title) groups.push({ title, items: [] });
    groups.at(-1).items.push(s);
  }

  return (
    <main className="container page">
      <Suspense><AddressWatcher onChange={readAddress} /></Suspense>
      <header className="masthead with-art">
      <div className="masthead-art"><MountainScene /></div>
      <h1>Scholarships</h1>
      <p className="lede">
        {scholarships.length} programmes that take students from Nepal. Each one shows when it was last checked against its official source.
      </p>

      <div className="finder">
        <input className="field" type="search" aria-label="Search scholarships" placeholder="Name, country or field" value={q} onChange={(e) => update({ q: e.target.value })} />
        <select className="field" aria-label="Filter by country" value={country} onChange={(e) => update({ country: e.target.value })}>
          <option value="">All countries</option>
          {countries.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
        </select>
        <select className="field" aria-label="Filter by level" value={level} onChange={(e) => update({ level: e.target.value })}>
          <option value="">All levels</option>
          {LEVELS.map(l => <option key={l} value={l.toLowerCase()}>{l}</option>)}
        </select>
        <select className="field" aria-label="Filter by funding" value={funding} onChange={(e) => update({ funding: e.target.value })}>
          <option value="">Any funding</option>
          {Object.entries(FUNDING).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
        <select className="field" aria-label="Sort by" value={sort} onChange={(e) => update({ sort: e.target.value })}>
          <option value="deadline">Soonest first</option>
          <option value="name">A to Z</option>
        </select>
      </div>
      </header>

      <div className="tabs" role="group" aria-label="Show">
        {views.map(([value, label, count]) => (
          <button key={value} aria-pressed={view === value} onClick={() => update({ deadline: value })}>{label} <span>{count}</span></button>
        ))}
      </div>

      <p className="result-line">
        <span role="status">{filtered.length === 1 ? '1 scholarship' : `${filtered.length} scholarships`}</span>
        {(q || country || level || funding) && <button className="text-button" onClick={() => update({ q: '', country: '', level: '', funding: '' })}>Clear filters</button>}
        {view === 'saved' && exportableIds.length > 0 && <a href={`${CALENDAR_URL}?ids=${exportableIds.join(',')}`} download>Add saved deadlines to my calendar</a>}
      </p>

      {filtered.length > 0 ? (
        groups.map(({ title, items }) => (
        <section key={title} className={title ? 'month' : 'month untitled'} aria-label={title || 'All, A to Z'}>
          {title && <h2 className="month-name">{title}<span>{items.length}</span></h2>}
        <ul className="listing">
          {items.map(s => {
            const days = daysLeft(s, now);
            const saved = savedIds.includes(s.id);
            return (
              <li key={s.id} className={days !== null && days < 0 ? 'passed' : ''}>
                <DateLeaf scholarship={s} now={now} />
                <div>
                  <h3><Link href={`/scholarships/${s.id}`} prefetch={false}>{s.name}</Link></h3>
                  <p className="facts">{s.country}. {s.level.join(', ')}. <b>{FUNDING[s.fundingType]}</b></p>
                  <p className="covers">Covers: {s.covers.filter((text) => !isLimit(text)).join(', ')}.</p>
                  {s.covers.some(isLimit) && <p><b>Note:</b> {s.covers.filter(isLimit).join('. ')}.</p>}
                  <p className="fine">Deadline: {s.deadline}</p>
                  <p className="fine">{s.lastVerified ? `Checked ${formatDate(s.lastVerified)}` : 'Not fully confirmed yet'}</p>
                </div>
                <div className="listing-actions">
                  <button className="btn-quiet" aria-pressed={saved} onClick={() => toggleSave(s.id)} aria-label={`${saved ? 'Remove' : 'Save'} ${s.name}`}>{saved ? 'Saved' : 'Save'}</button>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="btn-quiet" aria-label={`Official site of ${s.name}`}>Official site</a>
                </div>
              </li>
            );
          })}
        </ul>
        </section>
        ))
      ) : (
        <div className="empty">
          <h2>{view === 'saved' && savedIds.length === 0 ? 'Nothing saved yet' : 'Nothing matches'}</h2>
          <p>{view === 'saved' && savedIds.length === 0 ? 'Press Save on a scholarship and it stays here, on this device.' : 'Try a shorter search, or take a filter off.'}</p>
          <button className="btn" onClick={reset}>Show all scholarships</button>
        </div>
      )}

      <p className="fine">
        A date with ~ has not been confirmed by the organiser yet. Always check the official site before you apply.
        {' '}Follow along: <a href={CALENDAR_URL}>calendar feed of open deadlines</a>, <a href="/feed.xml">news feed of changes</a>.
      </p>
    </main>
  );
}
