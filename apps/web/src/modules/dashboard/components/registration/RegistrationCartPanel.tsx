import { Box, Button, IconButton, Paper, Stack, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import type { CourseDto } from '../../api/courseApi';

export function RegistrationCartPanel({
  cartCourses,
  totalCredits,
  maxCredits,
  onRemove,
  onComplete,
  isSubmitting,
  hasPendingChanges,
}: {
  cartCourses: CourseDto[];
  totalCredits: number;
  maxCredits: number;
  onRemove: (code: string) => void;
  onComplete: () => void;
  isSubmitting: boolean;
  hasPendingChanges: boolean;
}) {
  return (
    <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3, position: 'sticky', top: 88 }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 2 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          Registration Cart
        </Typography>
        <Box
          sx={{
            width: 22,
            height: 22,
            borderRadius: '50%',
            bgcolor: 'primary.main',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 12,
            fontWeight: 700,
          }}
        >
          {cartCourses.length}
        </Box>
      </Stack>

      <Stack spacing={1.5} sx={{ mb: 2 }}>
        {cartCourses.length === 0 && (
          <Typography variant="body2" color="text.secondary">
            Your cart is empty. Add courses from the catalog to get started.
          </Typography>
        )}
        {cartCourses.map((course) => (
          <Paper key={course.code} variant="outlined" sx={{ p: 1.5, borderRadius: 2 }}>
            <Stack direction="row" sx={{ alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                {course.code}
              </Typography>
              <IconButton size="small" onClick={() => onRemove(course.code)} aria-label={`Remove ${course.code}`}>
                <CloseIcon fontSize="small" />
              </IconButton>
            </Stack>
            <Typography variant="body2" sx={{ mb: 0.25 }}>
              {course.title}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {course.credits} Credits &bull; {course.schedule}
            </Typography>
          </Paper>
        ))}
      </Stack>

      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
        <Typography variant="body2" color="text.secondary">
          Total Credits
        </Typography>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          {totalCredits}
        </Typography>
      </Stack>

      <Stack
        direction="row"
        spacing={1}
        sx={{ bgcolor: '#EEF2FF', color: 'primary.main', borderRadius: 2, p: 1.5, mb: 2, alignItems: 'flex-start' }}
      >
        <InfoOutlinedIcon sx={{ fontSize: 18 }} />
        <Typography variant="caption">
          A maximum of {maxCredits} credits can be registered per semester.
        </Typography>
      </Stack>

      <Button
        fullWidth
        variant="contained"
        onClick={onComplete}
        disabled={!hasPendingChanges || isSubmitting}
        sx={{ bgcolor: 'primary.main', py: 1.2, '&:hover': { bgcolor: 'primary.dark' } }}
      >
        {isSubmitting ? 'Submitting…' : 'Complete Registration'}
      </Button>
    </Paper>
  );
}
