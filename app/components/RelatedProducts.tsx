import { Product } from '@/types';
import { ProductCard } from './ProductCard';

export function RelatedProducts({ products }: { products?: Product[] }) {
  if (!products || products.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold mb-4">Related books</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
