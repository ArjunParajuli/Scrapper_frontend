'use client';

import { useParams } from 'next/navigation';
import { useCategories } from '@/hooks/useCategories';
import { CategoryCard } from '@/components/CategoryCard';
import { Skeleton } from '@/components/Skeleton';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { useTrackHistory } from '@/store/useTrackHistory';


export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data, isLoading, error } = useCategories(slug);
  useTrackHistory(['Home', slug]);

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: slug },
  ];

  if (isLoading) {
    return (
      <div className="p-6">
        <Skeleton className="h-4 w-40 mb-4" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-20" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-red-500">
        Failed to load categories
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="p-6">
        <Breadcrumbs items={breadcrumbs} />
        <p>No subcategories found.</p>
      </div>
    );
  }

  return (
    <main className="p-6">
      <Breadcrumbs items={breadcrumbs} />

      <h1 className="text-xl font-semibold mb-4 capitalize">
        {slug.replace('-', ' ')}
      </h1>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {data.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </section>
    </main>
  );
}
