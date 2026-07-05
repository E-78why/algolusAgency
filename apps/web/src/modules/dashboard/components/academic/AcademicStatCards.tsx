import { Box, Grid, LinearProgress, Paper, Stack, Typography } from '@mui/material';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import type { academicSummary as AcademicSummaryType } from '../../data/mockAcademicData';

function StatLabel({ children }: { children: React.ReactNode }) {
  return (
    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 0.6 }}>
      {children}
    </Typography>
  );
}

export function AcademicStatCards({ summary }: { summary: typeof AcademicSummaryType }) {
  const creditsPercent = Math.round((summary.totalCredits / summary.creditsRequired) * 100);

  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
        <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3, height: '100%' }}>
          <StatLabel>CUMULATIVE GPA</StatLabel>
          <Typography variant="h4" sx={{ fontWeight: 700, mt: 0.5 }}>
            {summary.cumulativeGpa.toFixed(2)}
          </Typography>
          <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center', mt: 0.5, color: '#1F9254' }}>
            <ArrowUpwardIcon sx={{ fontSize: 14 }} />
            <Typography variant="caption" sx={{ fontWeight: 600 }}>
              {summary.gpaTrend}
            </Typography>
          </Stack>
        </Paper>
      </Grid>

      <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
        <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3, height: '100%' }}>
          <StatLabel>TOTAL CREDITS</StatLabel>
          <Typography variant="h4" sx={{ fontWeight: 700, mt: 0.5 }}>
            {summary.totalCredits}
          </Typography>
          <LinearProgress
            variant="determinate"
            value={creditsPercent}
            sx={{
              height: 6,
              borderRadius: 3,
              bgcolor: '#EEF0F6',
              my: 1,
              '& .MuiLinearProgress-bar': { bgcolor: '#2F5FE3', borderRadius: 3 },
            }}
          />
          <Typography variant="caption" color="text.secondary">
            {creditsPercent}% of {summary.creditsRequired} units
          </Typography>
        </Paper>
      </Grid>

      <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
        <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3, height: '100%' }}>
          <StatLabel>ACADEMIC STANDING</StatLabel>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mt: 1 }}>
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#1F9254', flexShrink: 0 }} />
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              {summary.standing}
            </Typography>
          </Stack>
          <Typography variant="caption" color="text.secondary">
            {summary.standingNote}
          </Typography>
        </Paper>
      </Grid>

      <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
        <Paper sx={{ p: 2.5, borderRadius: 3, height: '100%', bgcolor: 'primary.main' }}>
          <Typography variant="caption" sx={{ color: '#9FB2E8', fontWeight: 700, letterSpacing: 0.6 }}>
            PROGRAM
          </Typography>
          <Typography variant="subtitle1" sx={{ color: '#fff', fontWeight: 700, mt: 0.5 }}>
            {summary.program}
          </Typography>
          <Typography variant="caption" sx={{ color: '#C4CDEE' }}>
            {summary.yearLabel}
          </Typography>
        </Paper>
      </Grid>
    </Grid>
  );
}
