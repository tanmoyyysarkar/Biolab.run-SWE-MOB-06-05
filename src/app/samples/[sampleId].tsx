import { AppIcon } from "@/components/ui/AppIcon";
import { StatusPill } from "@/components/ui/StatusPill";
import { getSampleById } from "@/data/samples";
import { DarkTheme, Radii, Spacing } from "@/theme/tokens";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function SampleRoute() {
  const { sampleId } = useLocalSearchParams<{ sampleId: string }>();
  const sample = getSampleById(sampleId);

  if (!sample) {
    return (
      <View style={styles.container}>
        <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
          <Text style={styles.title}>
            {sampleId ? `Sample ${sampleId}` : "Sample"}
          </Text>
          <View style={styles.notice}>
            <View style={styles.noticeHeader}>
              <AppIcon name="info" size={16} color={DarkTheme.textSecondary} />
              <Text style={styles.noticeTitle}>Sample details unavailable.</Text>
            </View>
            <Text style={styles.noticeDetail}>
              Check the run overview or open the web app for full sample logs.
            </Text>
          </View>
        </ScrollView>
      </View>
    );
  }

  const hasFailure = sample.steps.some((step) => step.tone === "failed");

  return (
    <View style={styles.container}>
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <View style={styles.topRow}>
          <StatusPill
            label={hasFailure ? "Failed" : "Complete"}
            tone={hasFailure ? "failed" : "done"}
          />
          {sample.runId ? (
            <Text style={styles.runMeta}>
              {sample.runId}
              {sample.runName ? ` · ${sample.runName}` : ""}
            </Text>
          ) : null}
        </View>

        <Text style={styles.title}>Sample {sample.id}</Text>

        <View style={styles.notice}>
          <View style={styles.noticeHeader}>
            <AppIcon name="warning" size={16} color={DarkTheme.failed} />
            <Text style={styles.noticeTitle}>{sample.noticeTitle}</Text>
          </View>
          <Text style={styles.noticeDetail}>{sample.noticeDetail}</Text>
          {sample.errorCode ? (
            <View style={styles.errorChip}>
              <Text style={styles.errorChipText}>{sample.errorCode}</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.timelineCard}>
          <Text style={styles.sectionTitle}>Pipeline timeline</Text>
          {sample.steps.map((step, index) => {
            const isFailed = step.tone === "failed";
            const isLast = index === sample.steps.length - 1;

            return (
              <View key={step.name} style={styles.timelineRow}>
                <View style={styles.timelineRail}>
                  <View
                    style={[
                      styles.timelineNode,
                      isFailed
                        ? styles.timelineNodeFailed
                        : styles.timelineNodeDone,
                    ]}
                  >
                    <AppIcon
                      name={isFailed ? "failed" : "done"}
                      size={12}
                      color={isFailed ? DarkTheme.failed : DarkTheme.done}
                    />
                  </View>
                  {!isLast ? <View style={styles.timelineLine} /> : null}
                </View>

                <View
                  style={[
                    styles.timelineContent,
                    !isLast && styles.timelineContentSpaced,
                  ]}
                >
                  <View style={styles.stepHeader}>
                    <Text style={styles.stepName}>{step.name}</Text>
                    <Text
                      style={[
                        styles.stepStatus,
                        isFailed && styles.failedText,
                      ]}
                    >
                      {step.status}
                    </Text>
                  </View>
                  <Text style={styles.stepMeta}>
                    {step.time}
                    {step.duration ? ` · ${step.duration}` : ""}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: DarkTheme.bg,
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
    gap: 10,
    marginBottom: Spacing.sm,
  },
  runMeta: {
    color: DarkTheme.textMuted,
    flexShrink: 1,
    fontSize: 12.5,
    textAlign: "right",
  },
  title: {
    color: DarkTheme.text,
    fontSize: 24,
    fontWeight: "700",
    letterSpacing: -0.3,
    marginBottom: Spacing.md,
  },
  notice: {
    backgroundColor: DarkTheme.failedBg,
    borderColor: DarkTheme.failedBorder,
    borderRadius: Radii.lg,
    borderWidth: 1,
    marginBottom: Spacing.md,
    padding: Spacing.lg,
  },
  noticeHeader: {
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
  },
  noticeTitle: {
    color: DarkTheme.text,
    flex: 1,
    fontSize: 15,
    fontWeight: "700",
  },
  noticeDetail: {
    color: "#CAAFAD",
    fontSize: 13,
    lineHeight: 18,
    marginTop: 6,
  },
  errorChip: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255, 133, 125, 0.12)",
    borderColor: DarkTheme.failedBorder,
    borderRadius: Radii.sm,
    borderWidth: 1,
    marginTop: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  errorChipText: {
    color: DarkTheme.failed,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.4,
  },
  timelineCard: {
    backgroundColor: DarkTheme.surface,
    borderColor: DarkTheme.border,
    borderRadius: Radii.xl,
    borderWidth: 1,
    padding: Spacing.lg,
  },
  sectionTitle: {
    color: DarkTheme.text,
    fontSize: 16,
    fontWeight: "700",
    marginBottom: Spacing.lg,
  },
  timelineRow: {
    flexDirection: "row",
    gap: 12,
  },
  timelineRail: {
    alignItems: "center",
    width: 24,
  },
  timelineNode: {
    alignItems: "center",
    borderRadius: Radii.pill,
    borderWidth: 1,
    height: 24,
    justifyContent: "center",
    width: 24,
  },
  timelineNodeDone: {
    backgroundColor: DarkTheme.doneBg,
    borderColor: DarkTheme.doneBorder,
  },
  timelineNodeFailed: {
    backgroundColor: DarkTheme.failedBg,
    borderColor: DarkTheme.failedBorder,
  },
  timelineLine: {
    backgroundColor: DarkTheme.borderStrong,
    flex: 1,
    marginVertical: 4,
    width: 1.5,
  },
  timelineContent: {
    flex: 1,
    paddingTop: 2,
  },
  timelineContentSpaced: {
    paddingBottom: 20,
  },
  stepHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  stepName: {
    color: DarkTheme.text,
    fontSize: 15,
    fontWeight: "600",
  },
  stepStatus: {
    color: DarkTheme.done,
    fontSize: 12,
    fontWeight: "700",
  },
  failedText: {
    color: DarkTheme.failed,
  },
  stepMeta: {
    color: DarkTheme.textMuted,
    fontSize: 12.5,
    fontVariant: ["tabular-nums"],
    marginTop: 3,
  },
});
