import { Avatar, Button, Divider, Paper, Stack, Typography } from '@mui/material';
import MailOutlineOutlinedIcon from '@mui/icons-material/MailOutlineOutlined';
import type { FinancialAidAdvisorDto } from '../../api/financialAidApi';

function initialsFor(fullName: string) {
  return fullName
    .replace(/^Dr\.\s*/i, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export function AdvisorCard({ advisor }: { advisor: FinancialAidAdvisorDto }) {
  return (
    <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3 }}>
      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
        Your Advisor
      </Typography>

      <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 2 }}>
        <Avatar sx={{ width: 44, height: 44, bgcolor: 'primary.main', fontSize: 15 }}>
          {initialsFor(advisor.name)}
        </Avatar>
        <div>
          <Typography variant="body2" sx={{ fontWeight: 700 }}>
            {advisor.name}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {advisor.title}
          </Typography>
        </div>
      </Stack>

      <Divider sx={{ mb: 1.5 }} />

      <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 2 }}>
        <MailOutlineOutlinedIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
        <Typography variant="body2" color="primary.main" sx={{ fontWeight: 600 }}>
          {advisor.email}
        </Typography>
      </Stack>

      <Button
        fullWidth
        variant="outlined"
        sx={{ borderColor: 'primary.main', color: 'primary.main', '&:hover': { borderColor: 'primary.dark', bgcolor: '#EEF2FF' } }}
      >
        Schedule Appointment
      </Button>
    </Paper>
  );
}
