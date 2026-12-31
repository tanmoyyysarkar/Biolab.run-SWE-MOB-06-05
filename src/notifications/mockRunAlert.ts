import type { AlertPayload } from "@/data/types";

export const mockRunAlert: AlertPayload = {
  id: "alert-9001",
  type: "runs",
  createdAt: new Date().toISOString(),
  title: "R-0139 (Somatic tumour-only) failed: 1 test needs review.",
  body: "The affected test stopped at Mark duplicates.",
  readAt: null,
  targetId: "R-0139",
};
