import { useState, useCallback } from 'react';
import { addMonths, subMonths, isBefore, startOfDay, isSameDay, startOfMonth } from 'date-fns';
import { DateRange } from '../types/calendar.types';

export function useCalendar(initialDate: Date = new Date(), disablePastDates: boolean = true) {
  const [currentMonth, setCurrentMonth] = useState(startOfMonth(initialDate));
  const [selectedRange, setSelectedRange] = useState<DateRange>({ start: null, end: null });
  const [hoverDate, setHoverDate] = useState<Date | null>(null);

  const goToNextMonth = useCallback(() => {
    setCurrentMonth(prev => addMonths(prev, 1));
  }, []);

  const goToPrevMonth = useCallback(() => {
    setCurrentMonth(prev => {
      if (disablePastDates) {
        const todayMonth = startOfMonth(new Date());
        const previousMonth = startOfMonth(subMonths(prev, 1));
        if (isBefore(previousMonth, todayMonth)) {
          return prev;
        }
      }
      return subMonths(prev, 1);
    });
  }, [disablePastDates]);

  const handleDayClick = useCallback((date: Date) => {
    const clickedDate = startOfDay(date);

    setSelectedRange(prev => {
      if (prev.start && prev.end && (isSameDay(clickedDate, prev.start) || isSameDay(clickedDate, prev.end))) {
        return { start: clickedDate, end: null };
      }

      if ((prev.start && prev.end) || (!prev.start && !prev.end)) {
        return { start: clickedDate, end: null };
      }

      if (prev.start && !prev.end) {
        if (isBefore(clickedDate, prev.start)) {
          return { start: clickedDate, end: null };
        }
        return { start: prev.start, end: clickedDate };
      }

      return prev;
    });
  }, []);

  const handleDayHover = useCallback((date: Date) => {
    if (selectedRange.start && !selectedRange.end) {
      setHoverDate(startOfDay(date));
    }
  }, [selectedRange]);

  const clearRange = useCallback(() => {
    setSelectedRange({ start: null, end: null });
  }, []);

  const clearHoverDate = useCallback(() => {
    setHoverDate(null);
  }, []);

  return {
    currentMonth,
    selectedRange,
    hoverDate,
    goToNextMonth,
    goToPrevMonth,
    handleDayClick,
    handleDayHover,
    clearRange,
    setHoverDate,
    clearHoverDate,
  };
}
