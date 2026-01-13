'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import { useProductDetail } from '@/hooks/useProductDetail';
import { useRefreshProduct } from '@/hooks/useRefreshProduct';
import { Rating } from '@/components/Rating';
import { ReviewList } from '@/components/ReviewList';
import { RelatedProducts } from '@/components/RelatedProducts';
import { Skeleton } from '@/components/Skeleton';
import { useTrackHistory } from '@/store/useTrackHistory';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error } = useProductDetail(id);
  const refreshMutation = useRefreshProduct(id);

  if (isLoading) {
    return (
      <div className="p-6">
        <Skeleton className="h-80 mb-6" />
        <Skeleton className="h-6 w-1/2 mb-2" />
        <Skeleton className="h-4 w-1/3" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-6 text-red-500">
        Failed to load product.
      </div>
    );
  }

  useTrackHistory(['Home', data.title]);

  return (
    <main className="p-6 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Image */}
        <div className="relative aspect-[3/4]">
          <Image
            src={data.imageUrl}
            alt={data.title}
            fill
            className="object-cover rounded"
          />
        </div>

        {/* Info */}
        <div>
          <h1 className="text-2xl font-bold">{data.title}</h1>
          {data.author && (
            <p className="text-gray-600 mt-1">{data.author}</p>
          )}

          <div className="mt-3">
            <Rating
              value={data.ratingsAvg}
              count={data.reviewsCount}
            />
          </div>

          <p className="text-xl font-semibold mt-4">
            {data.currency} {data.price}
          </p>

          <button
            onClick={() => refreshMutation.mutate()}
            disabled={refreshMutation.isLoading}
            className="mt-4 px-4 py-2 border rounded hover:bg-gray-50 disabled:opacity-50"
          >
            Refresh product data
          </button>

          <section className="mt-6">
            <h2 className="font-semibold mb-2">Description</h2>
            <p className="text-sm whitespace-pre-line">
              {data.description}
            </p>
          </section>

          {data.metadata && (
            <section className="mt-6">
              <h2 className="font-semibold mb-2">Details</h2>
              <ul className="text-sm">
                {Object.entries(data.metadata).map(([key, value]) => (
                  <li key={key}>
                    <strong>{key}:</strong> {String(value)}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-10">
        <h2 className="text-lg font-semibold mb-4">Reviews</h2>
        <ReviewList reviews={data.reviews} />
      </section>

      {/* Related */}
      <RelatedProducts products={data.relatedProducts} />
    </main>
  );
}
