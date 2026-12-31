import type { RunDetail } from "@/data/types";

export const mockFailedRun: RunDetail = {
  id: "R-0139",
  name: "Somatic tumour-only",
  status: "Running",
  done: 3,
  running: 20,
  queued: 1,
  skippedText:
    "Skipped means an earlier result was reused without a new computation.",
  clearedSummary: "3 of 24 samples cleared every step",
  affectedSample: { id: "TUM-139", step: "Mark duplicates", time: "12:47" },
  steps: [
    {
      number: 1,
      name: "Trim reads",
      progress: 100,
      complete: 24,
      running: 0,
      waiting: 0,
    },
    {
      number: 2,
      name: "Align to GRCh38",
      progress: 96,
      complete: 23,
      running: 1,
      waiting: 0,
    },
    {
      number: 3,
      name: "Mark duplicates",
      progress: 79,
      complete: 18,
      running: 5,
      waiting: 0,
      failed: 1,
    },
    {
      number: 4,
      name: "Call variants",
      progress: 12,
      complete: 3,
      running: 20,
      waiting: 1,
    },
    {
      number: 5,
      name: "Annotate",
      progress: 0,
      complete: 0,
      running: 0,
      waiting: 24,
    },
  ],
};
