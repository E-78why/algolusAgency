import { Box, Stack, Typography } from '@mui/material';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined';
import Diversity3OutlinedIcon from '@mui/icons-material/Diversity3Outlined';

function StatBadge({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
      <Box
        sx={{
          width: 32,
          height: 32,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'rgba(255,255,255,0.12)',
          color: '#BFD0FF',
          flexShrink: 0,
        }}
      >
        {icon}
      </Box>
      <Stack spacing={0}>
        <Typography
          variant="caption"
          sx={{ color: '#9FB2E8', letterSpacing: 1, fontWeight: 600, lineHeight: 1.2 }}
        >
          {label}
        </Typography>
        <Typography variant="body2" sx={{ color: '#fff', fontWeight: 700, lineHeight: 1.2 }}>
          {value}
        </Typography>
      </Stack>
    </Stack>
  );
}

export function RegisterHero() {
  return (
    <Box
      sx={{
        position: 'relative',
        height: '100%',
        width: '100%',
        borderRadius: { md: 4 },
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Box
        sx={{
          flex: 1,
          position: 'relative',
          background:
            'linear-gradient(160deg, #2A3468 0%, #4A3F7A 45%, #8A5A4A 100%)',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'radial-gradient(circle at 20% 30%, rgba(255,255,255,0.08) 0, transparent 45%), radial-gradient(circle at 80% 70%, rgba(255,200,150,0.15) 0, transparent 40%)',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: 24,
            right: 24,
            width: 168,
            bgcolor: '#fff',
            borderRadius: 2,
            boxShadow: '0 20px 40px rgba(0,0,0,0.35)',
            p: 1.5,
            display: { xs: 'none', md: 'block' },
          }}
        >
          <Typography variant="caption" sx={{ fontWeight: 700, color: '#12193A' }}>
            REGISTER
          </Typography>
          <Stack spacing={0.6} sx={{ mt: 1 }}>
            <Box sx={{ height: 6, borderRadius: 1, bgcolor: '#EEF0F6' }} />
            <Box sx={{ height: 6, borderRadius: 1, bgcolor: '#EEF0F6', width: '85%' }} />
            <Box sx={{ height: 6, borderRadius: 1, bgcolor: '#EEF0F6', width: '70%' }} />
            <Box
              sx={{
                height: 14,
                borderRadius: 1,
                bgcolor: '#12193A',
                mt: 0.5,
                width: '60%',
              }}
            />
          </Stack>
        </Box>
      </Box>

      <Box
        sx={{
          flex: 1.2,
          position: 'relative',
          background: 'linear-gradient(200deg, #3B4A8A 0%, #263165 55%, #12193A 100%)',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'radial-gradient(circle at 70% 20%, rgba(255,255,255,0.10) 0, transparent 40%)',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(0deg, rgba(10,15,38,0.96) 0%, rgba(10,15,38,0.35) 60%, transparent 100%)',
          }}
        />
        <Stack
          spacing={2.5}
          sx={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            p: { xs: 3, md: 4 },
          }}
        >
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <SchoolOutlinedIcon sx={{ color: '#fff' }} />
            <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 700 }}>
              Lumina University
            </Typography>
          </Stack>

          <Stack spacing={1}>
            <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
              Start Your Academic Journey.
            </Typography>
            <Typography variant="body2" sx={{ color: '#C4CDEE', maxWidth: 380 }}>
              Join a community of scholars, innovators, and leaders. Access your personalized
              student portal and manage your academic future with ease.
            </Typography>
          </Stack>

          <Stack direction="row" spacing={4}>
            <StatBadge
              icon={<EmojiEventsOutlinedIcon fontSize="small" />}
              label="EXCELLENCE"
              value="EST. 1894"
            />
            <StatBadge
              icon={<Diversity3OutlinedIcon fontSize="small" />}
              label="COMMUNITY"
              value="15k+ Students"
            />
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}
