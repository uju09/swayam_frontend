import { useQuery } from "@tanstack/react-query";
import { fetchEvents, fetchEvent } from "@/api/events";
import type { EventFilters, EventResponse } from "@/types/api";

/** Fetch a filtered list of crisis events with auto-refetch. */
export function useEvents(filters: EventFilters = {}) {
  return useQuery<EventResponse[]>({
    queryKey: ["events", filters],
    queryFn: () => fetchEvents(filters),
    refetchInterval: 30_000,
    staleTime: 10_000,
  });
}

/** Fetch a single crisis event by ID. */
export function useEvent(id: number | null) {
  return useQuery<EventResponse | null>({
    queryKey: ["event", id],
    queryFn: () => (id ? fetchEvent(id) : Promise.resolve(null)),
    enabled: id !== null,
  });
}
