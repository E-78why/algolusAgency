import { Box, Button, Chip, Paper, Stack, Typography } from '@mui/material';
import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined';
import MailOutlineOutlinedIcon from '@mui/icons-material/MailOutlineOutlined';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';
import type { AdvisorAvailabilityDto } from '../../api/supportApi';

export function ContactSupportBanner({ advisor }: { advisor: AdvisorAvailabilityDto }) {
  return (
    <Paper
      sx={{
        position: 'relative',
        borderRadius: 3,
        overflow: 'hidden',
        bgcolor: 'primary.main',
        color: '#fff',
        p: { xs: 3, md: 4 },
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        alignItems: { md: 'center' },
        justifyContent: 'space-between',
        gap: 3,
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, rgba(124,156,255,0.25) 0%, rgba(18,25,58,0) 55%)',
          pointerEvents: 'none',
        }}
      />

      <Box sx={{ position: 'relative', maxWidth: 480 }}>
        <Chip
          label="DIRECT ASSISTANCE"
          size="small"
          sx={{ bgcolor: 'rgba(255,255,255,0.12)', color: '#9FB2E8', fontWeight: 700, letterSpacing: 0.5, mb: 1.5 }}
        />
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
          Contact Support
        </Typography>
        <Typography variant="body2" sx={{ color: '#C4CDEE', mb: 2.5 }}>
          Our team is available 24/7 for technical issues and 9 AM - 5 PM for academic advising. Reach out via your
          preferred channel.
        </Typography>
        <Stack direction="row" spacing={1.5}>
          <Button
            variant="outlined"
            startIcon={<ChatBubbleOutlineOutlinedIcon />}
            sx={{
              color: '#fff',
              borderColor: 'rgba(255,255,255,0.4)',
              '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.08)' },
            }}
          >
            Live Chat
          </Button>
          <Button
            variant="outlined"
            startIcon={<MailOutlineOutlinedIcon />}
            sx={{
              color: '#fff',
              borderColor: 'rgba(255,255,255,0.4)',
              '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.08)' },
            }}
          >
            Email Support
          </Button>
        </Stack>
      </Box>

      <Paper
        sx={{
          position: 'relative',
          p: 2,
          borderRadius: 2.5,
          bgcolor: '#fff',
          color: 'text.primary',
          minWidth: 220,
          flexShrink: 0,
        }}
      >
        <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center', mb: 1.5 }}>
          <Box
            sx={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              bgcolor: '#EEF2FF',
              color: 'primary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <EventAvailableOutlinedIcon sx={{ fontSize: 17 }} />
          </Box>
          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, display: 'block' }}>
              NEXT AVAILABLE ADVISOR
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              {advisor.label}
            </Typography>
          </Box>
        </Stack>
        <Button
          fullWidth
          variant="contained"
          sx={{ bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' } }}
        >
          Schedule
        </Button>
      </Paper>
    </Paper>
  );
}
