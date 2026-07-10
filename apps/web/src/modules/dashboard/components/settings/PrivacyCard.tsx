import { useEffect, useState } from 'react';
import { Box, Button, Divider, Paper, Stack, Switch, Typography } from '@mui/material';
import PrivacyTipOutlinedIcon from '@mui/icons-material/PrivacyTipOutlined';
import type { SettingsPrivacyDto } from '../../api/settingsApi';

const preferenceFields: { id: keyof SettingsPrivacyDto; label: string; description: string }[] = [
  { id: 'showInDirectory', label: 'Show profile in student directory', description: 'Other students can find your basic profile.' },
  { id: 'shareAcademicData', label: 'Share academic data with advisor', description: 'Lets your assigned advisor view your progress.' },
];

export function PrivacyCard({
  privacy,
  isSaving,
  onSave,
}: {
  privacy: SettingsPrivacyDto;
  isSaving: boolean;
  onSave: (privacy: SettingsPrivacyDto) => void;
}) {
  const [draft, setDraft] = useState(privacy);

  useEffect(() => {
    setDraft(privacy);
  }, [privacy]);

  return (
    <Paper variant="outlined" sx={{ p: { xs: 2.5, md: 3 }, borderRadius: 3 }} id="privacy">
      <Stack direction="row" sx={{ alignItems: 'flex-start', justifyContent: 'space-between', mb: 2.5 }}>
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Privacy
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Control what others can see about you.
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
          <PrivacyTipOutlinedIcon fontSize="small" />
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
