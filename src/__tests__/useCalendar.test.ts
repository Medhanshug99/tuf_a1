import { renderHook, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import { useCalendar } from '../hooks/useCalendar';
import { startOfMonth, addMonths, subMonths, isSameDay } from 'date-fns';

describe('useCalendar hook', () => {
  it('should initialize with the current month', () => {
    const today = new Date();
    const { result } = renderHook(() => useCalendar(today));
    
    expect(isSameDay(result.current.currentMonth, startOfMonth(today))).toBe(true);
    expect(result.current.selectedRange.start).toBeNull();
    expect(result.current.selectedRange.end).toBeNull();
  });

  it('should navigate months correctly', () => {
    const today = new Date();
    const { result } = renderHook(() => useCalendar(today, false)); // Disable past guard for easier testing
    
    act(() => {
      result.current.goToNextMonth();
    });
    expect(isSameDay(result.current.currentMonth, startOfMonth(addMonths(today, 1)))).toBe(true);
    
    act(() => {
      result.current.goToPrevMonth();
    });
    expect(isSameDay(result.current.currentMonth, startOfMonth(today))).toBe(true);
  });

  it('should handle day clicks to select a range', () => {
    const today = new Date();
    const { result } = renderHook(() => useCalendar(today));
    
    const day1 = new Date(today.getFullYear(), today.getMonth(), 10);
    const day2 = new Date(today.getFullYear(), today.getMonth(), 15);
    
    act(() => {
      result.current.handleDayClick(day1);
    });
    expect(isSameDay(result.current.selectedRange.start!, day1)).toBe(true);
    expect(result.current.selectedRange.end).toBeNull();
    
    act(() => {
      result.current.handleDayClick(day2);
    });
    expect(isSameDay(result.current.selectedRange.start!, day1)).toBe(true);
    expect(isSameDay(result.current.selectedRange.end!, day2)).toBe(true);
  });

  it('should reset range if clicking a date before start', () => {
    const today = new Date();
    const { result } = renderHook(() => useCalendar(today));
    
    const day1 = new Date(today.getFullYear(), today.getMonth(), 15);
    const dayBefore = new Date(today.getFullYear(), today.getMonth(), 10);
    
    act(() => {
      result.current.handleDayClick(day1);
    });
    
    act(() => {
      result.current.handleDayClick(dayBefore);
    });
    
    expect(isSameDay(result.current.selectedRange.start!, dayBefore)).toBe(true);
    expect(result.current.selectedRange.end).toBeNull();
  });
});
