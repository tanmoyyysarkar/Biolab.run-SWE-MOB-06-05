import { mockLoads } from "./loads";
import { fetchMockAlerts, markMockAlertRead } from "./mockBackend";
import { mockFailedRun } from "./mockFailedRun";
import { mockRuns } from "./runs";
import type { AlertPayload, LoadDetail, RunDetail } from "./types";

export async function fetchAlerts(): Promise<AlertPayload[]> {
  return fetchMockAlerts();
}

// details of failed run are fetched on demand to load into the frontend
// now it just uses the static data, later it can be changed to fetch a GET request
export async function fetchRunById(runId: string): Promise<RunDetail | null> {
  return mockRuns[runId] ?? (runId === mockFailedRun.id ? mockFailedRun : null);
}

export async function fetchLoadById(
  loadId: string,
): Promise<LoadDetail | null> {
  return mockLoads[loadId] ?? null;
}

// Mark an alert as read
export function markAlertRead(alertId: string): void {
  markMockAlertRead(alertId);
}
