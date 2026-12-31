import { RunDetailScreen } from "@/components/run/RunDetailScreen";
import { firstRun, mockRuns } from "@/data/runs";
import { useLocalSearchParams } from "expo-router";

export default function RunRoute() {
  const { runId } = useLocalSearchParams<{ runId: string }>();
  const run = mockRuns[runId] ?? firstRun;

  return <RunDetailScreen run={run} />;
}
