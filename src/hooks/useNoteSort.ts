import { useMemo, useState } from 'react';

import { Note, NoteSortMode } from '../types';

interface UseNoteSortReturn {
  sortMode: NoteSortMode;
  setSortMode: (mode: NoteSortMode) => void;
  sortedNotes: Note[];
}

export function useNoteSort(notes: Note[]): UseNoteSortReturn {
  const [sortMode, setSortMode] = useState<NoteSortMode>(NoteSortMode.NEWEST);

  const sortedNotes = useMemo(() => {
    const sorted = [...notes];

    switch (sortMode) {
      case NoteSortMode.NEWEST:
        sorted.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );
        break;

      case NoteSortMode.OLDEST:
        sorted.sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
        );
        break;

      case NoteSortMode.TITLE:
        sorted.sort((a, b) =>
          a.title.localeCompare(b.title, 'pt-BR', { sensitivity: 'base' }),
        );
        break;
    }

    return sorted;
  }, [notes, sortMode]);

  return {
    sortMode,
    setSortMode,
    sortedNotes,
  };
}
