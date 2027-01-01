import { mockFailedRun } from "@/data/mockFailedRun";
import type { AlertPayload } from "@/data/types";

export const mockRunAlert: AlertPayload = {
  id: "alert-9001",
  type: "runs",
  severity: "warning",
  createdAt: new Date().toISOString(),
  title: `${mockFailedRun.id} (${mockFailedRun.name}) failed: 1 sample needs review.`,
  body: "The affected sample stopped at Mark duplicates.",
  readAt: null,
  targetId: mockFailedRun.id,
};
