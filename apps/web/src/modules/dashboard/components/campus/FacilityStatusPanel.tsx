import { Box, Chip, Paper, Stack, Typography } from '@mui/material';
import LocalLibraryOutlinedIcon from '@mui/icons-material/LocalLibraryOutlined';
import FitnessCenterOutlinedIcon from '@mui/icons-material/FitnessCenterOutlined';
import RestaurantOutlinedIcon from '@mui/icons-material/RestaurantOutlined';
import PoolOutlinedIcon from '@mui/icons-material/PoolOutlined';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
import type { FacilityDto } from '../../api/campusLifeApi';

const iconByType = {
  library: LocalLibraryOutlinedIcon,
  gym: FitnessCenterOutlinedIcon,
  grill: RestaurantOutlinedIcon,
  pool: PoolOutlinedIcon,
};

export function FacilityStatusPanel({ facilities }: { facilities: FacilityDto[] }) {
  return (
    <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3 }}>
      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
        Facility Status
      </Typography>

      <Stack spacing={1.5} sx={{ mb: 2.5 }}>
        {facilities.map((facility) => {
          const Icon = iconByType[facility.icon];
          return (
            <Stack key={facility.id} direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
              <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: 1.5,
                    bgcolor: '#EEF2FF',
                    color: 'primary.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon sx={{ fontSize: 17 }} />
                </Box>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {facility.name}
                </Typography>
              </Stack>
              <Chip
                label={facility.open ? 'Open' : 'Closed'}
                size="small"
                sx={{
                  bgcolor: facility.open ? '#E8F7EE' : '#F1F1F4',
                  color: facility.open ? '#1F9254' : '#6B7280',
                  fontWeight: 700,
                }}
              />
            </Stack>
          );
        })}
      </Stack>

      <Box
        sx={{
          position: 'relative',
          borderRadius: 2,
          height: 140,
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #DCE2F5 0%, #C4CDEE 100%)',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(30deg, rgba(47,95,227,0.15) 25%, transparent 25%), linear-gradient(-30deg, rgba(47,95,227,0.1) 25%, transparent 25%)',
            backgroundSize: '24px 24px',
          }}
        />
        <Stack
          spacing={0.5}
          sx={{
            position: 'absolute',
            inset: 0,
            alignItems: 'center',
            justifyContent: 'center',
            color: 'primary.main',
          }}
        >
          <MapOutlinedIcon />
          <Typography variant="caption" sx={{ fontWeight: 700 }}>
            Interactive Campus Map
          </Typography>
        </Stack>
      </Box>
    </Paper>
  );
}
