import { Button, Stack, Typography } from '@mui/material';
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';
import { AcademicStatCards } from '../components/academic/AcademicStatCards';
import { CourseGradesCard } from '../components/academic/CourseGradesCard';
import { academicSummary, semesters } from '../data/mockAcademicData';
import { useAuthStore } from '../../auth/store/authStore';

export function AcademicRecordPage() {
  const user = useAuthStore((state) => state.user);

  return (
    <Stack spacing={3}>
      <Stack direction="row" sx={{ alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
        <Stack spacing={0.5}>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Academic Record
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Detailed performance history for {user?.fullName ?? 'you'}.
          </Typography>
        </Stack>
        <Button
          variant="contained"
          startIcon={<DownloadOutlinedIcon />}
          sx={{ bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' } }}
        >
          Download Transcript
        </Button>
      </Stack>

      <AcademicStatCards summary={academicSummary} />

      <CourseGradesCard semesters={semesters} lastUpdated={academicSummary.lastUpdated} />
    </Stack>
  );
}
