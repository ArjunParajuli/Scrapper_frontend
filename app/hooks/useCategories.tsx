import { useQuery } from '@tanstack/react-query';
import { fetchCategories } from '@/lib/queries';

export function useCategories(slug: string) {
  return useQuery({
    queryKey: ['categories', slug],
    queryFn: () => fetchCategories(slug),
    enabled: !!slug,
  });
}
