import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format
} from 'date-fns';

export function buildDayGrid(currentMonth: Date): Date[] {
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  return eachDayOfInterval({ start: startDate, end: endDate });
}

export function getRangeKey(start: Date | null, end: Date | null): string | null {
  if (!start) return null;
  const startStr = format(start, 'yyyy-MM-dd');
  const endStr = end ? format(end, 'yyyy-MM-dd') : startStr;
  return `calendar_note_${startStr}_${endStr}`;
}

export function formatMonthYear(date: Date): string {
  return format(date, 'MMMM yyyy');
}
