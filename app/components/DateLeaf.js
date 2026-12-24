import { daysLeft } from '../../lib/deadlines';

const format = (isoDate, options) => new Date(isoDate).toLocaleDateString('en-US', { ...options, timeZone: 'UTC' });

export function daysText(days) {
  if (days === 0) return 'Closes today';
  if (days === 1) return '1 day left';
  return `${days} days left`;
}

// A deadline as a leaf torn off a wall calendar.
export default function DateLeaf({ scholarship, now, large = false }) {
  const days = daysLeft(scholarship, now);
  const state = days === null ? 'undated' : days < 0 ? 'passed' : 'open';
  return (
    <div className={`leaf ${state} ${large ? 'large' : ''}`}>
      {days === null ? (
        <><span className="leaf-month">Date</span><span className="leaf-word">Varies</span></>
      ) : (
        <>
          <span className="leaf-month">{format(scholarship.deadlineDate, { month: 'short', year: '2-digit' }).replace(' ', " ’")}</span>
          <span className="leaf-day">{format(scholarship.deadlineDate, { day: 'numeric' })}</span>
          <span className="leaf-note">{days < 0 ? 'Closed' : daysText(days)}</span>
        </>
      )}
    </div>
  );
}
