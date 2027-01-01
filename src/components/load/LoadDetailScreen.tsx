import { SingleProgressBar } from "@/components/ui/ProgressBar";
import { StatusPill, type StatusTone } from "@/components/ui/StatusPill";
import type { LoadDetail } from "@/data/types";
import { LightTheme, Radii, Spacing } from "@/theme/tokens";
import { ScrollView, StyleSheet, Text, View } from "react-native";

function getLoadTone(status: LoadDetail["status"]): StatusTone {
  if (status === "Complete") return "done";
  if (status === "Failed") return "failed";
  return "running";
}

function MetricRow({
  label,
  value,
  strong,
  first,
}: {
  label: string;
  value: string;
  strong?: boolean;
  first?: boolean;
}) {
  return (
    <View style={[styles.metricRow, first && styles.metricRowFirst]}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={[styles.metricValue, strong && styles.metricStrong]}>
        {value}
      </Text>
    </View>
  );
}

export function LoadDetailScreen({ load }: { load: LoadDetail }) {
  const ratio = load.totalSamples > 0 ? load.loaded / load.totalSamples : 0;
  const loadedPercent = Math.round(ratio * 100);

  return (
    <View style={styles.container}>
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <View style={styles.topRow}>
          <StatusPill
            label={load.status}
            tone={getLoadTone(load.status)}
            theme="light"
            pulse={load.status === "Loading"}
          />
          {load.estimatedCompletion ? (
            <Text style={styles.etaText}>{load.estimatedCompletion}</Text>
          ) : null}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Run</Text>
          <MetricRow label="Sequencer" value={load.instrument} strong first />
          <MetricRow label="Started" value={load.started} />
          <MetricRow label="How it began" value={load.discovery} />
          <MetricRow label="Confirmed" value={load.confirmed} />
          {load.flowcellId ? (
            <MetricRow label="Flowcell" value={load.flowcellId} />
          ) : null}
          {load.laneCount ? (
            <MetricRow label="Lanes" value={`${load.laneCount}`} />
          ) : null}
        </View>

        <View style={styles.card}>
          <View style={styles.cardTitleRow}>
            <Text style={styles.cardTitle}>Samples</Text>
            <Text style={styles.percentText}>{loadedPercent}%</Text>
          </View>
          <SingleProgressBar
            progress={ratio}
            height={7}
            color={
              load.status === "Complete" ? LightTheme.done : LightTheme.accent
            }
            trackColor={LightTheme.track}
            style={styles.progressBar}
          />
          <MetricRow label="In the sheet" value={`${load.inSheet}`} strong />
          <MetricRow label="Loaded" value={`${load.loaded}`} strong />
          <MetricRow label="Missing" value={`${load.missing}`} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Credits</Text>
          <MetricRow
            label="Quoted"
            value={load.credits.quoted}
            strong
            first
          />
          <MetricRow label="Held" value={load.credits.held} strong />
          <MetricRow label="Charged" value={load.credits.charged} />
          <MetricRow label="Returned" value={load.credits.returned} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: LightTheme.bg,
    flex: 1,
  },
  screen: {
    flex: 1,
  },
  content: {
    padding: Spacing.lg,
    paddingBottom: 34,
  },
  topRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.md,
  },
  etaText: {
    color: LightTheme.textSecondary,
    fontSize: 12.5,
    fontWeight: "500",
  },
  card: {
    backgroundColor: LightTheme.surface,
    borderColor: LightTheme.border,
    borderRadius: Radii.xl,
    borderWidth: 1,
    marginBottom: Spacing.md,
    padding: Spacing.lg,
  },
  cardTitleRow: {
    alignItems: "baseline",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cardTitle: {
    color: LightTheme.text,
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: -0.2,
    marginBottom: 8,
  },
  percentText: {
    color: LightTheme.accent,
    fontSize: 13,
    fontWeight: "700",
    fontVariant: ["tabular-nums"],
  },
  progressBar: {
    marginBottom: 10,
    marginTop: 2,
  },
  metricRow: {
    alignItems: "flex-start",
    borderTopColor: LightTheme.divider,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    gap: 12,
  },
  metricRowFirst: {
    borderTopWidth: 0,
    paddingTop: 6,
  },
  metricLabel: {
    color: LightTheme.textSecondary,
    flex: 0.9,
    fontSize: 13.5,
  },
  metricValue: {
    color: LightTheme.textSecondary,
    flex: 1.2,
    fontSize: 13.5,
    fontVariant: ["tabular-nums"],
    textAlign: "right",
  },
  metricStrong: {
    color: LightTheme.text,
    fontWeight: "700",
  },
});
