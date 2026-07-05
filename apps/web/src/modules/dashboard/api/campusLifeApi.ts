import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiDelete, apiGet, apiPost } from '../../../api/client';
import { useAuthStore } from '../../auth/store/authStore';

export interface ClubDto {
  code: string;
  name: string;
  description: string;
  icon: 'code' | 'leaf' | 'palette' | 'fitness';
  color: string;
  memberCount: number;
  isJoined: boolean;
}

export interface FacilityDto {
  id: number;
  name: string;
  icon: 'library' | 'gym' | 'grill' | 'pool';
  open: boolean;
}

export interface DiningVenueDto {
  id: number;
  name: string;
  rating: number;
  description: string;
  hours: string;
  open: boolean;
}

export interface CampusEventDto {
  id: number;
  tag: string;
  title: string;
  description: string;
  featured: boolean;
}

export function useClubsQuery() {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: ['clubs'],
    queryFn: () => apiGet<ClubDto[]>('/api/clubs', token ?? undefined),
    enabled: Boolean(token),
  });
}

export function useFacilitiesQuery() {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: ['facilities'],
    queryFn: () => apiGet<FacilityDto[]>('/api/facilities', token ?? undefined),
    enabled: Boolean(token),
  });
}

export function useDiningVenuesQuery() {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: ['dining-venues'],
    queryFn: () => apiGet<DiningVenueDto[]>('/api/dining_venues', token ?? undefined),
    enabled: Boolean(token),
  });
}

export function useCampusEventsQuery() {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: ['campus-events'],
    queryFn: () => apiGet<CampusEventDto[]>('/api/campus_events', token ?? undefined),
    enabled: Boolean(token),
  });
}

export function useJoinClubMutation() {
  const token = useAuthStore((state) => state.token);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (code: string) => apiPost<ClubDto>(`/api/clubs/${code}/membership`, {}, token ?? undefined),
    onSuccess: (updatedClub) => {
      queryClient.setQueryData<ClubDto[]>(['clubs'], (current) =>
        current?.map((club) => (club.code === updatedClub.code ? updatedClub : club)),
      );
    },
  });
}

export function useLeaveClubMutation() {
  const token = useAuthStore((state) => state.token);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (code: string) => apiDelete<ClubDto>(`/api/clubs/${code}/membership`, token ?? undefined),
    onSuccess: (updatedClub) => {
      queryClient.setQueryData<ClubDto[]>(['clubs'], (current) =>
        current?.map((club) => (club.code === updatedClub.code ? updatedClub : club)),
      );
    },
  });
}
