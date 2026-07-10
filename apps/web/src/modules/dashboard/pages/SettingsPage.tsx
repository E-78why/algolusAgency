import { useRef, useState } from 'react';
import { Alert, CircularProgress, Grid, Stack, Typography } from '@mui/material';
import { SettingsCategoryNav, type SettingsCategory } from '../components/settings/SettingsCategoryNav';
import { ProfileInformationCard } from '../components/settings/ProfileInformationCard';
import { AccountSecurityCard } from '../components/settings/AccountSecurityCard';
import { NotificationsCard } from '../components/settings/NotificationsCard';
import { PrivacyCard } from '../components/settings/PrivacyCard';
import { useSettingsQuery, useUpdateSettingsMutation } from '../api/settingsApi';
import { useAuthStore } from '../../auth/store/authStore';
import { ApiError } from '../../../api/client';

export function SettingsPage() {
  const updateProfile = useAuthStore((state) => state.updateProfile);
  const settingsQuery = useSettingsQuery();
  const updateSettingsMutation = useUpdateSettingsMutation();

  const [activeCategory, setActiveCategory] = useState<SettingsCategory>('profile');
  const sectionRefs = useRef<Record<SettingsCategory, HTMLDivElement | null>>({
    profile: null,
    security: null,
    notifications: null,
    privacy: null,
  });

  const handleSelectCategory = (category: SettingsCategory) => {
    setActiveCategory(category);
    sectionRefs.current[category]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (settingsQuery.isLoading) {
    return (
      <Stack sx={{ alignItems: 'center', justifyContent: 'center', minHeight: 300 }}>
        <CircularProgress />
      </Stack>
    );
  }

  if (settingsQuery.error || !settingsQuery.data) {
    return (
      <Alert severity="error">
        {settingsQuery.error instanceof ApiError
          ? settingsQuery.error.message
          : 'Could not load settings. Please try again.'}
      </Alert>
    );
  }

  const { profile, security, notifications, privacy } = settingsQuery.data;

  return (
    <Stack spacing={3}>
      <Stack spacing={0.5}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Portal Settings
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Manage your student profile, account security, and notification preferences.
        </Typography>
      </Stack>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 3 }}>
          <SettingsCategoryNav active={activeCategory} onSelect={handleSelectCategory} />
        </Grid>

        <Grid size={{ xs: 12, md: 9 }}>
          <Stack spacing={3}>
            <div ref={(node) => { sectionRefs.current.profile = node; }}>
              <ProfileInformationCard
                profile={profile}
                isSaving={updateSettingsMutation.isPending}
                onSave={(fullName) => {
                  updateSettingsMutation.mutate({ fullName });
                  updateProfile({ fullName });
                }}
              />
            </div>
            <div ref={(node) => { sectionRefs.current.security = node; }}>
              <AccountSecurityCard
                security={security}
                isSaving={updateSettingsMutation.isPending}
                onSave={(twoFactorEnabled) => updateSettingsMutation.mutate({ twoFactorEnabled })}
              />
            </div>
            <div ref={(node) => { sectionRefs.current.notifications = node; }}>
              <NotificationsCard
                notifications={notifications}
                isSaving={updateSettingsMutation.isPending}
                onSave={(next) => updateSettingsMutation.mutate(next)}
              />
            </div>
            <div ref={(node) => { sectionRefs.current.privacy = node; }}>
              <PrivacyCard
                privacy={privacy}
                isSaving={updateSettingsMutation.isPending}
                onSave={(next) => updateSettingsMutation.mutate(next)}
              />
            </div>
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
}
