import { Box, Stack, Typography } from '@mui/material';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';

function StatPill({ value, label }: { value: string; label: string }) {
  return (
    <Box
      sx={{
        bgcolor: 'rgba(10,15,38,0.55)',
        border: '1px solid rgba(255,255,255,0.12)',
        borderRadius: 2,
        px: 2,
        py: 1,
        minWidth: 110,
      }}
    >
      <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 700, lineHeight: 1.2 }}>
        {value}
      </Typography>
      <Typography variant="caption" sx={{ color: '#C4CDEE' }}>
        {label}
      </Typography>
    </Box>
  );
}

export function LoginHero() {
  const dotCount = 3;
  const activeDot = 1;

  return (
    <Box
      sx={{
        position: 'relative',
        height: '100%',
        width: '100%',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(150deg, #0E2A4D 0%, #1B3E68 40%, #2E5C8A 75%, #3E6E9A 100%)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(115deg, rgba(255,255,255,0.10) 0%, transparent 18%), ' +
            'linear-gradient(115deg, transparent 22%, rgba(255,255,255,0.06) 24%, transparent 26%), ' +
            'linear-gradient(115deg, transparent 34%, rgba(255,255,255,0.06) 36%, transparent 38%), ' +
            'linear-gradient(115deg, transparent 46%, rgba(255,255,255,0.08) 48%, transparent 50%)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(0deg, rgba(6,12,28,0.95) 0%, rgba(6,12,28,0.25) 55%, transparent 100%)',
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
          <SchoolOutlinedIcon sx={{ color: '#fff' }} fontSize="small" />
          <Typography
            variant="overline"
            sx={{ color: '#fff', fontWeight: 700, letterSpacing: 1.2, lineHeight: 1 }}
          >
            Lumina University
          </Typography>
        </Stack>

        <Stack spacing={1}>
          <Typography variant="h4" sx={{ color: '#fff', fontWeight: 700 }}>
            Your future starts here.
          </Typography>
          <Typography variant="body2" sx={{ color: '#C4CDEE', maxWidth: 380 }}>
            Access your personalized academic portal to track progress, connect with faculty, and
            manage your campus life.
          </Typography>
        </Stack>

        <Stack direction="row" spacing={2}>
          <StatPill value="15k+" label="Active Students" />
          <StatPill value="200+" label="Global Courses" />
        </Stack>

        <Stack direction="row" spacing={0.75} sx={{ pt: 1 }}>
          {Array.from({ length: dotCount }).map((_, index) => (
            <Box
              key={index}
              sx={{
                width: index === activeDot ? 18 : 6,
                height: 6,
                borderRadius: 3,
                bgcolor: index === activeDot ? '#fff' : 'rgba(255,255,255,0.35)',
                transition: 'all 0.2s ease',
              }}
            />
          ))}
        </Stack>
      </Stack>
    </Box>
  );
}
