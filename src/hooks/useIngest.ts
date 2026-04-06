import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ingestPost, bulkIngestReddit } from "@/api/ingest";
import type { IngestRequest, BulkIngestRequest } from "@/types/api";

/** Mutation: ingest a single post through the AI pipeline. */
export function useIngestPost() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: IngestRequest) => ingestPost(body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["events"] });
    },
  });
}

/** Mutation: bulk ingest from Reddit. */
export function useBulkIngest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: BulkIngestRequest) => bulkIngestReddit(body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["events"] });
    },
  });
}
