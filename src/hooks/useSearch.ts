import { useQuery } from "@tanstack/react-query";
import { searchEvents } from "@/api/search";
import type { SearchResponse } from "@/types/api";

/** Semantic search over crisis events. Only fires when query is non-empty. */
export function useSearch(query: string, topK = 5) {
  return useQuery<SearchResponse | null>({
    queryKey: ["search", query, topK],
    queryFn: () => searchEvents(query, topK),
    enabled: query.length > 0,
    staleTime: 60_000,
  });
}
