'use client';

import { useSyncExternalStore } from 'react';
import { dayLabel, daysLeft, nepalDay } from '../../lib/deadlines';

const format = (isoDate, options) => new Date(isoDate).toLocaleDateString('en-US', { ...options, timeZone: 'UTC' });

// The page may have been rendered on an earlier day, so the visitor's own clock takes over after loading,
// and again when they come back to a tab left open overnight.
const onReturn = (check) => {
  document.addEventListener('visibilitychange', check);
  return () => document.removeEventListener('visibilitychange', check);
};
function useDaysLeft(scholarship, renderedAt) {
  const elapsed = useSyncExternalStore(onReturn, () => nepalDay(Date.now()) - nepalDay(renderedAt), () => 0);
  const days = daysLeft(scholarship, renderedAt);
  return days === null ? null : days - elapsed;
}

function daysText(days) {
  // The day is over in Nepal, but it may not be where the organiser is.
  if (days === -1) return 'Check the site';
  if (days < 0) return 'Closed';
  if (days === 0) return 'Closes today';
  if (days === 1) return '1 day left';
  return `${days} days left`;
}

export function DaysLeft({ scholarship, now }) {
  return daysText(useDaysLeft(scholarship, now));
}

// A deadline as a leaf torn off a wall calendar.
export default function DateLeaf({ scholarship, now, large = false }) {
  const days = useDaysLeft(scholarship, now);
  const state = days === null ? 'undated' : days < 0 ? 'passed' : 'open';
  return (
    <div className={`leaf ${state} ${large ? 'large' : ''}`}>
      {days === null ? (
        <><span className="leaf-month">Date</span><span className="leaf-word">Varies</span></>
      ) : (
        <>
          <span className="leaf-month">{format(scholarship.deadlineDate, { month: 'short', year: '2-digit' }).replace(' ', " ’")}</span>
          <span className="leaf-day">{dayLabel(scholarship)}</span>
          <span className="leaf-note">{daysText(days)}</span>
        </>
      )}
    </div>
  );
}
