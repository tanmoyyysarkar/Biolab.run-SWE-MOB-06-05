import { AppIcon } from "@/components/ui/AppIcon";
import { PressableCard } from "@/components/ui/PressableCard";
import { SegmentedProgressBar } from "@/components/ui/ProgressBar";
import { StatusPill, type StatusTone } from "@/components/ui/StatusPill";
import {
  isMockRunFailurePublished,
  subscribeToMockAlerts,
} from "@/data/mockBackend";
import { mockFailedRun } from "@/data/mockFailedRun";
import { mockRuns } from "@/data/runs";
import type { RunDetail } from "@/data/types";
import { DarkTheme, Radii, Spacing } from "@/theme/tokens";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

function getRunTone(status: RunDetail["status"]): StatusTone {
  if (status === "Complete") return "done";
  if (status === "Failed") return "failed";
  return "running";
}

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

  const activeCount = runs.filter((run) => run.status === "Running").length;

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.heading}>Runs</Text>
          <Text style={styles.headerMeta}>
            {runs.length} total
            {activeCount > 0 ? ` · ${activeCount} active` : ""}
          </Text>
        </View>

        {runs.map((run) => {
          const total = run.done + run.running + run.queued;
          const failedCount = run.affectedSample ? 1 : 0;

          return (
            <PressableCard
              key={run.id}
              accessibilityLabel={`Open run ${run.id}`}
              onPress={() => router.push(`/runs/${run.id}`)}
              style={[
                styles.card,
                run.affectedSample ? styles.cardAlert : undefined,
              ]}
            >
              <View style={styles.cardTop}>
                <View style={styles.titleBlock}>
                  <View style={styles.idRow}>
                    <AppIcon name="runs" size={14} color={DarkTheme.accent} />
                    <Text style={styles.runId}>{run.id}</Text>
                    {run.revision ? (
                      <Text style={styles.revision}>{run.revision}</Text>
                    ) : null}
                  </View>
                  <Text style={styles.runName}>{run.name}</Text>
                </View>

                <StatusPill
                  label={run.status}
                  tone={getRunTone(run.status)}
                  compact
                  pulse={run.status === "Running"}
                />
              </View>

              <SegmentedProgressBar
                total={total}
                height={5}
                style={styles.progressBar}
                segments={[
                  { value: run.done, color: DarkTheme.done },
                  { value: run.running, color: DarkTheme.running },
                  { value: run.queued, color: DarkTheme.waiting },
                ]}
              />

              <View style={styles.cardFooter}>
                <Text style={styles.sampleSummary}>
                  {run.done} of {total} samples done
                  {run.elapsed ? ` · ${run.elapsed}` : ""}
                </Text>

                <View style={styles.footerRight}>
                  {failedCount > 0 ? (
                    <StatusPill
                      label="Needs review"
                      tone="failed"
                      compact
                      icon="warning"
                    />
                  ) : null}
                  <AppIcon
                    name="chevronRight"
                    size={13}
                    color={DarkTheme.textMuted}
                  />
                </View>
              </View>
            </PressableCard>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: DarkTheme.bg,
    flex: 1,
  },
  content: {
    padding: Spacing.lg,
    paddingBottom: 32,
  },
  headerRow: {
    alignItems: "baseline",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.lg,
  },
  heading: {
    color: DarkTheme.text,
    fontSize: 24,
    fontWeight: "700",
    letterSpacing: -0.3,
  },
  headerMeta: {
    color: DarkTheme.textMuted,
    fontSize: 12.5,
    fontVariant: ["tabular-nums"],
  },
  card: {
    backgroundColor: DarkTheme.surface,
    borderColor: DarkTheme.border,
    borderRadius: Radii.lg,
    borderWidth: 1,
    marginBottom: Spacing.md,
    padding: Spacing.lg,
  },
  cardAlert: {
    borderColor: DarkTheme.failedBorder,
  },
  cardTop: {
    alignItems: "flex-start",
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  titleBlock: {
    flex: 1,
  },
  idRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: 6,
  },
  runId: {
    color: DarkTheme.text,
    fontSize: 16,
    fontWeight: "700",
    fontVariant: ["tabular-nums"],
  },
  revision: {
    color: DarkTheme.textMuted,
    fontSize: 12,
    fontWeight: "500",
  },
  runName: {
    color: DarkTheme.textSecondary,
    fontSize: 13.5,
    marginTop: 3,
  },
  progressBar: {
    marginTop: 14,
  },
  cardFooter: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  sampleSummary: {
    color: DarkTheme.textMuted,
    fontSize: 12,
    fontVariant: ["tabular-nums"],
  },
  footerRight: {
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
  },
});
