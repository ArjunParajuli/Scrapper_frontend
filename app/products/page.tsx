'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useProducts } from '@/hooks/useProducts';
import { ProductCard } from '@/components/ProductCard';
import { Skeleton } from '@/components/Skeleton';
import { Pagination } from '@/components/Pagination';
import { useTrackHistory } from '@/store/useTrackHistory';

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const category = searchParams.get('category') || '';
  const page = Number(searchParams.get('page') || 1);

  const { data, isLoading, error } = useProducts(category, page);
  console.log("In products: ", data)

  const handlePageChange = (newPage: number) => {
    router.push(`/products?category=${category}&page=${newPage}`);
  };

  if (!category) {
    return <div className="p-6">No category selected.</div>;
  }

  if (isLoading) {
    return (
      <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-64" />
        ))}
      </div>
    );
  }

  if (error) {
    return <div className="p-6 text-red-500">Failed to load products.</div>;
  }

  if (!data || data?.items.length === 0) {
    return <div className="p-6">No products found.</div>;
  }

  useTrackHistory(['Home', category]);


  return (
    <main className="p-6">
      <h1 className="text-xl font-semibold mb-4 capitalize">
        {category.replace('-', ' ')}
      </h1>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {data?.items.map((product: any) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>

      <Pagination
        page={page}
        hasNextPage={data?.hasNextPage}
        onPageChange={handlePageChange}
      />
    </main>
  );
}
