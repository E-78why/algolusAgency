import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiDelete, apiGet, apiPost } from '../../../api/client';
import { useAuthStore } from '../../auth/store/authStore';

export interface CourseDto {
  code: string;
  title: string;
  description: string;
  credits: number;
  instructor: string;
  schedule: string;
  semester: string;
}

export function useCourseCatalogQuery() {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: ['courses'],
    queryFn: () => apiGet<CourseDto[]>('/api/courses', token ?? undefined),
    enabled: Boolean(token),
  });
}

export function useMyEnrollmentsQuery() {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: ['enrollments'],
    queryFn: () => apiGet<CourseDto[]>('/api/enrollments', token ?? undefined),
    enabled: Boolean(token),
  });
}

export function useCompleteRegistrationMutation() {
  const token = useAuthStore((state) => state.token);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (courseCodes: string[]) =>
      apiPost<CourseDto[]>('/api/enrollments', { courseCodes }, token ?? undefined),
    onSuccess: (enrollments) => {
      queryClient.setQueryData(['enrollments'], enrollments);
    },
  });
}

export function useWithdrawEnrollmentMutation() {
  const token = useAuthStore((state) => state.token);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (courseCode: string) =>
      apiDelete<CourseDto[]>(`/api/enrollments/${encodeURIComponent(courseCode)}`, token ?? undefined),
    onSuccess: (enrollments) => {
      queryClient.setQueryData(['enrollments'], enrollments);
    },
  });
}
