import type { AlertItem } from "./types";

export const mockAlerts: AlertItem[] = [
  {
    id: "1",
    kind: "sequencing",
    timestamp: "20 Dec 2026, 12:54",
    title: "Sequencing run SR-0005 finished loading: 24 of 24 samples.",
    detail: "",
    unread: true,
    targetId: "SR-0005",
  },
  {
    id: "2",
    kind: "run",
    timestamp: "20 Dec 2026, 12:47",
    title:
      "R-0139 (Somatic tumour-only) is running and 1 sample failed at Mark duplicates.",
    detail: "",
    unread: true,
    targetId: "R-0139",
  },
  {
    id: "3",
    kind: "run",
    timestamp: "19 Dec 2026, 18:00",
    title: "R-0141 (Exome germline) finished: 16 of 16 samples done.",
    detail: "",
    unread: true,
    targetId: "R-0141",
  },
  {
    id: "4",
    kind: "credits",
    timestamp: "18 Dec 2026, 15:00",
    title: "Credits granted.",
    detail: "1,000 credits, added by BioLab.run staff.",
    unread: true,
  },
  {
    id: "5",
    kind: "run",
    timestamp: "18 Dec 2026, 18:00",
    title:
      "R-0138 (Base2Fastq demultiplexing) finished: 24 of 24 samples done.",
    detail: "",
    unread: true,
    targetId: "R-0138",
  },
  {
    id: "6",
    kind: "sequencing",
    timestamp: "18 Dec 2026, 11:00",
    title: "Sequencing run SR-0006 is waiting for confirmation.",
    detail: "",
    unread: false,
    targetId: "SR-0006",
  },
  {
    id: "7",
    kind: "run",
    timestamp: "17 Dec 2026, 13:00",
    title: "R-0137 (Exome germline) finished: 12 of 12 samples done.",
    detail: "",
    unread: false,
    targetId: "R-0137",
  },
];
