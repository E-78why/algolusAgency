import { Box, Button, Chip, Paper, Stack, Typography } from '@mui/material';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import type { FinancialAidPaymentDto } from '../../api/financialAidApi';

function currency(value: number) {
  return value.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 });
}

export function PaymentHistoryCard({ payments }: { payments: FinancialAidPaymentDto[] }) {
  return (
    <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3 }}>
      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
        Payment History
      </Typography>

      <Stack spacing={2} sx={{ mb: 2.5 }}>
        {payments.map((payment) => (
          <Stack key={payment.id} direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: 1.5,
                  bgcolor: '#EEF2FF',
                  color: 'primary.main',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <ReceiptLongOutlinedIcon sx={{ fontSize: 18 }} />
              </Box>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {payment.label}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Processed: {payment.processedOn}
                </Typography>
              </Box>
            </Stack>

            <Stack sx={{ alignItems: 'flex-end' }}>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#D33A3A' }}>
                -{currency(payment.amount)}
              </Typography>
              <Chip
                label={payment.status}
                size="small"
                sx={{ bgcolor: '#E8F7EE', color: '#1F9254', fontWeight: 700, height: 20, fontSize: 11 }}
              />
            </Stack>
          </Stack>
        ))}
      </Stack>

      <Button fullWidth variant="contained" sx={{ bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' } }}>
        View All Transactions
      </Button>
    </Paper>
  );
}
