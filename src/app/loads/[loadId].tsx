import { LoadDetailScreen } from "@/components/load/LoadDetailScreen";
import { mockLoad } from "@/data/mockMobile";
import { useLocalSearchParams } from "expo-router";

export default function LoadRoute() {
  const { loadId } = useLocalSearchParams<{ loadId: string }>();
  return <LoadDetailScreen load={{ ...mockLoad, id: loadId || mockLoad.id }} />;
}
