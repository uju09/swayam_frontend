import apiClient from "./client";
import type {
  APIResponse,
  EventResponse,
  EventFilters,
} from "@/types/api";

/** GET /api/events — list events with optional filters */
export async function fetchEvents(
  filters: EventFilters = {}
): Promise<EventResponse[]> {
  const { data } = await apiClient.get<APIResponse<EventResponse[]>>(
    "/events",
    { params: filters }
  );
  return data.data ?? [];
}

/** GET /api/events/:id — single event */
export async function fetchEvent(id: number): Promise<EventResponse | null> {
  const { data } = await apiClient.get<APIResponse<EventResponse>>(
    `/events/${id}`
  );
  return data.data ?? null;
}
