import { Box, Grid, Link, Stack, Typography } from '@mui/material';
import { WelcomeBanner } from '../components/WelcomeBanner';
import { NextClassCard } from '../components/NextClassCard';
import { CourseCard } from '../components/CourseCard';
import { AnnouncementsPanel } from '../components/AnnouncementsPanel';
import { activeCourses, announcements, nextClass } from '../data/mockDashboardData';
import { useAuthStore } from '../../auth/store/authStore';

export function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const firstName = user?.fullName?.split(' ')[0] ?? 'there';

  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, lg: 8 }}>
        <Stack spacing={0}>
          <WelcomeBanner firstName={firstName} taskCount={3} nextClassStartsIn={nextClass.startsIn} />
          <NextClassCard nextClass={nextClass} />
        </Stack>

        <Box sx={{ mt: 4 }}>
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              Active Courses
            </Typography>
            <Link href="#" underline="hover" variant="body2" sx={{ fontWeight: 600 }}>
              View All Courses
            </Link>
          </Stack>
          <Grid container spacing={2}>
            {activeCourses.map((course) => (
              <Grid key={course.code} size={{ xs: 12, sm: 6 }}>
                <CourseCard course={course} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Grid>

      <Grid size={{ xs: 12, lg: 4 }}>
        <AnnouncementsPanel announcements={announcements} />
      </Grid>
    </Grid>
  );
}
