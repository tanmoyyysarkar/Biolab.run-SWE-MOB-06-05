import {
  isMockRunFailurePublished,
  subscribeToMockAlerts,
} from "@/data/mockBackend";
import { mockFailedRun } from "@/data/mockFailedRun";
import { mockRuns } from "@/data/runs";
import type { RunDetail } from "@/data/types";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function RunsRoute() {
  const [runs, setRuns] = useState<RunDetail[]>([]);

  useEffect(() => {
    const refreshRuns = () => {
      const normalRuns = Object.values(mockRuns);
      setRuns(
        isMockRunFailurePublished()
          ? [mockFailedRun, ...normalRuns]
          : normalRuns,
      );
    };

    refreshRuns();
    return subscribeToMockAlerts(refreshRuns);
  }, []);

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Runs</Text>
        {runs.map((run) => (
          <Pressable
            key={run.id}
            accessibilityRole="button"
            onPress={() => router.push(`/runs/${run.id}`)}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
          >
            <View>
              <Text style={styles.runName}>{run.id}</Text>
              <Text style={styles.runDetail}>{run.name}</Text>
            </View>
            <Text
              style={[styles.status, run.status === "Failed" && styles.failed]}
            >
              {run.status}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#0F1D1F" },
  content: { padding: 16, paddingBottom: 30 },
  heading: {
    color: "#F2F6F3",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 16,
  },
  card: {
    alignItems: "center",
    backgroundColor: "#19292C",
    borderColor: "#2A3638",
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    padding: 16,
  },
  pressed: { opacity: 0.75 },
  runName: { color: "#F2F6F3", fontSize: 16, fontWeight: "700" },
  runDetail: { color: "#AFC0BD", fontSize: 13, marginTop: 4 },
  status: { color: "#72BCA0", fontSize: 13, fontWeight: "700" },
  failed: { color: "#FF8178" },
});
