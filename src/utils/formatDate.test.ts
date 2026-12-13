import { formatDate } from './formatDate';

describe('formatDate', () => {
  it('formats an API date as day, short month and year', () => {
    expect(formatDate('2026-12-13T05:05:00Z')).toBe('13 Dec 2026');
  });

  it('uses the UTC date, so it does not change with the time zone', () => {
    expect(formatDate('2026-01-01T23:30:00Z')).toBe('1 Jan 2026');
  });

  it('returns an empty string for an invalid date', () => {
    expect(formatDate('not a date')).toBe('');
  });
});
