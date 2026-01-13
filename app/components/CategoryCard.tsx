import Link from 'next/link';
import { Category } from '@/types';

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="block p-4 border rounded hover:bg-gray-50 focus:outline-none focus:ring"
    >
      <h3 className="font-medium">{category.title}</h3>

      {category.productCount !== undefined && (
        <p className="text-sm text-gray-500">
          {category.productCount} products
        </p>
      )}
    </Link>
  );
}
