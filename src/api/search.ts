import apiClient from "./client";
import type { APIResponse, SearchResponse } from "@/types/api";

/** POST /api/search — semantic vector search */
export async function searchEvents(
  query: string,
  topK = 5
): Promise<SearchResponse | null> {
  const { data } = await apiClient.post<APIResponse<SearchResponse>>(
    "/search",
    { query, top_k: topK }
  );
  return data.data ?? null;
}
