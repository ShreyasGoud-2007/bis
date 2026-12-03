import { useQuery } from '@tanstack/react-query';
import { documentsApi } from '../services/api';

export function useDocuments(params?: { page?: number; limit?: number; category?: string }) {
  return useQuery({
    queryKey: ['documents', params],
    queryFn: () => documentsApi.list(params),
  });
}
