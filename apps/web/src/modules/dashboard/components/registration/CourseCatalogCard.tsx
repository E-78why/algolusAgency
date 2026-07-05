import { Box, Button, Chip, Paper, Stack, Typography } from '@mui/material';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import CheckOutlinedIcon from '@mui/icons-material/CheckOutlined';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import type { CourseDto } from '../../api/courseApi';

export function CourseCatalogCard({
  course,
  inCart,
  hasConflict,
  onAdd,
}: {
  course: CourseDto;
  inCart: boolean;
  hasConflict: boolean;
  onAdd: () => void;
}) {
  return (
    <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Stack direction="row" spacing={1} sx={{ mb: 1.5 }}>
        <Chip
          label={course.code}
          size="small"
          sx={{ bgcolor: '#EEF2FF', color: 'primary.main', fontWeight: 700 }}
        />
        {hasConflict ? (
          <Chip
            icon={<WarningAmberOutlinedIcon sx={{ fontSize: 14 }} />}
            label="Conflict"
            size="small"
            sx={{ bgcolor: '#FDECEC', color: '#D33A3A', fontWeight: 700 }}
          />
        ) : (
          <Chip
            icon={<MenuBookOutlinedIcon sx={{ fontSize: 14 }} />}
            label={`${course.credits} Credits`}
            size="small"
            variant="outlined"
            sx={{ borderColor: 'divider', color: 'text.secondary', fontWeight: 600 }}
          />
        )}
      </Stack>

      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
        {course.title}
      </Typography>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{
          mb: 1.5,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}
      >
        {course.description}
      </Typography>

      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
        <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
          <PersonOutlineOutlinedIcon sx={{ fontSize: 15 }} color="action" />
          <Typography variant="caption" color="text.secondary">
            {course.instructor}
          </Typography>
        </Stack>
        <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
          <AccessTimeOutlinedIcon sx={{ fontSize: 15 }} color="action" />
          <Typography variant="caption" color="text.secondary">
            {course.schedule}
          </Typography>
        </Stack>
      </Stack>

      <Box sx={{ mt: 'auto' }}>
        {inCart ? (
          <Button
            fullWidth
            variant="contained"
            startIcon={<CheckOutlinedIcon />}
            disabled
            sx={{
              bgcolor: '#2F5FE3',
              color: '#fff',
              '&.Mui-disabled': { bgcolor: '#2F5FE3', color: '#fff', opacity: 0.9 },
            }}
          >
            Added
          </Button>
        ) : (
          <Button
            fullWidth
            variant="outlined"
            startIcon={<ShoppingCartOutlinedIcon />}
            onClick={onAdd}
            disabled={hasConflict}
            sx={{ borderColor: 'divider', color: 'text.primary' }}
          >
            Add to Cart
          </Button>
        )}
      </Box>
    </Paper>
  );
}
