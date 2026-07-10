import { useEffect, useState } from 'react';
import { Box, Button, Chip, Divider, Paper, Stack, Typography } from '@mui/material';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import type { SettingsSecurityDto } from '../../api/settingsApi';

export function AccountSecurityCard({
  security,
  isSaving,
  onSave,
}: {
  security: SettingsSecurityDto;
  isSaving: boolean;
  onSave: (twoFactorEnabled: boolean) => void;
}) {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(security.twoFactorEnabled);

  useEffect(() => {
    setTwoFactorEnabled(security.twoFactorEnabled);
  }, [security.twoFactorEnabled]);

  return (
    <Paper variant="outlined" sx={{ p: { xs: 2.5, md: 3 }, borderRadius: 3 }} id="security">
      <Stack direction="row" sx={{ alignItems: 'flex-start', justifyContent: 'space-between', mb: 2.5 }}>
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Account Security
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage your credentials and login methods.
          </Typography>
        </Box>
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            bgcolor: '#EEF2FF',
            color: 'primary.main',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <ShieldOutlinedIcon fontSize="small" />
        </Box>
      </Stack>

      <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', py: 1.5 }}>
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            Change Password
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Last updated: 4 months ago
          </Typography>
        </Box>
        <Button variant="outlined" sx={{ borderColor: 'divider', color: 'text.primary' }}>
          Update Password
        </Button>
      </Stack>

      <Divider />

      <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', py: 1.5 }}>
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            Two-Factor Authentication (2FA)
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Add an extra layer of security to your account.
          </Typography>
        </Box>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
          <Chip
            label={twoFactorEnabled ? 'ACTIVE' : 'INACTIVE'}
            size="small"
            sx={{
              bgcolor: twoFactorEnabled ? '#E8F7EE' : '#FDECEC',
              color: twoFactorEnabled ? '#1F9254' : '#D33A3A',
              fontWeight: 700,
            }}
          />
          {twoFactorEnabled ? (
            <Button
              variant="outlined"
              sx={{ borderColor: 'divider', color: 'text.primary' }}
              onClick={() => setTwoFactorEnabled(false)}
            >
              Disable 2FA
            </Button>
          ) : (
            <Button
              variant="contained"
              sx={{ bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' } }}
              onClick={() => setTwoFactorEnabled(true)}
            >
              Enable 2FA
            </Button>
          )}
        </Stack>
      </Stack>

      <Stack direction="row" sx={{ justifyContent: 'flex-end', mt: 1.5 }}>
        <Button
          variant="contained"
          disabled={isSaving}
          onClick={() => onSave(twoFactorEnabled)}
          sx={{ bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' } }}
        >
          {isSaving ? 'Saving…' : 'Save Changes'}
        </Button>
      </Stack>
    </Paper>
  );
}
