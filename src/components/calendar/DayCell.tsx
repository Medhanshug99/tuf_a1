import React from 'react';
import { DayCellProps } from '../../types/calendar.types';
import { format } from 'date-fns';
import { HOLIDAYS } from '../../utils/constants';

const DayCell: React.FC<DayCellProps> = React.memo(({
  date,
  isToday,
  isStart,
  isEnd,
  isInRange,
  isDisabled,
  isOtherMonth,
  onClick,
  onMouseEnter
}) => {
  const isSameDayRange = isStart && isEnd;

  let cellClasses = 'relative flex items-center justify-center w-full min-h-[3rem] text-sm transition-colors cursor-pointer touch-manipulation select-none ';
  let bgClasses = '';
  let textClasses = 'text-gray-900';

  if (isDisabled) {
    cellClasses += 'cursor-not-allowed opacity-30 ';
  } else if (!isStart && !isEnd && !isInRange) {
    cellClasses += 'hover:bg-gray-100 rounded-full ';
  }

  if (isOtherMonth && !isStart && !isEnd && !isInRange) {
    textClasses = 'text-gray-400';
  }

  if (isStart || isEnd) {
    textClasses = 'text-white z-10 font-bold';
  }

  if (isInRange && !isStart && !isEnd) {
    bgClasses = 'bg-blue-50';
  } else if (isStart && !isEnd) {
    bgClasses = 'bg-blue-50 rounded-l-full';
  } else if (!isStart && isEnd) {
    bgClasses = 'bg-blue-50 rounded-r-full';
  }

  if (isSameDayRange) {
    bgClasses = '';
  }

  return (
    <button
      type="button"
      className={cellClasses + bgClasses}
      onClick={() => !isDisabled && onClick(date)}
      onPointerEnter={(e) => {
        if (!isDisabled && onMouseEnter && e.pointerType === 'mouse') {
          onMouseEnter(date);
        }
      }}
      disabled={isDisabled}
      aria-pressed={isStart || isEnd || isInRange}
      aria-label={format(date, 'PPPP')}
    >
      {(isStart || isEnd) && (
        <span className="absolute inset-0 m-auto w-10 h-10 bg-blue-600 rounded-full shadow-sm" />
      )}

      <span className={`relative ${textClasses} flex items-center justify-center w-10 h-10`}>
        {format(date, 'd')}
      </span>

      {isToday && !isStart && !isEnd && (
        <span className="absolute bottom-[2px] w-[5px] h-[5px] bg-blue-600 rounded-full" />
      )}

      {HOLIDAYS[format(date, 'yyyy-MM-dd')] && (
        <span
          className="absolute top-1 right-1 w-1.5 h-1.5 bg-orange-400 rounded-full shadow-sm"
          title={HOLIDAYS[format(date, 'yyyy-MM-dd')]}
        />
      )}
    </button>
  );
});

DayCell.displayName = 'DayCell';
export default DayCell;
