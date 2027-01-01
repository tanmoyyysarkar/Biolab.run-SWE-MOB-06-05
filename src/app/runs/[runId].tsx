import { RunDetailScreen } from "@/components/run/RunDetailScreen";
import { fetchRunById } from "@/data/fetch";
import type { RunDetail } from "@/data/types";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function RunRoute() {
  const { runId } = useLocalSearchParams<{ runId: string }>();
  const [run, setRun] = useState<RunDetail | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    setLoaded(false);
    setRun(null);

    void fetchRunById(runId).then((result) => {
      if (!active) return;
      setRun(result);
      setLoaded(true);
    });

    return () => {
      active = false;
    };
  }, [runId]);

  if (run) return <RunDetailScreen run={run} />;

  return (
    <View style={styles.message}>
      <Text style={styles.messageText}>
        {loaded ? "This run isn't available." : "Loading run…"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  message: {
    alignItems: "center",
    backgroundColor: "#0F1D1F",
    flex: 1,
    justifyContent: "center",
  },
  messageText: { color: "#E7EEEB", fontSize: 15 },
});
