import { useEffect, useState } from 'react';
import { Box, Button, Divider, Paper, Stack, Switch, Typography } from '@mui/material';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import type { SettingsNotificationsDto } from '../../api/settingsApi';

const preferenceFields: { id: keyof SettingsNotificationsDto; label: string; description: string }[] = [
  { id: 'emailNotifications', label: 'Email Notifications', description: 'Grades, announcements, and deadline reminders.' },
  { id: 'smsAlerts', label: 'SMS Alerts', description: 'Urgent campus alerts sent to your phone.' },
  { id: 'pushNotifications', label: 'Push Notifications', description: 'Real-time updates on the mobile app.' },
];

export function NotificationsCard({
  notifications,
  isSaving,
  onSave,
}: {
  notifications: SettingsNotificationsDto;
  isSaving: boolean;
  onSave: (notifications: SettingsNotificationsDto) => void;
}) {
  const [draft, setDraft] = useState(notifications);

  useEffect(() => {
    setDraft(notifications);
  }, [notifications]);

  return (
    <Paper variant="outlined" sx={{ p: { xs: 2.5, md: 3 }, borderRadius: 3 }} id="notifications">
      <Stack direction="row" sx={{ alignItems: 'flex-start', justifyContent: 'space-between', mb: 2.5 }}>
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Notifications
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Choose how the portal keeps you informed.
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
          <NotificationsNoneOutlinedIcon fontSize="small" />
        </Box>
      </Stack>

      {preferenceFields.map((preference, index) => (
        <Box key={preference.id}>
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', py: 1.5 }}>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {preference.label}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {preference.description}
              </Typography>
            </Box>
            <Switch
              checked={draft[preference.id]}
              onChange={(event) => setDraft((current) => ({ ...current, [preference.id]: event.target.checked }))}
            />
          </Stack>
          {index < preferenceFields.length - 1 && <Divider />}
        </Box>
      ))}

      <Stack direction="row" sx={{ justifyContent: 'flex-end', mt: 1.5 }}>
        <Button
          variant="contained"
          disabled={isSaving}
          onClick={() => onSave(draft)}
          sx={{ bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' } }}
        >
          {isSaving ? 'Saving…' : 'Save Changes'}
        </Button>
      </Stack>
    </Paper>
  );
}
