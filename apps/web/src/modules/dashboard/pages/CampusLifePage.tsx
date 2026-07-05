import { Alert, CircularProgress, Grid, Link, Stack, Typography } from '@mui/material';
import { FeaturedEventBanner } from '../components/campus/FeaturedEventBanner';
import { StudentOrgCard } from '../components/campus/StudentOrgCard';
import { FacilityStatusPanel } from '../components/campus/FacilityStatusPanel';
import { DiningVenueCard } from '../components/campus/DiningVenueCard';
import {
  useCampusEventsQuery,
  useClubsQuery,
  useDiningVenuesQuery,
  useFacilitiesQuery,
} from '../api/campusLifeApi';
import { ApiError } from '../../../api/client';

export function CampusLifePage() {
  const eventsQuery = useCampusEventsQuery();
  const clubsQuery = useClubsQuery();
  const facilitiesQuery = useFacilitiesQuery();
  const diningQuery = useDiningVenuesQuery();

  const isLoading =
    eventsQuery.isLoading || clubsQuery.isLoading || facilitiesQuery.isLoading || diningQuery.isLoading;
  const loadError = eventsQuery.error ?? clubsQuery.error ?? facilitiesQuery.error ?? diningQuery.error;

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
        {loadError instanceof ApiError ? loadError.message : 'Could not load campus life data. Please try again.'}
      </Alert>
    );
  }

  const events = eventsQuery.data ?? [];
  const clubs = clubsQuery.data ?? [];
  const facilities = facilitiesQuery.data ?? [];
  const diningVenues = diningQuery.data ?? [];
  const featuredEvent = events.find((event) => event.featured) ?? events[0];

  return (
    <Grid container spacing={3}>
      {featuredEvent && (
        <Grid size={12}>
          <FeaturedEventBanner event={featuredEvent} />
        </Grid>
      )}

      <Grid size={{ xs: 12, lg: 8 }}>
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Student Organizations
          </Typography>
          <Link href="#" underline="hover" variant="body2" sx={{ fontWeight: 600 }}>
            View All Clubs
          </Link>
        </Stack>
        <Grid container spacing={2}>
          {clubs.map((club) => (
            <Grid key={club.code} size={{ xs: 12, sm: 6 }}>
              <StudentOrgCard club={club} />
            </Grid>
          ))}
        </Grid>
      </Grid>

      <Grid size={{ xs: 12, lg: 4 }}>
        <FacilityStatusPanel facilities={facilities} />
      </Grid>

      <Grid size={12}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
          Campus Dining
        </Typography>
        <Grid container spacing={2}>
          {diningVenues.map((venue, index) => (
            <Grid key={venue.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <DiningVenueCard venue={venue} index={index} />
            </Grid>
          ))}
        </Grid>
      </Grid>
    </Grid>
  );
}
