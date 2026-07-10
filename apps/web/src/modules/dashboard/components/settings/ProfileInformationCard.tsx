import { useEffect, useState } from 'react';
import { Alert, Avatar, Box, Button, IconButton, Link, Paper, Stack, TextField, Typography } from '@mui/material';
import CameraAltOutlinedIcon from '@mui/icons-material/CameraAltOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import type { SettingsProfileDto } from '../../api/settingsApi';

function initialsFor(fullName: string) {
  const parts = fullName.trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export function ProfileInformationCard({
  profile,
  isSaving,
  onSave,
}: {
  profile: SettingsProfileDto;
  isSaving: boolean;
  onSave: (fullName: string) => void;
}) {
  const [fullName, setFullName] = useState(profile.fullName);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setFullName(profile.fullName);
  }, [profile.fullName]);

  const handleSave = () => {
    const trimmed = fullName.trim();
    if (!trimmed) {
      return;
    }
    onSave(trimmed);
    setSaved(true);
  };

  return (
    <Paper variant="outlined" sx={{ p: { xs: 2.5, md: 3 }, borderRadius: 3 }} id="profile">
      <Stack direction="row" sx={{ alignItems: 'flex-start', justifyContent: 'space-between', mb: 2.5 }}>
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Profile Information
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Update your public identity on the portal.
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
          <PersonOutlineOutlinedIcon fontSize="small" />
        </Box>
      </Stack>

      {saved && (
        <Alert severity="success" sx={{ mb: 2.5 }} onClose={() => setSaved(false)}>
          Profile changes saved.
        </Alert>
      )}

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ mb: 3 }}>
        <Box sx={{ position: 'relative', width: 88, flexShrink: 0 }}>
          <Avatar sx={{ width: 88, height: 88, bgcolor: 'primary.main', fontSize: 28 }}>
            {initialsFor(profile.fullName)}
          </Avatar>
          <IconButton
            size="small"
            sx={{
              position: 'absolute',
              bottom: -4,
              right: -4,
              bgcolor: 'primary.main',
              color: '#fff',
              border: '2px solid #fff',
              '&:hover': { bgcolor: 'primary.dark' },
            }}
          >
            <CameraAltOutlinedIcon sx={{ fontSize: 15 }} />
          </IconButton>
        </Box>

        <Stack spacing={2} sx={{ flex: 1, width: '100%' }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Box sx={{ flex: 1 }}>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, mb: 0.5, display: 'block' }}>
                Full Name
              </Typography>
              <TextField
                fullWidth
                value={fullName}
                onChange={(event) => {
                  setFullName(event.target.value);
                  setSaved(false);
                }}
              />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, mb: 0.5, display: 'block' }}>
                Student ID
              </Typography>
              <TextField fullWidth value={profile.studentId} disabled />
            </Box>
          </Stack>

          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, mb: 0.5, display: 'block' }}>
              Institutional Email
            </Typography>
            <TextField fullWidth value={profile.email} disabled />
          </Box>

          <Link component="button" type="button" underline="hover" variant="body2" sx={{ fontWeight: 600, alignSelf: 'flex-start' }}>
            Change Avatar
          </Link>
        </Stack>
      </Stack>

      <Stack direction="row" sx={{ justifyContent: 'flex-end' }}>
        <Button
          variant="contained"
          onClick={handleSave}
          disabled={isSaving}
          sx={{ bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' } }}
        >
          {isSaving ? 'Saving…' : 'Save Changes'}
        </Button>
      </Stack>
    </Paper>
  );
}
