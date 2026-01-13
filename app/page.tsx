'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchNavigation } from '@/lib/queries';
import Link from 'next/link';
import { useTrackHistory } from '@/store/useTrackHistory';

useTrackHistory(['Home']);

export default function HomePage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['navigation'],
    queryFn: fetchNavigation,
  });

  if (isLoading) {
    return <div className="p-6">Loading navigation...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-500">Failed to load navigation</div>;
  }

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Browse World of Books</h1>

      <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {data?.map((item) => (
          <Link
            key={item.id}
            href={`/categories/${item.slug}`}
            className="p-4 border rounded hover:bg-gray-50 focus:outline-none focus:ring"
          >
            {item.title}
          </Link>
        ))}
      </ul>
    </main>
  );
}
