import apiClient from "./client";
import type {
  APIResponse,
  IngestRequest,
  IngestResponse,
  BulkIngestRequest,
  BulkIngestSummary,
} from "@/types/api";

/** POST /api/ingest — single post ingestion */
export async function ingestPost(
  body: IngestRequest
): Promise<IngestResponse | null> {
  const { data } = await apiClient.post<APIResponse<IngestResponse>>(
    "/ingest",
    body
  );
  return data.data ?? null;
}

/** POST /api/ingest/bulk-reddit — bulk reddit ingestion */
export async function bulkIngestReddit(
  body: BulkIngestRequest
): Promise<BulkIngestSummary | null> {
  const { data } = await apiClient.post<APIResponse<BulkIngestSummary>>(
    "/ingest/bulk-reddit",
    body
  );
  return data.data ?? null;
}
