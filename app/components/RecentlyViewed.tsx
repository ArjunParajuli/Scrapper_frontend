'use client';

import Link from 'next/link';
import { useHistoryStore } from '@/store/useHistoryStore';

export function RecentlyViewed() {
  const history = useHistoryStore((s) => s.history);

  if (history.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold mb-3">
        Recently viewed
      </h2>

      <ul className="space-y-2 text-sm">
        {history.slice(0, 5).map((item, idx) => (
          <li key={idx} className="text-gray-600">
            {item.path.join(' → ')}
          </li>
        ))}
      </ul>
    </section>
  );
}
