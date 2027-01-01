import type { SampleDetail } from "./types";

const mockSamples: Record<string, SampleDetail> = {
  "TUM-139": {
    id: "TUM-139",
    runId: "R-0139",
    runName: "Somatic tumour-only",
    errorCode: "ERR_DUP_MEM",
    noticeTitle: "Processing failed at Mark duplicates.",
    noticeDetail: "Review the step log on the web.",
    steps: [
      {
        name: "Trim reads",
        status: "Complete",
        time: "12:40",
        duration: "4m 18s",
        tone: "done",
      },
      {
        name: "Align to GRCh38",
        status: "Complete",
        time: "12:45",
        duration: "5m 02s",
        tone: "done",
      },
      {
        name: "Mark duplicates",
        status: "Failed",
        time: "12:47",
        duration: "1m 54s",
        tone: "failed",
      },
    ],
  },
};

export function getSampleById(sampleId: string | undefined): SampleDetail | null {
  if (!sampleId) return null;
  return mockSamples[sampleId] ?? null;
}
