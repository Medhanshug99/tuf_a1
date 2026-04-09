'use client';

import React from 'react';
import { useCalendar } from '../../hooks/useCalendar';
import { HeroImage } from './HeroImage';
import { MonthNav } from './MonthNav';
import { CalendarGrid } from './CalendarGrid';
import { NotesPanel } from './NotesPanel';

export const CalendarWidget: React.FC = () => {
  const {
    currentMonth,
    selectedRange,
    hoverDate,
    goToNextMonth,
    goToPrevMonth,
    handleDayClick,
    handleDayHover,
    clearHoverDate
  } = useCalendar(new Date(), true);

  return (
    <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white rounded-3xl shadow-2xl shadow-blue-900/10 overflow-hidden ring-1 ring-gray-900/5 min-h-[600px]">
      <HeroImage currentMonth={currentMonth} />
      
      <div className="flex flex-col flex-grow">
        <MonthNav 
          currentMonth={currentMonth} 
          onPrev={goToPrevMonth} 
          onNext={goToNextMonth} 
        />
        
        <CalendarGrid
          currentMonth={currentMonth}
          selectedRange={selectedRange}
          hoverDate={hoverDate}
          onDayClick={handleDayClick}
          onDayHover={handleDayHover}
          onMouseLeave={clearHoverDate}
          disablePastDates={true}
        />
        
        <NotesPanel selectedRange={selectedRange} />
      </div>
    </div>
  );
};
