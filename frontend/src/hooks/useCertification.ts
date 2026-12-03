import { useQuery } from '@tanstack/react-query';
import { certificationApi } from '../services/api';

export function useCertifications(params?: { page?: number; limit?: number; scheme?: string; applicability?: string }) {
  return useQuery({
    queryKey: ['certifications', params],
    queryFn: () => certificationApi.list(params),
  });
}

export function useCertification(id: string) {
  return useQuery({
    queryKey: ['certification', id],
    queryFn: () => certificationApi.get(id),
    enabled: !!id,
  });
}
