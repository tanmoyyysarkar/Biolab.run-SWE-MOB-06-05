import type { AlertPayload } from "@/data/types";

export const mockSequencingAlert: AlertPayload = {
  id: "alert-9002",
  type: "loads",
  severity: "success",
  createdAt: new Date().toISOString(),
  title: "Sequencing run SR-0007 finished loading: 24 of 24 samples.",
  body: "All samples from the NovaSeq X run are ready.",
  readAt: null,
  targetId: "SR-0007",
};
