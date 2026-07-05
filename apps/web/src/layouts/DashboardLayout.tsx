import { Box, Stack } from '@mui/material';
import type { ReactNode } from 'react';
import { DashboardSidebar } from './DashboardSidebar';
import { DashboardTopHeader } from './DashboardTopHeader';

export function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Stack direction="row" sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <DashboardSidebar />
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <DashboardTopHeader />
        <Box sx={{ p: { xs: 2, md: 4 } }}>{children}</Box>
      </Box>
    </Stack>
  );
}
