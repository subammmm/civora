'use client';

import { useState } from 'react';
import Link from 'next/link';
import MountainScene from './MountainScene';

// Weeks start on Sunday and Saturday is the day off, as on a calendar in Nepal.
const WEEKDAYS = [['Sunday', 'आइत'], ['Monday', 'सोम'], ['Tuesday', 'मंगल'], ['Wednesday', 'बुध'], ['Thursday', 'बिही'], ['Friday', 'शुक्र'], ['Saturday', 'शनि']];
const MONTHS_NE = ['जनवरी', 'फेब्रुअरी', 'मार्च', 'अप्रिल', 'मे', 'जुन', 'जुलाई', 'अगस्ट', 'सेप्टेम्बर', 'अक्टोबर', 'नोभेम्बर', 'डिसेम्बर'];

// items: upcoming deadlines, soonest first, as { id, name, country, date: 'YYYY-MM-DD', day: '3' or '~3' }
export default function DeadlineCalendar({ items }) {
  const months = [...new Set(items.map((item) => item.date.slice(0, 7)))];
  const [index, setIndex] = useState(0);
  const month = months[index];
  if (!month) return null;

  const [year, number] = month.split('-').map(Number);
  const first = new Date(Date.UTC(year, number - 1, 1));
  const length = new Date(Date.UTC(year, number, 0)).getUTCDate();
  const title = first.toLocaleDateString('en-US', { month: 'long', timeZone: 'UTC' });
  const inMonth = items.filter((item) => item.date.startsWith(month));
  const onDay = (day) => inMonth.filter((item) => Number(item.date.slice(8)) === day);

  const weeks = [];
  for (let day = 1 - first.getUTCDay(); day <= length; day += 7) {
    weeks.push(Array.from({ length: 7 }, (_, i) => (day + i >= 1 && day + i <= length ? day + i : null)));
  }

  return (
    <section className="patro" aria-label="Deadline calendar">
      <MountainScene />
      <header>
        <button type="button" onClick={() => setIndex(Math.max(index - 1, 0))} aria-disabled={index === 0} aria-label="Previous month with deadlines">←</button>
        <h2 aria-live="polite">{title} <span>{year}</span><small lang="ne">{MONTHS_NE[number - 1]}</small></h2>
        <button type="button" onClick={() => setIndex(Math.min(index + 1, months.length - 1))} aria-disabled={index === months.length - 1} aria-label="Next month with deadlines">→</button>
      </header>
      <table>
        <thead>
          <tr>{WEEKDAYS.map(([en, ne]) => <th key={en} scope="col" abbr={en} lang="ne">{ne}</th>)}</tr>
        </thead>
        <tbody>
          {weeks.map((week, i) => (
            <tr key={i}>
              {week.map((day, j) => {
                const due = day ? onDay(day) : [];
                return (
                  <td key={j} className={due.length ? 'due' : ''}>
                    {due.length
                      ? <a href={`#due-${due[0].id}`} aria-label={`${title} ${day}: ${due.map((item) => item.name).join(', ')}`}>{day}</a>
                      : day}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <ul>
        {inMonth.map((item) => (
          <li key={item.id} id={`due-${item.id}`}>
            <Link href={`/scholarships/${item.id}`} prefetch={false}>
              <b>{item.day}</b>
              <span>{item.name}<small>{item.country}</small></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
