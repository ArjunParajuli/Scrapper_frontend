import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from '@/lib/queries';

export function useProducts(category: string, page: number) {
  return useQuery({
    queryKey: ['products', category, page],
    queryFn: () => fetchProducts(category, page),
    enabled: !!category,
    keepPreviousData: true,
  });
}
