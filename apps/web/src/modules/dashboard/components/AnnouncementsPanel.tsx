import { Box, Button, Divider, Link, Paper, Stack, Typography } from '@mui/material';
import type { Announcement, AnnouncementCategory } from '../data/mockDashboardData';

const categoryColors: Record<AnnouncementCategory, { bg: string; color: string }> = {
  'Campus Event': { bg: '#EEF2FF', color: '#2F5FE3' },
  'Academic Affairs': { bg: '#F1EEFB', color: '#6D4FC4' },
  Alert: { bg: '#FDECEC', color: '#D33A3A' },
  'Student Life': { bg: '#E8F7EE', color: '#1F9254' },
};

function AnnouncementRow({ category, postedAgo, title }: Announcement) {
  const colors = categoryColors[category];
  return (
    <Stack spacing={0.5}>
      <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
        <Box
          sx={{
            display: 'inline-flex',
            px: 1,
            py: 0.25,
            borderRadius: 1,
            bgcolor: colors.bg,
            color: colors.color,
          }}
        >
          <Typography variant="caption" sx={{ fontWeight: 700 }}>
            {category}
          </Typography>
        </Box>
        <Typography variant="caption" color="text.secondary">
          {postedAgo}
        </Typography>
      </Stack>
      <Typography variant="body2" sx={{ fontWeight: 600 }}>
        {title}
      </Typography>
    </Stack>
  );
}

export function AnnouncementsPanel({ announcements }: { announcements: Announcement[] }) {
  return (
    <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3 }}>
      <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          Announcements
        </Typography>
        <Link href="#" underline="hover" variant="caption" sx={{ fontWeight: 600 }}>
          View All Notices
        </Link>
      </Stack>

      <Stack spacing={2} divider={<Divider flexItem />}>
        {announcements.map((announcement, index) => (
          <AnnouncementRow key={index} {...announcement} />
        ))}
      </Stack>

      <Button fullWidth variant="outlined" sx={{ mt: 2.5, borderColor: 'divider', color: 'text.primary' }}>
        Archive & Past Notices
      </Button>
    </Paper>
  );
}
