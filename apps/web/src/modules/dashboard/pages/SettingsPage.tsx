import { Box, Divider, Paper, Stack, Typography } from '@mui/material';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import { useAuthStore } from '../../auth/store/authStore';

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <Stack direction="row" sx={{ justifyContent: 'space-between', py: 1.5 }}>
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body2" sx={{ fontWeight: 600 }}>
        {value}
      </Typography>
    </Stack>
  );
}

export function SettingsPage() {
  const user = useAuthStore((state) => state.user);

  return (
    <Paper variant="outlined" sx={{ borderRadius: 3, p: { xs: 3, md: 4 }, maxWidth: 520 }}>
      <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 1 }}>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            bgcolor: '#EEF2FF',
            color: 'primary.main',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <SettingsOutlinedIcon fontSize="small" />
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Account Settings
        </Typography>
      </Stack>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        Your account details, as registered with State University.
      </Typography>

      <Divider sx={{ my: 1 }} />
      <InfoRow label="Full name" value={user?.fullName ?? '—'} />
      <Divider />
      <InfoRow label="Student email" value={user?.email ?? '—'} />
      <Divider />
      <InfoRow label="Student ID" value={user?.studentId ?? '—'} />
    </Paper>
  );
}
