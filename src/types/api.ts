// ─── API Types ─────────────────────────────────────────────────
// Auto-derived from backend api_schema.json — keep in sync.

// ── Generic wrapper ──────────────────────────────────────────
export interface APIResponse<T> {
  success: boolean;
  data: T | null;
  error: { code: string; message: string } | null;
}

// ── Location ─────────────────────────────────────────────────
export interface LocationResponse {
  name: string | null;
  lat: number | null;
  lon: number | null;
}

// ── NGO ──────────────────────────────────────────────────────
export interface NGO {
  id: number;
  name: string;
}

// ── Event ────────────────────────────────────────────────────
export type Urgency = "low" | "medium" | "high";

export interface EventResponse {
  id: number;
  raw_post_id: number;
  urgency: Urgency;
  confidence: number;
  is_aid_request: boolean;
  people_count: number | null;
  location: LocationResponse | null;
  categories: string[];
  ngos: NGO[];
  need: string | null;
  additional_context: string | null;
  created_at: string;
}

// ── Event filters (query params) ─────────────────────────────
export interface EventFilters {
  urgency?: Urgency;
  category?: string;
  location?: string;
  ngo?: string;
  limit?: number;
  offset?: number;
}

// ── Ingestion ────────────────────────────────────────────────
export interface IngestConfig {
  keywords: string[];
  ngo_names: string[];
}

export interface IngestRequest {
  source: string;
  username?: string;
  external_id?: string | null;
  external_post_id: string;
  text: string;
  url?: string | null;
  created_at?: string | null;
  config?: IngestConfig;
}

export interface IngestResponse {
  raw_post_id: number;
  is_relevant: boolean;
  event_id: number | null;
  alert_triggered: boolean;
  pipeline_result: Record<string, unknown>;
}

export interface BulkIngestRequest {
  keywords?: string[];
  limit?: number;
  config?: IngestConfig;
}

export interface BulkIngestSummary {
  fetched: number;
  processed: number;
  duplicate_or_irrelevant: number;
  errors: number;
}

// ── Search ───────────────────────────────────────────────────
export interface SearchResult {
  event_id: number;
  text: string;
  urgency: Urgency;
  confidence: number;
  location_name: string | null;
  similarity: number;
}

export interface SearchResponse {
  query: string;
  results: SearchResult[];
  count: number;
}

export interface SearchRequest {
  query: string;
  top_k?: number;
}

// ── Alert ────────────────────────────────────────────────────
export interface AlertCreate {
  user_id: number;
  event_id: number;
}

export interface AlertResponse {
  id: number;
  user_id: number;
  event_id: number;
  sent_at: string;
  status: string;
}

// ── Chat ─────────────────────────────────────────────────────
export interface ChatResponse {
  answer: string;
  sources: SearchResult[];
  query: string;
}
