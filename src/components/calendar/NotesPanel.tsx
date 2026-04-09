import React from 'react';
import { DateRange } from '../../types/calendar.types';
import { usePersistentNotes } from '../../hooks/usePersistentNotes';
import { getRangeKey } from '../../utils/calendarHelpers';
import { format } from 'date-fns';
import { MAX_NOTE_LENGTH } from '../../utils/constants';

interface NotesPanelProps {
  selectedRange: DateRange;
}

export const NotesPanel: React.FC<NotesPanelProps> = ({ selectedRange }) => {
  const rangeKey = getRangeKey(selectedRange.start, selectedRange.end);
  const { note, setNote } = usePersistentNotes(rangeKey);
  
  // Format the header dynamically
  let title = 'Month Notes';
  if (selectedRange.start) {
     if (selectedRange.end) {
        title = `${format(selectedRange.start, 'MMM d')} – ${format(selectedRange.end, 'MMM d')}`;
     } else {
        title = `Select an end date...`;
     }
  }

  const charCount = note.length;
  const isWarningLimit = charCount >= MAX_NOTE_LENGTH * 0.9;

  return (
    <div className="flex flex-col w-full min-h-[160px] bg-gray-50 border-t border-gray-200 p-6 flex-grow">
      <h3 id="notes-title" className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">
        {title}
      </h3>
      
      <textarea
        id="notes-textarea"
        aria-labelledby="notes-title"
        className="w-full flex-grow bg-transparent text-gray-800 placeholder-gray-400 border-0 focus:ring-0 p-0 resize-none outline-none leading-relaxed text-sm"
        placeholder={rangeKey ? "Write your notes here..." : "Select a date range to add notes."}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        disabled={!rangeKey}
        maxLength={MAX_NOTE_LENGTH + 50} // soft limit allowing 50 char over
      />
      
      {rangeKey && (
         <div className="mt-4 flex justify-end items-center text-xs">
           <span className={`${isWarningLimit ? 'text-red-500 font-bold' : 'text-gray-400'}`}>
             {charCount} / {MAX_NOTE_LENGTH}
           </span>
         </div>
      )}
    </div>
  );
};
