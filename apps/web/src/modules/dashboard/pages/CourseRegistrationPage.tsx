import { useState } from 'react';
import { Alert, CircularProgress, Grid, Stack, Typography } from '@mui/material';
import { CourseCatalogCard } from '../components/registration/CourseCatalogCard';
import { RegistrationCartPanel } from '../components/registration/RegistrationCartPanel';
import { maxCreditsPerSemester, semesterLabel } from '../data/mockCourseCatalog';
import {
  useCompleteRegistrationMutation,
  useCourseCatalogQuery,
  useMyEnrollmentsQuery,
  useWithdrawEnrollmentMutation,
} from '../api/courseApi';
import { ApiError } from '../../../api/client';

export function CourseRegistrationPage() {
  const [pendingCodes, setPendingCodes] = useState<string[]>([]);

  const catalogQuery = useCourseCatalogQuery();
  const enrollmentsQuery = useMyEnrollmentsQuery();
  const completeRegistrationMutation = useCompleteRegistrationMutation();
  const withdrawMutation = useWithdrawEnrollmentMutation();

  const catalog = catalogQuery.data ?? [];
  const enrolled = enrollmentsQuery.data ?? [];
  const enrolledCodes = enrolled.map((course) => course.code);

  const pendingCourses = catalog.filter(
    (course) => pendingCodes.includes(course.code) && !enrolledCodes.includes(course.code),
  );
  const cartCourses = [...enrolled, ...pendingCourses];
  const cartCodes = cartCourses.map((course) => course.code);
  const totalCredits = cartCourses.reduce((sum, course) => sum + course.credits, 0);

  const isConflict = (courseCode: string, schedule: string) =>
    !cartCodes.includes(courseCode) && cartCourses.some((cartCourse) => cartCourse.schedule === schedule);

  const handleAdd = (code: string) => {
    setPendingCodes((current) => (current.includes(code) ? current : [...current, code]));
  };

  const handleRemove = (code: string) => {
    if (enrolledCodes.includes(code)) {
      withdrawMutation.mutate(code);
      return;
    }
    setPendingCodes((current) => current.filter((existing) => existing !== code));
  };

  const handleCompleteRegistration = () => {
    if (pendingCodes.length === 0) {
      return;
    }
    completeRegistrationMutation.mutate(pendingCodes, {
      onSuccess: () => setPendingCodes([]),
    });
  };

  const loadError = catalogQuery.error ?? enrollmentsQuery.error;
  const actionError = completeRegistrationMutation.error ?? withdrawMutation.error;
  const actionErrorMessage = actionError instanceof ApiError ? actionError.message : null;

  if (catalogQuery.isLoading || enrollmentsQuery.isLoading) {
    return (
      <Stack sx={{ alignItems: 'center', justifyContent: 'center', minHeight: 300 }}>
        <CircularProgress />
      </Stack>
    );
  }

  if (loadError) {
    return (
      <Alert severity="error">
        {loadError instanceof ApiError ? loadError.message : 'Could not load the course catalog. Please try again.'}
      </Alert>
    );
  }

  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, lg: 8 }}>
        <Stack spacing={0.5} sx={{ mb: 2.5 }}>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Course Catalog
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {semesterLabel}
          </Typography>
        </Stack>

        <Grid container spacing={2}>
          {catalog.map((course) => (
            <Grid key={course.code} size={{ xs: 12, sm: 6 }}>
              <CourseCatalogCard
                course={course}
                inCart={cartCodes.includes(course.code)}
                hasConflict={isConflict(course.code, course.schedule)}
                onAdd={() => handleAdd(course.code)}
              />
            </Grid>
          ))}
        </Grid>
      </Grid>

      <Grid size={{ xs: 12, lg: 4 }}>
        {actionErrorMessage && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {actionErrorMessage}
          </Alert>
        )}
        {completeRegistrationMutation.isSuccess && pendingCodes.length === 0 && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Registration updated successfully.
          </Alert>
        )}
        <RegistrationCartPanel
          cartCourses={cartCourses}
          totalCredits={totalCredits}
          maxCredits={maxCreditsPerSemester}
          onRemove={handleRemove}
          onComplete={handleCompleteRegistration}
          isSubmitting={completeRegistrationMutation.isPending}
          hasPendingChanges={pendingCodes.length > 0}
        />
      </Grid>
    </Grid>
  );
}
