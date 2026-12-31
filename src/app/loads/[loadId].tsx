import { LoadDetailScreen } from "@/components/load/LoadDetailScreen";
import { firstLoad, mockLoads } from "@/data/loads";
import { useLocalSearchParams } from "expo-router";

export default function LoadRoute() {
  const { loadId } = useLocalSearchParams<{ loadId: string }>();
  const load = mockLoads[loadId] ?? firstLoad;

  return <LoadDetailScreen load={load} />;
}
