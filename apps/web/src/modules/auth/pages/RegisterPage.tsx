import { Box, Paper } from '@mui/material';
import { RegisterHero } from '../components/RegisterHero';
import { RegisterForm } from '../components/RegisterForm';

export function RegisterPage() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        p: { xs: 0, md: 3 },
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: 1080,
          height: { xs: 'auto', md: 640 },
          display: 'flex',
          borderRadius: { xs: 0, md: 4 },
          overflow: 'hidden',
          boxShadow: { md: '0 30px 60px rgba(18,25,58,0.15)' },
        }}
      >
        <Box sx={{ display: { xs: 'none', md: 'block' }, width: '48%' }}>
          <RegisterHero />
        </Box>
        <Box
          sx={{
            width: { xs: '100%', md: '52%' },
            p: { xs: 3, sm: 5 },
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <RegisterForm />
        </Box>
      </Paper>
    </Box>
  );
}
