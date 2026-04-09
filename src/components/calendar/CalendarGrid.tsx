import React, { useMemo } from 'react';
import { isSameDay, isSameMonth, isWithinInterval, isBefore, startOfDay } from 'date-fns';
import { buildDayGrid } from '../../utils/calendarHelpers';
import { DayCell } from './DayCell';
import { DateRange } from '../../types/calendar.types';

interface CalendarGridProps {
  currentMonth: Date;
  selectedRange: DateRange;
  hoverDate: Date | null;
  onDayClick: (date: Date) => void;
  onDayHover: (date: Date) => void;
  onMouseLeave: () => void;
  disablePastDates?: boolean;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const CalendarGrid: React.FC<CalendarGridProps> = ({
  currentMonth,
  selectedRange,
  hoverDate,
  onDayClick,
  onDayHover,
  onMouseLeave,
  disablePastDates = false
}) => {
  const days = useMemo(() => buildDayGrid(currentMonth), [currentMonth]);
  const today = startOfDay(new Date());

  return (
    <div className="w-full bg-white px-4 pb-6" onMouseLeave={onMouseLeave}>
      <div className="grid grid-cols-7 mb-2">
        {WEEKDAYS.map((day) => (
          <div key={day} className="text-center text-xs font-semibold text-gray-400 uppercase tracking-wider py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-2">
        {days.map((date) => {
          const isCurrentToday = isSameDay(date, today);
          const isOtherMonth = !isSameMonth(date, currentMonth);
          const isDisabled = disablePastDates && isBefore(startOfDay(date), today);

          let isStart = false;
          let isEnd = false;
          let isInRange = false;

          const { start, end } = selectedRange;

          if (start && end) {
            isStart = isSameDay(date, start);
            isEnd = isSameDay(date, end);
            if (!isStart && !isEnd) {
              const [rangeStart, rangeEnd] = isBefore(start, end) ? [start, end] : [end, start];
              isInRange = isWithinInterval(date, { start: rangeStart, end: rangeEnd });
            }
          } else if (start && !end) {
            isStart = isSameDay(date, start);
            if (hoverDate && isBefore(start, hoverDate)) {
              isInRange = isWithinInterval(date, { start, end: hoverDate }) && !isStart;
            }
          }

          return (
            <DayCell
              key={date.toString()}
              date={date}
              isToday={isCurrentToday}
              isStart={isStart}
              isEnd={isEnd}
              isInRange={isInRange}
              isDisabled={isDisabled}
              isOtherMonth={isOtherMonth}
              onClick={onDayClick}
              onMouseEnter={onDayHover}
            />
          );
        })}
      </div>
    </div>
  );
};
