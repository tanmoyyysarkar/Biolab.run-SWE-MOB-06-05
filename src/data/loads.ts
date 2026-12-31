import type { LoadDetail } from "./types";

export const mockLoads: Record<string, LoadDetail> = {
  "SR-0005": {
    id: "SR-0005",
    title: "Sequencing",
    status: "Complete",
    instrument: "NovaSeq X (Northwind Demo)",
    started: "20 Dec 2026",
    discovery: "Found from the sequencer sample sheet",
    confirmed: "20 Dec 2026, 12:54",
    totalSamples: 24,
    inSheet: 24,
    loaded: 24,
    missing: 0,
    credits: {
      quoted: "48 credits (24 samples at 2)",
      held: "48 credits",
      charged: "48 credits",
      returned: "—",
    },
  },
  "SR-0006": {
    id: "SR-0006",
    title: "Sequencing",
    status: "Loading",
    instrument: "Instrument A (Northwind Demo)",
    started: "18 Dec 2026",
    discovery: "Found by listening to the sequencer",
    confirmed: "Waiting for confirmation",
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
  },
};

export const firstLoad = mockLoads["SR-0005"];
