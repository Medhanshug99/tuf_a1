import React from 'react';
import { formatMonthYear } from '../../utils/calendarHelpers';

interface MonthNavProps {
  currentMonth: Date;
  onPrev: () => void;
  onNext: () => void;
}

export const MonthNav: React.FC<MonthNavProps> = ({ currentMonth, onPrev, onNext }) => {
  return (
    <div className="flex items-center justify-between px-6 py-4 bg-white select-none">
      <h2 className="text-xl font-bold text-gray-900 tracking-tight">
        {formatMonthYear(currentMonth)}
      </h2>
      <div className="flex space-x-1">
        <button
          onClick={onPrev}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-600 hover:text-gray-900"
          aria-label="Previous month"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={onNext}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-600 hover:text-gray-900"
          aria-label="Next month"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};
