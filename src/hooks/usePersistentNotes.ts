import { useState, useEffect, useRef } from 'react';

export function usePersistentNotes(key: string | null) {
  const [note, setNote] = useState('');
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!key) {
      setNote('');
      return;
    }

    try {
      const storedNote = localStorage.getItem(key);
      setNote(storedNote || '');
    } catch {
      setNote('');
    }
  }, [key]);

  const handleSetNote = (text: string) => {
    setNote(text);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    if (!key) return;

    timeoutRef.current = setTimeout(() => {
      try {
        if (!text.trim()) {
          localStorage.removeItem(key);
        } else {
          localStorage.setItem(key, text);
        }
      } catch {
        // silently fail in incognito or when storage is full
      }
    }, 300);
  };

  return { note, setNote: handleSetNote };
}
