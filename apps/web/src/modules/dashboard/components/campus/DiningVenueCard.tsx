import { Box, Chip, Paper, Stack, Typography } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import type { DiningVenueDto } from '../../api/campusLifeApi';

const gradients = [
  'linear-gradient(135deg, #4A3F7A 0%, #8A5A4A 100%)',
  'linear-gradient(135deg, #6B4226 0%, #B5540A 100%)',
  'linear-gradient(135deg, #1F9254 0%, #2F5FE3 100%)',
];

export function DiningVenueCard({ venue, index }: { venue: DiningVenueDto; index: number }) {
  const gradient = gradients[index % gradients.length];

  return (
    <Paper variant="outlined" sx={{ borderRadius: 3, overflow: 'hidden' }}>
      <Box sx={{ height: 120, background: gradient, position: 'relative' }}>
        <Chip
          label={venue.open ? 'Open Now' : 'Closed'}
          size="small"
          sx={{
            position: 'absolute',
            top: 10,
            right: 10,
            bgcolor: venue.open ? '#E8F7EE' : '#F1F1F4',
            color: venue.open ? '#1F9254' : '#6B7280',
            fontWeight: 700,
          }}
        />
      </Box>

      <Box sx={{ p: 2 }}>
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 0.5 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
            {venue.name}
          </Typography>
          <Stack direction="row" spacing={0.4} sx={{ alignItems: 'center' }}>
            <StarIcon sx={{ fontSize: 15, color: '#F5A623' }} />
            <Typography variant="caption" sx={{ fontWeight: 700 }}>
              {venue.rating.toFixed(1)}
            </Typography>
          </Stack>
        </Stack>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          {venue.description}
        </Typography>

        <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
          <AccessTimeOutlinedIcon sx={{ fontSize: 15 }} color="action" />
          <Typography variant="caption" color="text.secondary">
            {venue.hours}
          </Typography>
        </Stack>
      </Box>
    </Paper>
  );
}
