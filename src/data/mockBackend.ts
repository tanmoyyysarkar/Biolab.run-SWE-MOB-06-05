import { mockRunAlert } from "@/notifications/mockRunAlert";
import { mockSequencingAlert } from "@/notifications/mockSequencingAlert";
import { mockAlerts } from "./alerts";
import type { AlertPayload } from "./types";

let failedRunPublished = false;
let sequencingCompletionPublished = false;
const alertListeners = new Set<() => void>();
const alertReadTimes = new Map<string, string>();

function withReadState(alert: AlertPayload): AlertPayload {
  return {
    ...alert,
    readAt: alertReadTimes.get(alert.id) ?? alert.readAt,
  };
}

export async function fetchMockAlerts(): Promise<AlertPayload[]> {
  const baseAlerts = [
    ...(failedRunPublished ? [mockRunAlert] : []),
    ...(sequencingCompletionPublished ? [mockSequencingAlert] : []),
    ...mockAlerts.filter(
      (alert) =>
        alert.id !== mockRunAlert.id && alert.id !== mockSequencingAlert.id,
    ),
  ];

  return baseAlerts.map(withReadState);
}

export function publishMockRunFailure(): AlertPayload {
  if (!failedRunPublished) {
    failedRunPublished = true;

    // Subscribers refetch alerts after the mock backend creates the failure.
    alertListeners.forEach((listener) => listener());
  }

  return mockRunAlert;
}

export function publishMockSequencingCompletion(): AlertPayload {
  if (!sequencingCompletionPublished) {
    sequencingCompletionPublished = true;
    alertListeners.forEach((listener) => listener());
  }

  return mockSequencingAlert;
}

export function subscribeToMockAlerts(listener: () => void): () => void {
  alertListeners.add(listener);

  return () => {
    alertListeners.delete(listener);
  };
}

export function markMockAlertRead(alertId: string): void {
  if (!alertReadTimes.has(alertId)) {
    alertReadTimes.set(alertId, new Date().toISOString());
  }

  // Subscribers refetch so read state changes consistently across the UI.
  alertListeners.forEach((listener) => listener());
}

export function isMockRunFailurePublished(): boolean {
  return failedRunPublished;
}
