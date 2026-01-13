import { useEffect } from 'react';
import { useHistoryStore } from '@/store/useHistoryStore';
import { api } from '@/lib/api';

export function useTrackHistory(path: string[]) {
  const addEntry = useHistoryStore((s) => s.addEntry);

  useEffect(() => {
    if (!path || path.length === 0) return;

    addEntry(path);

    // Fire-and-forget backend sync
    api.post('/view-history', {
      path,
    }).catch(() => {
      // silently fail (never block UX)
    });
  }, [JSON.stringify(path)]);
}
