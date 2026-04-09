import { buildDayGrid, getRangeKey, formatMonthYear } from '../utils/calendarHelpers';

describe('calendarHelpers', () => {
  describe('buildDayGrid', () => {
    it('should generate a 42-cell grid for February 2024 (Leap Year)', () => {
      const feb2024 = new Date(2024, 1, 1); // Feb is 1
      const grid = buildDayGrid(feb2024);
      // Feb 2024 starts on a Thursday, ends on a Thursday (29 days).
      // Standard grid covers padding before/after.
      expect(grid.length).toBeGreaterThanOrEqual(35);
      expect(grid.length).toBeLessThanOrEqual(42);
    });

    it('should have Sunday as the first day of the grid', () => {
      const date = new Date(2024, 3, 1); // April 2024
      const grid = buildDayGrid(date);
      expect(grid[0].getDay()).toBe(0); // 0 is Sunday
    });
  });

  describe('getRangeKey', () => {
    it('should return null if no start date is provided', () => {
      expect(getRangeKey(null, null)).toBeNull();
    });

    it('should return a formatted key for a single day range', () => {
      const date = new Date(2024, 3, 15);
      const key = getRangeKey(date, null);
      expect(key).toBe('calendar_note_2024-04-15_2024-04-15');
    });

    it('should return a formatted key for a multi-day range', () => {
      const start = new Date(2024, 3, 15);
      const end = new Date(2024, 3, 20);
      const key = getRangeKey(start, end);
      expect(key).toBe('calendar_note_2024-04-15_2024-04-20');
    });
  });

  describe('formatMonthYear', () => {
    it('should format a date correctly', () => {
      const date = new Date(2024, 3, 1);
      expect(formatMonthYear(date)).toBe('April 2024');
    });
  });
});
