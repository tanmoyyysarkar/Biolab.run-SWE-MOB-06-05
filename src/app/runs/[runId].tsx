import { RunDetailScreen } from "@/components/run/RunDetailScreen";
import { mockRun } from "@/data/mockMobile";
import { useLocalSearchParams } from "expo-router";

export default function RunRoute() {
  const { runId } = useLocalSearchParams<{ runId: string }>();

  return (
    <RunDetailScreen
      run={{
        ...mockRun,
        id: runId || mockRun.id,
      }}
    />
  );
}
