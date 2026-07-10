import { Box, Chip, Link, Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import type { FinancialAidAwardDto } from '../../api/financialAidApi';

function currency(value: number) {
  return value.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 });
}

function statusColors(status: FinancialAidAwardDto['status']) {
  return status === 'Disbursed' ? { bg: '#E8F7EE', color: '#1F9254' } : { bg: '#FFF1E6', color: '#B5540A' };
}

export function AwardBreakdownCard({ awards }: { awards: FinancialAidAwardDto[] }) {
  return (
    <Paper variant="outlined" sx={{ borderRadius: 3, overflow: 'hidden' }}>
      <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', p: 2.5, pb: 2 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          Award Breakdown
        </Typography>
        <Link href="#" underline="hover" variant="body2" sx={{ fontWeight: 600 }}>
          Details
        </Link>
      </Stack>

      <Box sx={{ overflowX: 'auto' }}>
        <Table sx={{ minWidth: 480 }}>
          <TableHead>
            <TableRow>
              {['Award Type', 'Amount', 'Status'].map((header) => (
                <TableCell
                  key={header}
                  sx={{ color: 'text.secondary', fontWeight: 700, fontSize: 12, letterSpacing: 0.5, border: 0 }}
                >
                  {header.toUpperCase()}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {awards.map((award) => {
              const colors = statusColors(award.status);
              return (
                <TableRow key={award.id} sx={{ '&:last-of-type td': { border: 0 } }}>
                  <TableCell sx={{ fontWeight: 600 }}>{award.type}</TableCell>
                  <TableCell>{currency(award.amount)}</TableCell>
                  <TableCell>
                    <Chip
                      label={award.status.toUpperCase()}
                      size="small"
                      sx={{ bgcolor: colors.bg, color: colors.color, fontWeight: 700 }}
                    />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Box>
    </Paper>
  );
}
