export type PipelineStep = {
  number: number;
  name: string;
  progress: number;
  complete: number;
  running: number;
  waiting: number;
  failed?: number;
  duration?: string;
};

export type RunDetail = {
  id: string;
  name: string;
  revision?: string;
  startedAt?: string;
  elapsed?: string;
  sequencer?: string;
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

export type AlertSeverity = "info" | "success" | "warning" | "error";

export type AlertPayload = {
  id: string;
  type: AlertType;
  targetId?: string;
  title: string;
  body: string;
  createdAt: string;
  readAt: string | null;
  severity?: AlertSeverity;
};

export type LoadDetail = {
  id: string;
  title: string;
  status: "Loading" | "Complete" | "Failed";
  instrument: string;
  started: string;
  discovery: string;
  confirmed: string;
  flowcellId?: string;
  laneCount?: number;
  estimatedCompletion?: string;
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
  duration?: string;
  tone: "done" | "failed";
};

export type SampleDetail = {
  id: string;
  runId?: string;
  runName?: string;
  errorCode?: string;
  noticeTitle: string;
  noticeDetail: string;
  steps: SampleStep[];
};
