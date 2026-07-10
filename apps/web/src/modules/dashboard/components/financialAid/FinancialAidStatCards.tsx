import { Box, Grid, Paper, Stack, Typography } from '@mui/material';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import type { FinancialAidSummaryDto } from '../../api/financialAidApi';

function currency(value: number) {
  return value.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 });
}

function StatLabel({ children }: { children: React.ReactNode }) {
  return (
    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: 0.6 }}>
      {children}
    </Typography>
  );
}

function IconBadge({ icon: Icon, bg, color }: { icon: typeof AccountBalanceWalletOutlinedIcon; bg: string; color: string }) {
  return (
    <Box
      sx={{
        width: 40,
        height: 40,
        borderRadius: '50%',
        bgcolor: bg,
        color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        mb: 1.5,
      }}
    >
      <Icon sx={{ fontSize: 20 }} />
    </Box>
  );
}

export function FinancialAidStatCards({ summary }: { summary: FinancialAidSummaryDto }) {
  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, sm: 4 }}>
        <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3, height: '100%' }}>
          <IconBadge icon={AccountBalanceWalletOutlinedIcon} bg="#EEF2FF" color="primary.main" />
          <StatLabel>TOTAL AID AWARDED</StatLabel>
          <Typography variant="h4" sx={{ fontWeight: 700, mt: 0.5 }}>
            {currency(summary.totalAidAwarded)}
          </Typography>
        </Paper>
      </Grid>

      <Grid size={{ xs: 12, sm: 4 }}>
        <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3, height: '100%' }}>
          <IconBadge icon={PaymentsOutlinedIcon} bg="#FDECEC" color="#D33A3A" />
          <StatLabel>NET BALANCE DUE</StatLabel>
          <Typography variant="h4" sx={{ fontWeight: 700, mt: 0.5, color: '#D33A3A' }}>
            {currency(summary.netBalanceDue)}
          </Typography>
        </Paper>
      </Grid>

      <Grid size={{ xs: 12, sm: 4 }}>
        <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3, height: '100%' }}>
          <IconBadge icon={VerifiedOutlinedIcon} bg="#E8F7EE" color="#1F9254" />
          <StatLabel>SCHOLARSHIP STATUS</StatLabel>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mt: 0.5 }}>
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#1F9254', flexShrink: 0 }} />
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              {summary.scholarshipStatus}
            </Typography>
          </Stack>
          <Typography variant="caption" color="text.secondary">
            {summary.scholarshipNote}
          </Typography>
        </Paper>
      </Grid>
    </Grid>
  );
}
