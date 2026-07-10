import { Paper, Stack, Typography } from '@mui/material';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import PrivacyTipOutlinedIcon from '@mui/icons-material/PrivacyTipOutlined';
import type { SvgIconComponent } from '@mui/icons-material';

export type SettingsCategory = 'profile' | 'security' | 'notifications' | 'privacy';

const categories: { id: SettingsCategory; label: string; icon: SvgIconComponent }[] = [
  { id: 'profile', label: 'Profile Info', icon: PersonOutlineOutlinedIcon },
  { id: 'security', label: 'Security', icon: ShieldOutlinedIcon },
  { id: 'notifications', label: 'Notifications', icon: NotificationsNoneOutlinedIcon },
  { id: 'privacy', label: 'Privacy', icon: PrivacyTipOutlinedIcon },
];

export function SettingsCategoryNav({
  active,
  onSelect,
}: {
  active: SettingsCategory;
  onSelect: (category: SettingsCategory) => void;
}) {
  return (
    <Paper variant="outlined" sx={{ p: 1.5, borderRadius: 3 }}>
      <Typography
        variant="caption"
        sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 0.6, px: 1.5, display: 'block', mb: 1 }}
      >
        CATEGORIES
      </Typography>
      <Stack spacing={0.5}>
        {categories.map(({ id, label, icon: Icon }) => {
          const isActive = id === active;
          return (
            <Stack
              key={id}
              direction="row"
              spacing={1.5}
              onClick={() => onSelect(id)}
              sx={{
                alignItems: 'center',
                px: 1.5,
                py: 1,
                borderRadius: 2,
                cursor: 'pointer',
                bgcolor: isActive ? '#EEF2FF' : 'transparent',
                color: isActive ? 'primary.main' : 'text.secondary',
                '&:hover': { bgcolor: isActive ? '#EEF2FF' : 'action.hover' },
              }}
            >
              <Icon fontSize="small" />
              <Typography variant="body2" sx={{ fontWeight: isActive ? 700 : 500 }}>
                {label}
              </Typography>
            </Stack>
          );
        })}
      </Stack>
    </Paper>
  );
}
