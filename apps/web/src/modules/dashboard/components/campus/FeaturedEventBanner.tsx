import { Box, Button, Chip, Stack, Typography } from '@mui/material';
import AddAlertOutlinedIcon from '@mui/icons-material/AddAlertOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import type { CampusEventDto } from '../../api/campusLifeApi';

export function FeaturedEventBanner({ event }: { event: CampusEventDto }) {
  return (
    <Box
      sx={{
        position: 'relative',
        borderRadius: 3,
        overflow: 'hidden',
        minHeight: 260,
        display: 'flex',
        alignItems: 'flex-end',
        background: 'linear-gradient(135deg, #2A3468 0%, #4A3F7A 45%, #8A5A4A 100%)',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(circle at 15% 20%, rgba(255,255,255,0.12) 0, transparent 40%), radial-gradient(circle at 85% 60%, rgba(255,200,150,0.18) 0, transparent 45%)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(0deg, rgba(6,12,28,0.9) 0%, rgba(6,12,28,0.2) 60%, transparent 100%)',
        }}
      />

      <Stack spacing={1.5} sx={{ position: 'relative', p: { xs: 3, md: 4 }, maxWidth: 560 }}>
        <Chip
          label={event.tag}
          size="small"
          sx={{ bgcolor: '#2F5FE3', color: '#fff', fontWeight: 700, alignSelf: 'flex-start' }}
        />
        <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700 }}>
          {event.title}
        </Typography>
        <Typography variant="body2" sx={{ color: '#DCE2F5' }}>
          {event.description}
        </Typography>
        <Stack direction="row" spacing={1.5} sx={{ pt: 1 }}>
          <Button
            variant="outlined"
            startIcon={<AddAlertOutlinedIcon />}
            sx={{
              color: '#fff',
              borderColor: 'rgba(255,255,255,0.4)',
              '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.08)' },
            }}
          >
            Remind Me
          </Button>
          <Button
            variant="contained"
            endIcon={<ArrowForwardIcon />}
            sx={{ bgcolor: '#fff', color: 'primary.main', '&:hover': { bgcolor: '#EEF2FF' } }}
          >
            View Details
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
