'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { scholarships } from './scholarships-data';
import { daysLeft, matchesDeadline } from '../../lib/deadlines';
import DateLeaf from '../components/DateLeaf';

const CALENDAR_URL = '/api/scholarships/calendar.ics';
const formatDate = (isoDate) =>
  new Date(isoDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

// Display name per country code, taken from the data ('Various' for the multi-country entries).
const countryNames = Object.fromEntries([...scholarships].reverse().map((s) => [s.countryCode, s.country]));
const getCountryLabel = (code) => countryNames[code] || code;

const FUNDING = { 'fully-funded': 'Fully funded', partial: 'Partly funded', stipend: 'Stipend' };
const LEVELS = ['Bachelors', 'Masters', 'PhD'];
const isLevel = (value) => LEVELS.some((l) => l.toLowerCase() === value);

// initialNow: the time the page was rendered on the server, so the prerendered HTML already sorts and labels
// deadlines correctly; the clock is read again after mount.
export default function ScholarshipsList({ initialNow }) {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ country: '', level: '', field: '', funding: '' });
  const [sort, setSort] = useState('deadline');
  const [savedIds, setSavedIds] = useState([]);
  const [view, setView] = useState('all'); // all | open | soon | saved
  const [now, setNow] = useState(initialNow);

  useEffect(() => {
    // Deliberate post-mount read of the clock/URL/localStorage (not available while prerendering).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(Date.now());
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    if (q) setSearch(q);
    const level = params.get('level');
    if (isLevel(level)) setFilters((prev) => ({ ...prev, level }));
    if (params.get('deadline') === '30d') setView('soon');
    if (params.get('deadline') === 'open') setView('open');
    try {
      // Drop ids of entries that have since been removed from the list.
      const saved = JSON.parse(localStorage.getItem('civora-saved') || '[]');
      setSavedIds(saved.filter((id) => scholarships.some((s) => s.id === id)));
    } catch {}
  }, []);

  // Keep the address bar shareable: ?q=, ?level= and ?deadline= mirror the search box, level filter and tab.
  // Declared after the effect above, so on first load the query string has been read before this rewrites it.
  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set('q', search);
    if (filters.level) params.set('level', filters.level);
    if (view === 'open') params.set('deadline', 'open');
    if (view === 'soon') params.set('deadline', '30d');
    const query = params.toString();
    window.history.replaceState(null, '', query ? `?${query}` : window.location.pathname);
  }, [search, filters.level, view]);

  const toggleSave = (id) => {
    setSavedIds(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      try { localStorage.setItem('civora-saved', JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearAllFilters = () => {
    setFilters({ country: '', level: '', field: '', funding: '' });
  };

  const hasActiveFilters = filters.country || filters.level || filters.field || filters.funding;

  const uniqueCountries = useMemo(() => {
    const codes = [...new Set(scholarships.map(s => s.countryCode))];
    return codes.sort((a, b) => getCountryLabel(a).localeCompare(getCountryLabel(b)));
  }, []);

  const filtered = useMemo(() => {
    let result = scholarships;

    if (view === 'saved') {
      result = result.filter(s => savedIds.includes(s.id));
    } else if (view === 'soon') {
      result = result.filter(s => matchesDeadline(s, '30d', now));
    } else if (view === 'open') {
      result = result.filter(s => matchesDeadline(s, 'open', now));
    }

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.country.toLowerCase().includes(q) ||
        s.field.toLowerCase().includes(q) ||
        s.organizer.toLowerCase().includes(q)
      );
    }

    if (filters.country) result = result.filter(s => s.countryCode === filters.country);
    if (filters.level) result = result.filter(s => s.level.some(l => l.toLowerCase() === filters.level));
    if (filters.funding) result = result.filter(s => s.fundingType === filters.funding);

    if (sort === 'deadline') {
      // Soonest upcoming first, then the ones without a single date, then the passed ones.
      const rank = (s) => !s.deadlineDate ? 1 : daysLeft(s, now) < 0 ? 2 : 0;
      result = [...result].sort((a, b) =>
        rank(a) - rank(b) || new Date(a.deadlineDate) - new Date(b.deadlineDate));
    } else {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [search, filters, sort, view, savedIds, now]);

  const closingSoon = scholarships.filter(s => matchesDeadline(s, '30d', now));
  const openNow = scholarships.filter(s => matchesDeadline(s, 'open', now));
  // Saved scholarships that still have a dated, upcoming deadline: the ones a calendar export can hold.
  const exportableIds = savedIds.filter(id => {
    const s = scholarships.find(x => x.id === id);
    return s && s.deadlineDate && daysLeft(s, now) >= 0;
  });

  const views = [['all', 'All', scholarships.length], ['open', 'Not closed', openNow.length], ['soon', 'Closing in 30 days', closingSoon.length], ['saved', 'Saved', savedIds.length]];
  const reset = () => { setSearch(''); clearAllFilters(); setView('all'); };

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
      <header className="masthead">
      <h1>Scholarships</h1>
      <p className="lede">
        {scholarships.length} programmes that take students from Nepal. Each one shows when it was last checked against its official source.
      </p>

      <div className="finder">
        <input className="field" type="search" aria-label="Search scholarships" placeholder="Name, country or field" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="field" aria-label="Filter by country" value={filters.country} onChange={(e) => updateFilter('country', e.target.value)}>
          <option value="">All countries</option>
          {uniqueCountries.map(code => <option key={code} value={code}>{getCountryLabel(code)}</option>)}
        </select>
        <select className="field" aria-label="Filter by level" value={filters.level} onChange={(e) => updateFilter('level', e.target.value)}>
          <option value="">All levels</option>
          {LEVELS.map(l => <option key={l} value={l.toLowerCase()}>{l}</option>)}
        </select>
        <select className="field" aria-label="Filter by funding" value={filters.funding} onChange={(e) => updateFilter('funding', e.target.value)}>
          <option value="">Any funding</option>
          {Object.entries(FUNDING).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
        <select className="field" aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="deadline">Soonest first</option>
          <option value="name">A to Z</option>
        </select>
      </div>
      </header>

      <div className="tabs" role="group" aria-label="Show">
        {views.map(([value, label, count]) => (
          <button key={value} aria-pressed={view === value} onClick={() => setView(value)}>{label} <span>{count}</span></button>
        ))}
      </div>

      <p className="result-line">
        <span role="status">{filtered.length === 1 ? '1 scholarship' : `${filtered.length} scholarships`}</span>
        {(hasActiveFilters || search) && <button className="text-button" onClick={() => { setSearch(''); clearAllFilters(); }}>Clear filters</button>}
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
                  <p>Covers: {s.covers.join(', ')}.</p>
                  <p className="fine">Deadline: {s.deadline}{s.lastVerified ? `. Checked ${formatDate(s.lastVerified)}` : '. Not fully confirmed yet'}</p>
                </div>
                <div className="listing-actions">
                  <button className="btn-quiet" aria-pressed={saved} onClick={() => toggleSave(s.id)} aria-label={`${saved ? 'Remove' : 'Save'} ${s.name}`}>{saved ? 'Saved' : 'Save'}</button>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="btn" aria-label={`Official site of ${s.name}`}>Official site</a>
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
