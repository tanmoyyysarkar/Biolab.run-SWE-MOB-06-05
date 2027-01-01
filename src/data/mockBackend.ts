import { mockRunAlert } from "@/notifications/mockRunAlert";
import { mockAlerts } from "./alerts";
import type { AlertPayload } from "./types";

let failedRunPublished = false;
const alertListeners = new Set<() => void>();

export async function fetchMockAlerts(): Promise<AlertPayload[]> {
  if (!failedRunPublished) return [...mockAlerts];

  const existingAlerts = mockAlerts.filter(
    (alert) => alert.id !== mockRunAlert.id,
  );

  return [mockRunAlert, ...existingAlerts];
}

export function publishMockRunFailure(): AlertPayload {
  if (!failedRunPublished) {
    failedRunPublished = true;

    // Subscribers refetch alerts after the mock backend creates the failure.
    alertListeners.forEach((listener) => listener());
  }

  return mockRunAlert;
}

export function subscribeToMockAlerts(listener: () => void): () => void {
  alertListeners.add(listener);

  return () => {
    alertListeners.delete(listener);
  };
}

export function isMockRunFailurePublished(): boolean {
  return failedRunPublished;
}
