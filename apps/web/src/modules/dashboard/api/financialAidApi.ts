import { useQuery } from '@tanstack/react-query';
import { apiGet } from '../../../api/client';
import { useAuthStore } from '../../auth/store/authStore';

export interface FinancialAidSummaryDto {
  academicYear: string;
  totalAidAwarded: number;
  netBalanceDue: number;
  scholarshipStatus: string;
  scholarshipNote: string;
}

export interface FinancialAidAwardDto {
  id: string;
  type: string;
  amount: number;
  status: 'Disbursed' | 'Pending';
}

export interface FinancialAidPaymentDto {
  id: string;
  label: string;
  processedOn: string;
  amount: number;
  status: 'Success' | 'Failed';
}

export interface FinancialAidRequiredActionDto {
  id: string;
  title: string;
  description: string;
  severity: 'error' | 'info';
  actionLabel: string;
}

export interface FinancialAidAdvisorDto {
  name: string;
  title: string;
  email: string;
}

export interface FinancialAidOverviewDto {
  summary: FinancialAidSummaryDto;
  awards: FinancialAidAwardDto[];
  payments: FinancialAidPaymentDto[];
  requiredActions: FinancialAidRequiredActionDto[];
  advisor: FinancialAidAdvisorDto;
}

export interface FinancialAidResourceLinkDto {
  id: number;
  label: string;
  href: string;
}

export function useFinancialAidOverviewQuery() {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: ['financial-aid'],
    queryFn: () => apiGet<FinancialAidOverviewDto>('/api/financial-aid', token ?? undefined),
    enabled: Boolean(token),
  });
}

export function useFinancialAidResourcesQuery() {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: ['financial-aid-resources'],
    queryFn: () => apiGet<FinancialAidResourceLinkDto[]>('/api/financial_aid_resource_links', token ?? undefined),
    enabled: Boolean(token),
  });
}
