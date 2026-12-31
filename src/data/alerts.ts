import type { AlertPayload } from "./types";

export const mockAlerts: AlertPayload[] = [
  {
    id: "1",
    type: "loads",
    createdAt: "2026-12-20T12:54:00Z",
    title: "Sequencing run SR-0005 finished loading: 24 of 24 samples.",
    body: "",
    readAt: null,
    targetId: "SR-0005",
  },
  {
    id: "3",
    type: "runs",
    createdAt: "2026-12-19T18:00:00Z",
    title: "R-0141 (Exome germline) finished: 16 of 16 samples done.",
    body: "",
    readAt: null,
    targetId: "R-0141",
  },
  {
    id: "4",
    type: "credits",
    createdAt: "2026-12-18T15:00:00Z",
    title: "Credits granted.",
    body: "1,000 credits, added by BioLab.run staff.",
    readAt: null,
  },
  {
  {
    id: "5",
    type: "runs",
    createdAt: "2026-12-18T18:00:00Z",
    title:
      "R-0138 (Base2Fastq demultiplexing) finished: 24 of 24 samples done.",
    body: "",
    readAt: null,
    targetId: "R-0138",
  },
  {
    id: "6",
    type: "loads",
    createdAt: "2026-12-18T11:00:00Z",
    title: "Sequencing run SR-0006 is waiting for confirmation.",
    body: "",
    readAt: "2026-12-18T11:30:00Z",
    targetId: "SR-0006",
  },
  {
    id: "7",
    type: "runs",
    createdAt: "2026-12-17T13:00:00Z",
    title: "R-0137 (Exome germline) finished: 12 of 12 samples done.",
    body: "",
    readAt: "2026-12-17T14:00:00Z",
    targetId: "R-0137",
  },
];
