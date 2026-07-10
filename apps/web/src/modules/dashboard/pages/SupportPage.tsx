import { Alert, CircularProgress, Stack, Typography } from '@mui/material';
import { SupportQuickLinksGrid } from '../components/support/SupportQuickLinksGrid';
import { ContactSupportBanner } from '../components/support/ContactSupportBanner';
import { FaqAccordionList } from '../components/support/FaqAccordionList';
import { useAdvisorAvailabilityQuery, useFaqEntriesQuery, useSupportQuickLinksQuery } from '../api/supportApi';
import { ApiError } from '../../../api/client';

export function SupportPage() {
  const quickLinksQuery = useSupportQuickLinksQuery();
  const faqEntriesQuery = useFaqEntriesQuery();
  const advisorAvailabilityQuery = useAdvisorAvailabilityQuery();

  const isLoading = quickLinksQuery.isLoading || faqEntriesQuery.isLoading || advisorAvailabilityQuery.isLoading;
  const loadError = quickLinksQuery.error ?? faqEntriesQuery.error ?? advisorAvailabilityQuery.error;

  if (isLoading) {
    return (
      <Stack sx={{ alignItems: 'center', justifyContent: 'center', minHeight: 300 }}>
        <CircularProgress />
      </Stack>
    );
  }

  if (loadError) {
    return (
      <Alert severity="error">
        {loadError instanceof ApiError ? loadError.message : 'Could not load support resources. Please try again.'}
      </Alert>
    );
  }

  const quickLinks = quickLinksQuery.data ?? [];
  const faqEntries = faqEntriesQuery.data ?? [];
  const advisor = advisorAvailabilityQuery.data?.[0];

  return (
    <Stack spacing={3}>
      <Stack spacing={0.5}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          How can we help you today?
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Access academic resources, get technical assistance, or talk to an advisor.
        </Typography>
      </Stack>

      <SupportQuickLinksGrid links={quickLinks} />

      {advisor && <ContactSupportBanner advisor={advisor} />}

      <FaqAccordionList faqs={faqEntries} />
    </Stack>
  );
}
