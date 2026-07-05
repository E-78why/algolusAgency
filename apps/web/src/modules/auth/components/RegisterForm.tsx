import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import PersonOutlineIcon from '@mui/icons-material/PersonOutlineOutlined';
import MailOutlineIcon from '@mui/icons-material/MailOutlineOutlined';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import HelpOutlineIcon from '@mui/icons-material/HelpOutlineOutlined';
import LanguageIcon from '@mui/icons-material/Language';
import { registerSchema, type RegisterFormValues } from '../schemas/registerSchema';
import { useRegisterMutation } from '../api/authApi';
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

export function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      email: '',
      studentId: '',
      password: '',
      confirmPassword: '',
      agreedToTerms: false,
    },
  });

  const registerMutation = useRegisterMutation();

  const onSubmit = (values: RegisterFormValues) => {
    registerMutation.mutate(values, {
      onSuccess: () => navigate('/dashboard'),
    });
  };

  const apiErrorMessage =
    registerMutation.error instanceof ApiError ? registerMutation.error.message : registerMutation.error
      ? 'Something went wrong. Please try again.'
      : null;

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      sx={{ width: '100%', maxWidth: 420, mx: 'auto', display: 'flex', flexDirection: 'column', height: '100%' }}
    >
      <Box sx={{ flex: 1 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main' }}>
          Create Account
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 3 }}>
          Please enter your institutional details to register.
        </Typography>

        {apiErrorMessage && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {apiErrorMessage}
          </Alert>
        )}

        <Stack spacing={2}>
          <Box>
            <FieldLabel>Full Name</FieldLabel>
            <TextField
              fullWidth
              placeholder="Johnathan Doe"
              error={!!errors.fullName}
              helperText={errors.fullName?.message}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonOutlineIcon fontSize="small" color="action" />
                    </InputAdornment>
                  ),
                },
              }}
              {...register('fullName')}
            />
          </Box>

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
                      <MailOutlineIcon fontSize="small" color="action" />
                    </InputAdornment>
                  ),
                },
              }}
              {...register('email')}
            />
          </Box>

          <Box>
            <FieldLabel>Student ID Number</FieldLabel>
            <TextField
              fullWidth
              placeholder="L-8829410"
              error={!!errors.studentId}
              helperText={errors.studentId?.message}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <BadgeOutlinedIcon fontSize="small" color="action" />
                    </InputAdornment>
                  ),
                },
              }}
              {...register('studentId')}
            />
          </Box>

          <Stack direction="row" spacing={2}>
            <Box sx={{ flex: 1 }}>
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
            <Box sx={{ flex: 1 }}>
              <FieldLabel>Confirm Password</FieldLabel>
              <TextField
                fullWidth
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="••••••••"
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword?.message}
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
                          onClick={() => setShowConfirmPassword((v) => !v)}
                          edge="end"
                          aria-label="toggle confirm password visibility"
                        >
                          {showConfirmPassword ? (
                            <VisibilityOff fontSize="small" />
                          ) : (
                            <Visibility fontSize="small" />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
                {...register('confirmPassword')}
              />
            </Box>
          </Stack>

          <Box>
            <FormControlLabel
              control={<Checkbox size="small" {...register('agreedToTerms')} />}
              label={
                <Typography variant="body2" color="text.secondary">
                  I agree to the{' '}
                  <Link href="#" underline="hover">
                    Academic Honor Code
                  </Link>{' '}
                  and{' '}
                  <Link href="#" underline="hover">
                    Privacy Policy
                  </Link>
                  .
                </Typography>
              }
            />
            {errors.agreedToTerms && (
              <FormHelperText error sx={{ ml: 1.5, mt: -0.5 }}>
                {errors.agreedToTerms.message}
              </FormHelperText>
            )}
          </Box>

          <Button
            type="submit"
            fullWidth
            size="large"
            variant="contained"
            disabled={registerMutation.isPending}
            sx={{ bgcolor: 'primary.main', py: 1.3, '&:hover': { bgcolor: 'primary.dark' } }}
          >
            {registerMutation.isPending ? 'Creating account…' : 'Complete Registration'}
          </Button>

          <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
            Already have an account?{' '}
            <Link href="/login" underline="hover" sx={{ fontWeight: 600 }}>
              Sign In
            </Link>
          </Typography>
        </Stack>
      </Box>

      <Stack
        direction="row"
        sx={{ justifyContent: 'space-between', alignItems: 'center', pt: 4, mt: 'auto', color: 'text.secondary' }}
      >
        <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
          <HelpOutlineIcon fontSize="small" />
          <Typography variant="caption">Support</Typography>
        </Stack>
        <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
          <LanguageIcon fontSize="small" />
          <Typography variant="caption">English (US)</Typography>
        </Stack>
      </Stack>
    </Box>
  );
}
