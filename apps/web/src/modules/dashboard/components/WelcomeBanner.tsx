import { Box, Button, Stack, Typography } from '@mui/material';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';

export function WelcomeBanner({
  firstName,
  taskCount,
  nextClassStartsIn,
}: {
  firstName: string;
  taskCount: number;
  nextClassStartsIn: string;
}) {
  return (
    <Box
      sx={{
        bgcolor: 'primary.main',
        borderRadius: 3,
        px: { xs: 3, md: 4 },
        py: { xs: 3, md: 3.5 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 2,
      }}
    >
      <Stack spacing={0.5}>
        <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700 }}>
          Hello, {firstName}!
        </Typography>
        <Typography variant="body2" sx={{ color: '#C4CDEE' }}>
          Welcome back. You have {taskCount} tasks due this week and your next class starts in{' '}
          {nextClassStartsIn}.
        </Typography>
      </Stack>
      <Button
        variant="outlined"
        startIcon={<NotificationsNoneOutlinedIcon />}
        sx={{
          color: '#fff',
          borderColor: 'rgba(255,255,255,0.4)',
          flexShrink: 0,
          '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.08)' },
        }}
      >
        View Notifications
      </Button>
    </Box>
  );
}
