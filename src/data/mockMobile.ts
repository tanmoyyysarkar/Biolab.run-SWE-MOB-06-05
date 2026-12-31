export type PipelineStep = {
  number: string;
  name: string;
  progress: number;
  complete: number;
  running: number;
  waiting: number;
  failed?: number;
};

export type RunDetail = {
  id: string;
  name: string;
  status: "Running" | "Failed" | "Complete";
  done: number;
  running: number;
  queued: number;
  skippedText: string;
  clearedSummary: string;
  affectedSample?: {
    id: string;
    step: string;
    time: string;
  };
  steps: PipelineStep[];
};

export type AlertKind = "sequencing" | "run" | "credits";

export type AlertItem = {
  id: string;
  kind: AlertKind;
  timestamp: string;
  title: string;
  detail: string;
  unread: boolean;
};

export type LoadDetail = {
  id: string;
  title: string;
  status: "Loading" | "Complete" | "Failed";
  instrument: string;
  started: string;
  discovery: string;
  confirmed: string;
  totalSamples: number;
  inSheet: number;
  loaded: number;
  missing: number;
  credits: {
    quoted: string;
    held: string;
    charged: string;
    returned: string;
  };
};

export const mockRun: RunDetail = {
  id: "RUN-2407",
  name: "Exome panel",
  status: "Running",
  done: 6,
  running: 14,
  queued: 4,
  skippedText: "Skipped means the earlier outputs were reused at no cost.",
  clearedSummary: "6 of 24 samples cleared every step",
  affectedSample: {
    id: "BL-2048",
    step: "Variant calling",
    time: "14:32",
  },
  steps: [
    {
      number: "1.",
      name: "Trim reads",
      progress: 100,
      complete: 24,
      running: 0,
      waiting: 0,
    },
    {
      number: "2.",
      name: "Align to GRCh38",
      progress: 83,
      complete: 20,
      running: 0,
      waiting: 4,
    },
    {
      number: "3.",
      name: "Mark duplicates",
      progress: 58,
      complete: 14,
      running: 6,
      waiting: 4,
    },
    {
      number: "4.",
      name: "Call variants",
      progress: 25,
      complete: 6,
      running: 14,
      waiting: 3,
      failed: 1,
    },
    {
      number: "5.",
      name: "Annotate",
      progress: 0,
      complete: 0,
      running: 0,
      waiting: 24,
    },
  ],
};

export const mockAlerts: AlertItem[] = [
  {
    id: "1",
    kind: "sequencing",
    timestamp: "20 Dec 2026, 12:54",
    title: "Sequencing run SR-0005 finished loading: 24 of 24 samples.",
    detail: "",
    unread: true,
  },
  {
    id: "2",
    kind: "run",
    timestamp: "20 Dec 2026, 12:47",
    title:
      "R-0139 (Somatic tumour-only) is running and 1 sample failed at Mark duplicates.",
    detail: "",
    unread: true,
  },
  {
    id: "3",
    kind: "run",
    timestamp: "19 Dec 2026, 18:00",
    title: "R-0141 (Exome germline) finished: 16 of 16 samples done.",
    detail: "",
    unread: true,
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
  },
  {
    id: "6",
    kind: "sequencing",
    timestamp: "18 Dec 2026, 11:00",
    title: "Sequencing run SR-0006 is waiting for confirmation.",
    detail: "",
    unread: false,
  },
  {
    id: "7",
    kind: "run",
    timestamp: "17 Dec 2026, 13:00",
    title: "R-0137 (Exome germline) finished: 12 of 12 samples done.",
    detail: "",
    unread: false,
  },
];

export const mockLoad: LoadDetail = {
  id: "0007",
  title: "Sequencing",
  status: "Loading",
  instrument: "Instrument A (Northwind Demo)",
  started: "20 Dec 2026",
  discovery: "Found by listening to the sequencer",
  confirmed: "20 Dec 2026, 07:08",
  totalSamples: 24,
  inSheet: 24,
  loaded: 17,
  missing: 0,
  credits: {
    quoted: "48 credits (24 samples at 2)",
    held: "48 credits",
    charged: "—",
    returned: "—",
  },
};
