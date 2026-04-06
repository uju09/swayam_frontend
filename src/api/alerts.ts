import apiClient from "./client";
import type { APIResponse, AlertCreate, AlertResponse } from "@/types/api";

/** POST /api/alerts — create an alert */
export async function createAlert(
  body: AlertCreate
): Promise<AlertResponse | null> {
  const { data } = await apiClient.post<APIResponse<AlertResponse>>(
    "/alerts",
    body
  );
  return data.data ?? null;
}
