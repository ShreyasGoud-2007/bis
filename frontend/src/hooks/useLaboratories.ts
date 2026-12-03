import { useQuery } from '@tanstack/react-query';
import { laboratoriesApi } from '../services/api';

export function useLaboratories(params?: { page?: number; limit?: number; city?: string; state?: string }) {
  return useQuery({
    queryKey: ['laboratories', params],
    queryFn: () => laboratoriesApi.list(params),
  });
}

export function useLaboratory(id: string) {
  return useQuery({
    queryKey: ['laboratory', id],
    queryFn: () => laboratoriesApi.get(id),
    enabled: !!id,
  });
}

export function useLaboratorySearch(q: string) {
  return useQuery({
    queryKey: ['laboratories', 'search', q],
    queryFn: () => laboratoriesApi.search(q),
    enabled: q.length >= 2,
    staleTime: 30_000,
  });
}
