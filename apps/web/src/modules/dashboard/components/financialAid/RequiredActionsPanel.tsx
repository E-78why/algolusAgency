import { Box, Link, Paper, Stack, Typography } from '@mui/material';
import ErrorOutlineOutlinedIcon from '@mui/icons-material/ErrorOutlineOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import type { FinancialAidRequiredActionDto } from '../../api/financialAidApi';

export function RequiredActionsPanel({ actions }: { actions: FinancialAidRequiredActionDto[] }) {
  return (
    <Paper sx={{ p: 2.5, borderRadius: 3, bgcolor: 'primary.main', color: '#fff' }}>
      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
        Required Actions
      </Typography>

      <Stack spacing={2}>
        {actions.map((action) => {
          const Icon = action.severity === 'error' ? ErrorOutlineOutlinedIcon : InfoOutlinedIcon;
          const iconColor = action.severity === 'error' ? '#FF7A7A' : '#9FB2E8';

          return (
            <Stack key={action.id} direction="row" spacing={1.5}>
              <Icon sx={{ fontSize: 20, color: iconColor, mt: 0.25, flexShrink: 0 }} />
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  {action.title}
                </Typography>
                <Typography variant="caption" sx={{ color: '#C4CDEE', display: 'block', mb: 0.5 }}>
                  {action.description}
                </Typography>
                <Link href="#" underline="hover" variant="caption" sx={{ color: '#fff', fontWeight: 700 }}>
                  {action.actionLabel} &rarr;
                </Link>
              </Box>
            </Stack>
          );
        })}
      </Stack>
    </Paper>
  );
}
