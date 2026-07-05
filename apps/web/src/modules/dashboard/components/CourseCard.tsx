import { Box, Chip, LinearProgress, Paper, Stack, Typography } from '@mui/material';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import type { CourseProgress } from '../data/mockDashboardData';

export function CourseCard({ course }: { course: CourseProgress }) {
  return (
    <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3 }}>
      <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
        <Chip
          label={course.code}
          size="small"
          sx={{ bgcolor: '#EEF2FF', color: 'primary.main', fontWeight: 700 }}
        />
        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
          {course.percentComplete}% Complete
        </Typography>
      </Stack>

      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
        {course.name}
      </Typography>

      <LinearProgress
        variant="determinate"
        value={course.percentComplete}
        sx={{
          height: 6,
          borderRadius: 3,
          bgcolor: '#EEF0F6',
          mb: 1.5,
          '& .MuiLinearProgress-bar': { bgcolor: '#2F5FE3', borderRadius: 3 },
        }}
      />

      <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="caption" color="text.secondary">
          Next: {course.nextTask}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary' }}>
          <ChevronRightIcon fontSize="small" />
        </Box>
      </Stack>
    </Paper>
  );
}
