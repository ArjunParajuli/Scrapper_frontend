import { useQuery } from '@tanstack/react-query';
import { fetchProductDetail } from '@/lib/queries';

export function useProductDetail(id: string) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProductDetail(id),
    enabled: !!id,
  });
}
