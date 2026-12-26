// Deadline helpers shared by the pages, the API and the calendar feed.

const DAY = 24 * 60 * 60 * 1000;

export const DEADLINE_FILTERS = ['open', 'passed', '30d'];

// The current date in Nepal (UTC+5:45), as the number of days since 1970.
export const nepalDay = (now) => Math.floor((now + (5 * 60 + 45) * 60 * 1000) / DAY);

// Whole days until the deadline, counted in Nepal's calendar: 0 on the day itself, negative once passed.
// null when the scholarship has no single deadline date.
export function daysLeft(scholarship, now) {
  if (!scholarship.deadlineDate) return null;
  return Date.parse(scholarship.deadlineDate) / DAY - nepalDay(now);
}

// A ~ in the deadline text marks a date the organiser has not confirmed yet.
export const dayLabel = (scholarship) =>
  `${scholarship.deadline.includes('~') ? '~' : ''}${Number(scholarship.deadlineDate.slice(8))}`;

// filter is one of DEADLINE_FILTERS. Scholarships without a date count as open, never as closing soon.
export function matchesDeadline(scholarship, filter, now) {
  const days = daysLeft(scholarship, now);
  if (filter === 'passed') return days !== null && days < 0;
  if (filter === '30d') return days !== null && days >= 0 && days <= 30;
  return days === null || days >= 0;
}
