import { Box, Grid, Paper, Typography } from '@mui/material';
import LockResetOutlinedIcon from '@mui/icons-material/LockResetOutlined';
import EventNoteOutlinedIcon from '@mui/icons-material/EventNoteOutlined';
import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined';
import type { SvgIconComponent } from '@mui/icons-material';
import type { SupportQuickLinkDto } from '../../api/supportApi';

const iconByType: Record<SupportQuickLinkDto['icon'], SvgIconComponent> = {
  password: LockResetOutlinedIcon,
  courses: EventNoteOutlinedIcon,
  financialAid: AccountBalanceOutlinedIcon,
};

export function SupportQuickLinksGrid({ links }: { links: SupportQuickLinkDto[] }) {
  return (
    <Grid container spacing={2}>
      {links.map((link) => {
        const Icon = iconByType[link.icon];
        return (
          <Grid key={link.id} size={{ xs: 12, sm: 4 }}>
            <Paper
              variant="outlined"
              sx={{
                p: 2.5,
                borderRadius: 3,
                height: '100%',
                cursor: 'pointer',
                transition: 'border-color 0.15s, box-shadow 0.15s',
                '&:hover': { borderColor: 'primary.main', boxShadow: '0 4px 14px rgba(18,25,58,0.08)' },
              }}
            >
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  bgcolor: '#EEF2FF',
                  color: 'primary.main',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 1.5,
                }}
              >
                <Icon fontSize="small" />
              </Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>
                {link.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {link.description}
              </Typography>
            </Paper>
          </Grid>
        );
      })}
    </Grid>
  );
}
