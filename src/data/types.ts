export type PipelineStep = {
  number: number;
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

export type AlertType = "runs" | "loads" | "samples" | "credits";

export type AlertPayload = {
  id: string;
  type: AlertType;
  targetId?: string;
  title: string;
  body: string;
  createdAt: string;
  readAt: string | null;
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

export type SampleStep = {
  name: string;
  status: "Complete" | "Failed";
  time: string;
  tone: "done" | "failed";
};

export type SampleDetail = {
  id: string;
  noticeTitle: string;
  noticeDetail: string;
  steps: SampleStep[];
};
