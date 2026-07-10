import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiGet, apiPatch } from '../../../api/client';
import { useAuthStore } from '../../auth/store/authStore';

export interface SettingsProfileDto {
  fullName: string;
  studentId: string;
  email: string;
}

export interface SettingsSecurityDto {
  twoFactorEnabled: boolean;
}

export interface SettingsNotificationsDto {
  emailNotifications: boolean;
  smsAlerts: boolean;
  pushNotifications: boolean;
}

export interface SettingsPrivacyDto {
  showInDirectory: boolean;
  shareAcademicData: boolean;
}

export interface SettingsOverviewDto {
  profile: SettingsProfileDto;
  security: SettingsSecurityDto;
  notifications: SettingsNotificationsDto;
  privacy: SettingsPrivacyDto;
}

export type UpdateSettingsInput = Partial<
  { fullName: string } & SettingsSecurityDto & SettingsNotificationsDto & SettingsPrivacyDto
>;

export function useSettingsQuery() {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: ['settings'],
    queryFn: () => apiGet<SettingsOverviewDto>('/api/settings', token ?? undefined),
    enabled: Boolean(token),
  });
}

export function useUpdateSettingsMutation() {
  const token = useAuthStore((state) => state.token);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateSettingsInput) => apiPatch<SettingsOverviewDto>('/api/settings', input, token ?? undefined),
    onSuccess: (settings) => {
      queryClient.setQueryData<SettingsOverviewDto>(['settings'], settings);
    },
  });
}
