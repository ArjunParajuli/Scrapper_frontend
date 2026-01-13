import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="block border rounded p-3 hover:shadow focus:outline-none focus:ring"
    >
      <div className="relative aspect-[3/4] mb-2">
        <Image
          src={product.imageUrl}
          alt={product.title}
          fill
          className="object-cover rounded"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
      </div>

      <h3 className="text-sm font-medium line-clamp-2">
        {product.title}
      </h3>

      {product.author && (
        <p className="text-xs text-gray-500">{product.author}</p>
      )}

      <p className="mt-1 font-semibold">
        {product.currency} {product.price}
      </p>
    </Link>
  );
}
