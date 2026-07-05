import { Link as RouterLink, useLocation } from 'react-router';
import { Box, Stack, Typography } from '@mui/material';
import SpaceDashboardOutlinedIcon from '@mui/icons-material/SpaceDashboardOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import EventNoteOutlinedIcon from '@mui/icons-material/EventNoteOutlined';
import Diversity3OutlinedIcon from '@mui/icons-material/Diversity3Outlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined';
import SchoolIcon from '@mui/icons-material/School';
import type { SvgIconComponent } from '@mui/icons-material';

interface NavItem {
  label: string;
  path: string;
  icon: SvgIconComponent;
}

const primaryNavItems: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: SpaceDashboardOutlinedIcon },
  { label: 'Academic Record', path: '/academic-record', icon: DescriptionOutlinedIcon },
  { label: 'Course Registration', path: '/course-registration', icon: EventNoteOutlinedIcon },
  { label: 'Campus Life', path: '/campus-life', icon: Diversity3OutlinedIcon },
  { label: 'Financial Aid', path: '/financial-aid', icon: AccountBalanceWalletOutlinedIcon },
];

const secondaryNavItems: NavItem[] = [
  { label: 'Settings', path: '/settings', icon: SettingsOutlinedIcon },
  { label: 'Support', path: '/support', icon: HelpOutlineOutlinedIcon },
];

function NavRow({ label, path, icon: Icon }: NavItem) {
  const location = useLocation();
  const active = location.pathname === path;

  return (
    <Stack
      component={RouterLink}
      to={path}
      direction="row"
      spacing={1.5}
      sx={{
        alignItems: 'center',
        px: 1.5,
        py: 1,
        borderRadius: 2,
        textDecoration: 'none',
        bgcolor: active ? '#EEF2FF' : 'transparent',
        color: active ? 'primary.main' : 'text.secondary',
        '&:hover': { bgcolor: active ? '#EEF2FF' : 'action.hover' },
      }}
    >
      <Icon fontSize="small" />
      <Typography variant="body2" sx={{ fontWeight: active ? 700 : 500 }}>
        {label}
      </Typography>
    </Stack>
  );
}

export function DashboardSidebar() {
  return (
    <Box
      component="aside"
      sx={{
        width: 240,
        flexShrink: 0,
        height: '100vh',
        position: 'sticky',
        top: 0,
        bgcolor: '#fff',
        borderRight: '1px solid',
        borderColor: 'divider',
        display: { xs: 'none', md: 'flex' },
        flexDirection: 'column',
        justifyContent: 'space-between',
        py: 3,
      }}
    >
      <Box>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', px: 2, mb: 4 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 1.5,
              bgcolor: 'primary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <SchoolIcon sx={{ color: '#fff' }} fontSize="small" />
          </Box>
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
              State University
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Student Portal
            </Typography>
          </Box>
        </Stack>

        <Stack spacing={0.5} sx={{ px: 1.5 }}>
          {primaryNavItems.map((item) => (
            <NavRow key={item.label} {...item} />
          ))}
        </Stack>
      </Box>

      <Stack spacing={0.5} sx={{ px: 1.5 }}>
        {secondaryNavItems.map((item) => (
          <NavRow key={item.label} {...item} />
        ))}
      </Stack>
    </Box>
  );
}
