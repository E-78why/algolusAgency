import { useQuery } from '@tanstack/react-query';
import { apiGet } from '../../../api/client';
import { useAuthStore } from '../../auth/store/authStore';

export interface SupportQuickLinkDto {
  id: number;
  icon: 'password' | 'courses' | 'financialAid';
  title: string;
  description: string;
}

export interface FaqEntryDto {
  id: number;
  question: string;
  answer: string;
}

export interface AdvisorAvailabilityDto {
  id: number;
  label: string;
}

export function useSupportQuickLinksQuery() {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: ['support-quick-links'],
    queryFn: () => apiGet<SupportQuickLinkDto[]>('/api/support_quick_links', token ?? undefined),
    enabled: Boolean(token),
  });
}

export function useFaqEntriesQuery() {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: ['faq-entries'],
    queryFn: () => apiGet<FaqEntryDto[]>('/api/faq_entries', token ?? undefined),
    enabled: Boolean(token),
  });
}

export function useAdvisorAvailabilityQuery() {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: ['advisor-availabilities'],
    queryFn: () => apiGet<AdvisorAvailabilityDto[]>('/api/advisor_availabilities', token ?? undefined),
    enabled: Boolean(token),
  });
}
