import { useQuery } from '@tanstack/react-query';
import { standardsApi } from '../services/api';

export function useStandards(params?: { page?: number; limit?: number; status?: string }) {
  return useQuery({
    queryKey: ['standards', params],
    queryFn: () => standardsApi.list(params),
  });
}

export function useStandard(id: string) {
  return useQuery({
    queryKey: ['standard', id],
    queryFn: () => standardsApi.get(id),
    enabled: !!id,
  });
}

export function useStandardSearch(q: string) {
  return useQuery({
    queryKey: ['standards', 'search', q],
    queryFn: () => standardsApi.search(q),
    enabled: q.length >= 2,
    staleTime: 30_000,
  });
}
