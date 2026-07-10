import { Alert, CircularProgress, Grid, Stack, Typography } from '@mui/material';
import { FinancialAidStatCards } from '../components/financialAid/FinancialAidStatCards';
import { AwardBreakdownCard } from '../components/financialAid/AwardBreakdownCard';
import { PaymentHistoryCard } from '../components/financialAid/PaymentHistoryCard';
import { RequiredActionsPanel } from '../components/financialAid/RequiredActionsPanel';
import { AdvisorCard } from '../components/financialAid/AdvisorCard';
import { ResourcesCard } from '../components/financialAid/ResourcesCard';
import { useFinancialAidOverviewQuery, useFinancialAidResourcesQuery } from '../api/financialAidApi';
import { ApiError } from '../../../api/client';

export function FinancialAidPage() {
  const overviewQuery = useFinancialAidOverviewQuery();
  const resourcesQuery = useFinancialAidResourcesQuery();

  const isLoading = overviewQuery.isLoading || resourcesQuery.isLoading;
  const loadError = overviewQuery.error ?? resourcesQuery.error;

  if (isLoading) {
    return (
      <Stack sx={{ alignItems: 'center', justifyContent: 'center', minHeight: 300 }}>
        <CircularProgress />
      </Stack>
    );
  }

  if (loadError || !overviewQuery.data) {
    return (
      <Alert severity="error">
        {loadError instanceof ApiError ? loadError.message : 'Could not load financial aid data. Please try again.'}
      </Alert>
    );
  }

  const { summary, awards, payments, requiredActions, advisor } = overviewQuery.data;
  const resources = resourcesQuery.data ?? [];

  return (
    <Stack spacing={3}>
      <Stack spacing={0.5}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Financial Aid Overview
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Manage your scholarships, grants, and upcoming requirements for the {summary.academicYear} Academic Year.
        </Typography>
      </Stack>

      <FinancialAidStatCards summary={summary} />

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Stack spacing={3}>
            <AwardBreakdownCard awards={awards} />
            <PaymentHistoryCard payments={payments} />
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Stack spacing={3}>
            <RequiredActionsPanel actions={requiredActions} />
            <AdvisorCard advisor={advisor} />
            <ResourcesCard resources={resources} />
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
}
