import { AppIcon } from "@/components/ui/AppIcon";
import { PressableCard } from "@/components/ui/PressableCard";
import { SegmentedProgressBar } from "@/components/ui/ProgressBar";
import { StatusPill, type StatusTone } from "@/components/ui/StatusPill";
import type { RunDetail } from "@/data/types";
import { DarkTheme, Radii, Spacing } from "@/theme/tokens";
import { router } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

function getRunTone(status: RunDetail["status"]): StatusTone {
  if (status === "Complete") return "done";
  if (status === "Failed") return "failed";
  return "running";
}

export function RunDetailScreen({ run }: { run: RunDetail }) {
  const total = run.done + run.running + run.queued;

  return (
    <View style={styles.container}>
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <View style={styles.topRow}>
          <StatusPill
            label={run.status}
            tone={getRunTone(run.status)}
            pulse={run.status === "Running"}
          />
          <Text style={styles.subtitle}>
            {run.id} · {run.name}
            {run.revision ? ` ${run.revision}` : ""}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Samples by state</Text>
          <View style={styles.pillRow}>
            {run.done > 0 ? (
              <StatusPill label={`${run.done} Done`} tone="done" compact />
            ) : null}
            {run.running > 0 ? (
              <StatusPill
                label={`${run.running} Running`}
                tone="running"
                compact
              />
            ) : null}
            {run.queued > 0 ? (
              <StatusPill
                label={`${run.queued} Queued`}
                tone="waiting"
                compact
              />
            ) : null}
          </View>
          <Text style={styles.helperText}>{run.skippedText}</Text>
        </View>

        {run.affectedSample ? (
          <PressableCard
            accessibilityLabel={`Open affected sample ${run.affectedSample.id}`}
            onPress={() => router.push(`/samples/${run.affectedSample!.id}`)}
            style={styles.reviewCard}
          >
            <View style={styles.reviewIconWrap}>
              <AppIcon name="warning" size={18} color={DarkTheme.failed} />
            </View>
            <View style={styles.reviewText}>
              <Text style={styles.reviewEyebrow}>Needs review</Text>
              <Text style={styles.reviewSample}>
                Sample {run.affectedSample.id}
              </Text>
              <Text style={styles.reviewFailure}>
                {run.affectedSample.step} failed · {run.affectedSample.time}
              </Text>
            </View>
            <AppIcon
              name="chevronRight"
              size={16}
              color={DarkTheme.textSecondary}
            />
          </PressableCard>
        ) : null}

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Steps</Text>
          <Text style={styles.summary}>{run.clearedSummary}</Text>

          <View style={styles.stepsList}>
            {run.steps.map((step, index) => {
              const failed = step.failed ?? 0;
              const isLast = index === run.steps.length - 1;

              return (
                <View
                  key={step.name}
                  style={[
                    styles.stepRow,
                    !isLast && styles.stepDivider,
                    failed > 0 && styles.failedStepHighlight,
                  ]}
                >
                  <View style={styles.stepHeading}>
                    <Text style={styles.stepName}>
                      {step.number}. {step.name}
                    </Text>
                    <Text style={styles.clearedText}>
                      {step.complete} of {total} cleared
                    </Text>
                  </View>

                  <SegmentedProgressBar
                    total={total}
                    height={5}
                    style={styles.progressBar}
                    segments={[
                      { value: step.complete, color: DarkTheme.done },
                      { value: step.running, color: DarkTheme.running },
                      { value: failed, color: DarkTheme.failed },
                      { value: step.waiting, color: DarkTheme.waiting },
                    ]}
                  />

                  <View style={styles.countRow}>
                    {step.complete > 0 ? (
                      <StatusPill
                        label={`${step.complete} Done`}
                        tone="done"
                        compact
                      />
                    ) : null}
                    {step.running > 0 ? (
                      <StatusPill
                        label={`${step.running} Running`}
                        tone="running"
                        compact
                      />
                    ) : null}
                    {failed > 0 ? (
                      <StatusPill
                        label={`${failed} Failed`}
                        tone="failed"
                        compact
                      />
                    ) : null}
                    {step.waiting > 0 ? (
                      <StatusPill
                        label={`${step.waiting} Waiting`}
                        tone="waiting"
                        compact
                      />
                    ) : null}
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {run.sequencer ? `${run.sequencer} · ` : ""}
            {run.startedAt ? `Started ${run.startedAt}` : `Run ${run.id}`}
            {run.elapsed ? ` · ${run.elapsed}` : ""}
          </Text>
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
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: 34,
  },
  topRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    marginBottom: Spacing.md,
  },
  subtitle: {
    color: DarkTheme.textMuted,
    flexShrink: 1,
    fontSize: 12.5,
    fontWeight: "500",
    textAlign: "right",
  },
  card: {
    backgroundColor: DarkTheme.surface,
    borderColor: DarkTheme.border,
    borderRadius: Radii.xl,
    borderWidth: 1,
    marginBottom: Spacing.md,
    padding: Spacing.lg,
  },
  sectionTitle: {
    color: DarkTheme.text,
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: -0.2,
  },
  pillRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: Spacing.md,
  },
  helperText: {
    color: DarkTheme.textSecondary,
    fontSize: 13,
    lineHeight: 18,
    marginTop: Spacing.md,
  },
  reviewCard: {
    alignItems: "center",
    backgroundColor: DarkTheme.failedBg,
    borderColor: DarkTheme.failedBorder,
    borderRadius: Radii.lg,
    borderWidth: 1,
    flexDirection: "row",
    gap: 12,
    marginBottom: Spacing.md,
    padding: Spacing.lg,
  },
  reviewIconWrap: {
    alignItems: "center",
    backgroundColor: "rgba(255, 133, 125, 0.14)",
    borderRadius: Radii.pill,
    height: 36,
    justifyContent: "center",
    width: 36,
  },
  reviewText: {
    flex: 1,
  },
  reviewEyebrow: {
    color: DarkTheme.failed,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  reviewSample: {
    color: DarkTheme.text,
    fontSize: 16,
    fontWeight: "700",
    marginTop: 2,
  },
  reviewFailure: {
    color: "#CAAFAD",
    fontSize: 12.5,
    marginTop: 2,
  },
  summary: {
    color: DarkTheme.textSecondary,
    fontSize: 13,
    marginTop: 4,
  },
  stepsList: {
    marginTop: Spacing.sm,
  },
  stepRow: {
    paddingVertical: 14,
  },
  stepDivider: {
    borderBottomColor: DarkTheme.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  failedStepHighlight: {
    borderRadius: Radii.sm,
    marginHorizontal: -6,
    paddingHorizontal: 6,
    backgroundColor: "rgba(255, 133, 125, 0.05)",
  },
  stepHeading: {
    alignItems: "baseline",
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  stepName: {
    color: DarkTheme.text,
    flexShrink: 1,
    fontSize: 14.5,
    fontWeight: "700",
  },
  clearedText: {
    color: DarkTheme.textMuted,
    fontSize: 12,
    fontVariant: ["tabular-nums"],
  },
  progressBar: {
    marginTop: 10,
  },
  countRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 10,
  },
  footer: {
    alignItems: "center",
    paddingHorizontal: 4,
    paddingTop: Spacing.xs,
  },
  footerText: {
    color: DarkTheme.textMuted,
    fontSize: 12,
    textAlign: "center",
  },
});
