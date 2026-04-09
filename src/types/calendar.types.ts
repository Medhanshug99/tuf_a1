export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface CalendarState {
  currentMonth: Date;
  selectedRange: DateRange;
  hoverDate: Date | null;
}

export interface DayCellProps {
  date: Date;
  isToday: boolean;
  isStart: boolean;
  isEnd: boolean;
  isInRange: boolean;
  isDisabled: boolean;
  isOtherMonth: boolean;
  onClick: (date: Date) => void;
  onMouseEnter?: (date: Date) => void;
}

export interface Note {
  key: string;
  text: string;
}
