import { BottomTabs } from "@/components/mobile/MobileChrome";
import type { LoadDetail } from "@/data/mockMobile";
import { ScrollView, StyleSheet, Text, View } from "react-native";

function MetricRow({
  label,
  value,
  strong,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <View style={styles.metricRow}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={[styles.metricValue, strong && styles.metricStrong]}>
        {value}
      </Text>
    </View>
  );
}

export function LoadDetailScreen({ load }: { load: LoadDetail }) {
  const loadedPercent =
    load.totalSamples > 0
      ? Math.round((load.loaded / load.totalSamples) * 100)
      : 0;

  return (
    <View style={styles.container}>
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <View style={styles.headerCard}>
          <Text style={styles.kicker}>Sequencing</Text>
          <View style={styles.statusRow}>
            <View style={styles.statusRing}>
              <View style={styles.statusDot} />
            </View>
          </View>
          <Text style={styles.title}>Run</Text>
          <MetricRow label="Sequencer" value={load.instrument} strong />
          <MetricRow label="Started" value={load.started} />
          <MetricRow label="How it began" value={load.discovery} />
          <MetricRow label="Confirmed" value={load.confirmed} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Samples</Text>
          <View style={styles.progressTrack}>
            <View style={[styles.progress, { width: `${loadedPercent}%` }]} />
          </View>
          <MetricRow label="In the sheet" value={`${load.inSheet}`} />
          <MetricRow label="Loaded" value={`${load.loaded}`} />
          <MetricRow label="Missing" value={`${load.missing}`} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Credits</Text>
          <MetricRow label="Quoted" value={load.credits.quoted} strong />
          <MetricRow label="Held" value={load.credits.held} strong />
          <MetricRow label="Charged" value={load.credits.charged} />
          <MetricRow label="Returned" value={load.credits.returned} />
        </View>
      </ScrollView>
      <BottomTabs active="Loads" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#DDE7EA" },
  screen: { flex: 1 },
  content: { padding: 16, paddingBottom: 30 },
  headerCard: {
    backgroundColor: "#FFFFFF",
    borderColor: "#C9D4D6",
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 12,
    padding: 16,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderColor: "#C9D4D6",
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 12,
    padding: 16,
  },
  kicker: { color: "#4D6A72", fontSize: 13, fontWeight: "700" },
  statusRow: { alignItems: "center", height: 54, justifyContent: "center" },
  statusRing: {
    alignItems: "center",
    borderColor: "#B8C6C8",
    borderRadius: 26,
    borderWidth: 1,
    height: 52,
    justifyContent: "center",
    width: 52,
  },
  statusDot: {
    backgroundColor: "#26383C",
    borderRadius: 5,
    height: 10,
    width: 10,
  },
  title: {
    color: "#26383C",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
  },
  cardTitle: {
    color: "#26383C",
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 12,
  },
  metricRow: {
    alignItems: "flex-start",
    borderTopColor: "#EDF1F2",
    borderTopWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    minHeight: 48,
    paddingVertical: 12,
  },
  metricLabel: { color: "#769096", fontSize: 13, flex: 1 },
  metricValue: { color: "#5E777D", fontSize: 13, flex: 1, textAlign: "right" },
  metricStrong: { color: "#26383C", fontWeight: "700" },
  progressTrack: {
    backgroundColor: "#EEF2F3",
    borderRadius: 5,
    height: 8,
    marginBottom: 4,
    overflow: "hidden",
  },
  progress: { backgroundColor: "#64A8BD", height: 8 },
});
