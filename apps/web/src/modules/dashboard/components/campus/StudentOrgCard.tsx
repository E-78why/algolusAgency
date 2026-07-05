import { Box, Link, Paper, Stack, Typography } from '@mui/material';
import CodeOutlinedIcon from '@mui/icons-material/CodeOutlined';
import EnergySavingsLeafOutlinedIcon from '@mui/icons-material/EnergySavingsLeafOutlined';
import PaletteOutlinedIcon from '@mui/icons-material/PaletteOutlined';
import FitnessCenterOutlinedIcon from '@mui/icons-material/FitnessCenterOutlined';
import type { ClubDto } from '../../api/campusLifeApi';
import { useJoinClubMutation, useLeaveClubMutation } from '../../api/campusLifeApi';

const iconByType = {
  code: CodeOutlinedIcon,
  leaf: EnergySavingsLeafOutlinedIcon,
  palette: PaletteOutlinedIcon,
  fitness: FitnessCenterOutlinedIcon,
};

export function StudentOrgCard({ club }: { club: ClubDto }) {
  const Icon = iconByType[club.icon];
  const joinMutation = useJoinClubMutation();
  const leaveMutation = useLeaveClubMutation();
  const isPending = joinMutation.isPending || leaveMutation.isPending;

  const handleToggle = () => {
    if (club.isJoined) {
      leaveMutation.mutate(club.code);
    } else {
      joinMutation.mutate(club.code);
    }
  };

  return (
    <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Box
        sx={{
          width: 40,
          height: 40,
          borderRadius: 2,
          bgcolor: `${club.color}1A`,
          color: club.color,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 1.5,
        }}
      >
        <Icon fontSize="small" />
      </Box>

      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
        {club.name}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2, flex: 1 }}>
        {club.description}
      </Typography>

      <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="caption" color="text.secondary">
          {club.memberCount} Members
        </Typography>
        <Link
          component="button"
          type="button"
          onClick={handleToggle}
          disabled={isPending}
          underline="hover"
          sx={{ fontWeight: 700, color: club.isJoined ? '#1F9254' : 'primary.main' }}
        >
          {club.isJoined ? 'Joined ✓' : 'Join Club'}
        </Link>
      </Stack>
    </Paper>
  );
}
