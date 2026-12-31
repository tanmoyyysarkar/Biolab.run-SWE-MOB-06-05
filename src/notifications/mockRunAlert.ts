import type { AlertPayload } from "@/data/types";
import { mockFailedRun } from "@/notifications/mockFailedRun";

export const mockRunAlert: AlertPayload = {
  id: "alert-9001",
  type: "runs",
  createdAt: new Date().toISOString(),
  title: `${mockFailedRun.id} (${mockFailedRun.name}) failed: 1 test needs review.`,
  body: "The affected test stopped at Mark duplicates.",
  readAt: null,
  targetId: mockFailedRun.id,
};
