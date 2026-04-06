/**
 * Legacy API module — re-exports from the new modular API layer.
 * Existing components can keep importing from here while migrating.
 */
export { default as apiClient } from "@/api/client";
export { API_BASE_URL } from "@/api/client";
export { fetchEvents, fetchEvent } from "@/api/events";
export { ingestPost, bulkIngestReddit } from "@/api/ingest";
export { searchEvents } from "@/api/search";
export { createAlert } from "@/api/alerts";

// Re-export types for convenience
export type {
  EventResponse,
  IngestResponse,
  SearchResponse,
  AlertResponse,
  NGO,
  LocationResponse,
  Urgency,
  EventFilters,
  IngestConfig,
} from "@/types/api";

// ── Legacy compatibility shim ────────────────────────────────
// Old components use `api.search(...)`, `api.ingest()`, etc.
// This preserves that interface during the transition.
import { searchEvents } from "@/api/search";
import { bulkIngestReddit } from "@/api/ingest";
import apiClient from "@/api/client";

export const api = {
  chat: async (query: string) => {
    const { data } = await apiClient.post("/chat", { query });
    return data;
  },
  search: async (query: string, top_k = 5) => {
    const res = await searchEvents(query, top_k);
    // Map to old shape expected by AidDistribution
    return {
      query,
      results: res?.results?.map((r) => ({
        id: r.event_id,
        text: r.text,
        location: r.location_name ?? "",
        need: "",
        urgency: r.urgency,
        type: "",
        confidence: r.confidence,
        is_aid_request: true,
        similarity: r.similarity,
      })) ?? [],
      count: res?.count ?? 0,
    };
  },
  ingest: async () => {
    const res = await bulkIngestReddit({ limit: 30 });
    return res;
  },
  process: async (text: string) => {
    const { data } = await apiClient.post("/process", { text });
    return data;
  },
};
