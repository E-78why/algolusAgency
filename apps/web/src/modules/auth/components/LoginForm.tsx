import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import AlternateEmailIcon from '@mui/icons-material/AlternateEmail';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { loginSchema, type LoginFormValues } from '../schemas/loginSchema';
import { useLoginMutation } from '../api/authApi';
import { useAuthStore } from '../store/authStore';
import { ApiError } from '../../../api/client';

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <Typography
      variant="caption"
      sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 0.6, mb: 0.5, display: 'block' }}
    >
      {children}
    </Typography>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9c1.7-1.57 2.7-3.88 2.7-6.62z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.54-1.83.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.96v2.33A9 9 0 0 0 9 18z"
      />
      <path
        fill="#FBBC05"
        d="M3.95 10.7A5.4 5.4 0 0 1 3.67 9c0-.59.1-1.17.28-1.7V4.97H.96A9 9 0 0 0 0 9c0 1.45.35 2.83.96 4.03l2.99-2.33z"
      />
      <path
        fill="#EA4335"
        d="M9 3.58c1.32 0 2.5.46 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.97l2.99 2.33C4.66 5.17 6.65 3.58 9 3.58z"
      />
    </svg>
  );
}

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const sessionExpired = useAuthStore((state) => state.sessionExpired);
  const clearSessionExpired = useAuthStore((state) => state.clearSessionExpired);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', rememberMe: false },
  });

  const loginMutation = useLoginMutation();

  const onSubmit = (values: LoginFormValues) => {
    clearSessionExpired();
    loginMutation.mutate(values, {
      onSuccess: () => navigate('/dashboard'),
    });
  };

  const apiErrorMessage =
    loginMutation.error instanceof ApiError
      ? loginMutation.error.status === 401
        ? 'Incorrect email or password.'
        : loginMutation.error.message
      : loginMutation.error
        ? 'Something went wrong. Please try again.'
        : null;

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      sx={{ width: '100%', maxWidth: 400, mx: 'auto', display: 'flex', flexDirection: 'column', height: '100%' }}
    >
      <Box sx={{ flex: 1 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main' }}>
          Log In
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 3 }}>
          Enter your details to access your account.
        </Typography>

        {loginMutation.isSuccess && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Signed in successfully.
          </Alert>
        )}
        {sessionExpired && !loginMutation.isSuccess && !apiErrorMessage && (
          <Alert severity="info" sx={{ mb: 2 }}>
            Your session has expired. Please sign in again.
          </Alert>
        )}
        {apiErrorMessage && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {apiErrorMessage}
          </Alert>
        )}

        <Stack spacing={2}>
          <Box>
            <FieldLabel>Student Email</FieldLabel>
            <TextField
              fullWidth
              placeholder="j.doe@lumina.edu"
              error={!!errors.email}
              helperText={errors.email?.message}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <AlternateEmailIcon fontSize="small" color="action" />
                    </InputAdornment>
                  ),
                },
              }}
              {...register('email')}
            />
          </Box>

          <Box>
            <FieldLabel>Password</FieldLabel>
            <TextField
              fullWidth
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              error={!!errors.password}
              helperText={errors.password?.message}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlinedIcon fontSize="small" color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        onClick={() => setShowPassword((v) => !v)}
                        edge="end"
                        aria-label="toggle password visibility"
                      >
                        {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
              {...register('password')}
            />
          </Box>

          <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <FormControlLabel
              control={<Checkbox size="small" {...register('rememberMe')} />}
              label={
                <Typography variant="body2" color="text.secondary">
                  Remember me
                </Typography>
              }
            />
            <Link href="#" underline="hover" variant="body2">
              Forgot password?
            </Link>
          </Stack>

          <Button
            type="submit"
            fullWidth
            size="large"
            variant="contained"
            disabled={loginMutation.isPending}
            endIcon={<ArrowForwardIcon />}
            sx={{ bgcolor: '#2F5FE3', py: 1.3, '&:hover': { bgcolor: '#2450C4' } }}
          >
            {loginMutation.isPending ? 'Signing in…' : 'Log In'}
          </Button>

          <Divider>
            <Typography variant="caption" color="text.secondary" sx={{ letterSpacing: 0.6 }}>
              OR SIGN IN WITH
            </Typography>
          </Divider>

          <Button
            fullWidth
            variant="outlined"
            size="large"
            startIcon={<GoogleIcon />}
            sx={{ py: 1.2, borderColor: 'divider', color: 'text.primary' }}
          >
            Google Institutional Account
          </Button>

          <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
            New to Lumina?{' '}
            <Link href="/register" underline="hover" sx={{ fontWeight: 600 }}>
              Create an account
            </Link>
          </Typography>
        </Stack>
      </Box>

      <Stack
        direction="row"
        sx={{ justifyContent: 'space-between', alignItems: 'center', pt: 4, mt: 'auto', color: 'text.secondary' }}
      >
        <Typography variant="caption">Lumina Institutional Portal v4.2.0</Typography>
        <Stack direction="row" spacing={2}>
          <Link href="#" underline="hover" variant="caption" color="text.secondary">
            Privacy
          </Link>
          <Link href="#" underline="hover" variant="caption" color="text.secondary">
            Support
          </Link>
        </Stack>
      </Stack>
    </Box>
  );
}
