import { Box, Chip, Paper, Stack, Typography } from '@mui/material';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import type { nextClass as NextClassType } from '../data/mockDashboardData';

export function NextClassCard({ nextClass }: { nextClass: typeof NextClassType }) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: { xs: 2.5, md: 3 },
        borderRadius: 3,
        mt: -3,
        mx: { xs: 1, md: 2 },
        position: 'relative',
        bgcolor: '#fff',
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        cursor: 'pointer',
        '&:hover': { boxShadow: 2 },
      }}
    >
      <Box
        sx={{
          width: 44,
          height: 44,
          borderRadius: 2,
          bgcolor: '#EEF2FF',
          color: 'primary.main',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <AccessTimeOutlinedIcon />
      </Box>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 0.8, lineHeight: 1.4 }}>
            Next Class
          </Typography>
          <Chip
            label={`Starts in ${nextClass.startsIn}`}
            size="small"
            sx={{ bgcolor: '#FFF1E6', color: '#B5540A', fontWeight: 600 }}
          />
        </Stack>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          {nextClass.title}
        </Typography>
        <Stack direction="row" spacing={2} sx={{ mt: 0.5, flexWrap: 'wrap' }}>
          <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
            <PlaceOutlinedIcon fontSize="inherit" color="action" />
            <Typography variant="caption" color="text.secondary">
              {nextClass.location}
            </Typography>
          </Stack>
          <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
            <PersonOutlineOutlinedIcon fontSize="inherit" color="action" />
            <Typography variant="caption" color="text.secondary">
              {nextClass.instructor}
            </Typography>
          </Stack>
        </Stack>
      </Box>

      <ChevronRightIcon color="action" />
    </Paper>
  );
}
