import type { PipelineStep, RunDetail } from "@/data/mockMobile";
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { BottomTabs } from "@/components/mobile/MobileChrome";

function ProgressBar({ step, total }: { step: PipelineStep; total: number }) {
  const failed = step.failed ?? 0;
  const segments = [
    [step.complete, styles.done],
    [step.running, styles.running],
    [failed, styles.failed],
    [step.waiting, styles.waiting],
  ] as const;

  return (
    <View style={styles.progressTrack}>
      {segments.map(([flex, segmentStyle], index) =>
        flex > 0 ? (
          <View key={index} style={[styles.segment, segmentStyle, { flex }]} />
        ) : null,
      )}
      {step.complete + step.running + failed + step.waiting < total ? (
        <View
          style={{
            flex:
              total - (step.complete + step.running + failed + step.waiting),
          }}
        />
      ) : null}
    </View>
  );
}

export function RunDetailScreen({ run }: { run: RunDetail }) {
  const total = run.done + run.running + run.queued;

  return (
    <View style={styles.container}>
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <View style={styles.statusPill}>
          <View
            style={[
              styles.statusDot,
              run.status === "Complete" && styles.completeDot,
            ]}
          />
          <Text style={styles.statusText}>{run.status}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Samples by state</Text>
          <View style={styles.stateRow}>
            <View style={styles.state}>
              <View style={[styles.dot, styles.doneDot]} />
              <Text style={styles.stateCount}>{run.done}</Text>
              <Text style={styles.stateLabel}>Done</Text>
            </View>
            <View style={styles.state}>
              <View style={[styles.dot, styles.runningDot]} />
              <Text style={styles.stateCount}>{run.running}</Text>
              <Text style={styles.stateLabel}>Running</Text>
            </View>
            <View style={styles.state}>
              <View style={[styles.dot, styles.queuedDot]} />
              <Text style={styles.stateCount}>{run.queued}</Text>
              <Text style={styles.stateLabel}>Queued</Text>
            </View>
          </View>
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>{run.skippedText}</Text>
          </View>
        </View>

        {run.affectedSample ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Open affected sample ${run.affectedSample.id}`}
            onPress={() => router.push(`/samples/${run.affectedSample!.id}`)}
            style={({ pressed }) => [
              styles.reviewCard,
              pressed && styles.pressed,
            ]}
          >
            <View>
              <Text style={styles.reviewEyebrow}>Needs review</Text>
              <Text style={styles.reviewSample}>
                Sample {run.affectedSample.id}
              </Text>
              <Text style={styles.reviewFailure}>
                {run.affectedSample.step} failed · {run.affectedSample.time}
              </Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
        ) : null}

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Steps</Text>
          <Text style={styles.summary}>{run.clearedSummary}</Text>
          {run.steps.map((step) => (
            <View
              key={step.name}
              style={[styles.step, (step.failed ?? 0) > 0 && styles.failedStep]}
            >
              <View style={styles.stepHeading}>
                <Text style={styles.stepName}>
                  {step.number} {step.name}
                </Text>
                <Text style={styles.progressText}>{step.progress}%</Text>
              </View>
              <ProgressBar step={step} total={total} />
              <View style={styles.countRow}>
                {step.complete > 0 && (
                  <Text style={styles.doneText}>✓ {step.complete} Done</Text>
                )}
                {step.running > 0 && (
                  <Text style={styles.runningText}>
                    ● {step.running} Running
                  </Text>
                )}
                {(step.failed ?? 0) > 0 && (
                  <Text style={styles.failedText}>× {step.failed} Failed</Text>
                )}
                {step.waiting > 0 && (
                  <Text style={styles.waitingText}>
                    ○ {step.waiting} Waiting
                  </Text>
                )}
              </View>
            </View>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {run.name} · Run {run.id}
          </Text>
        </View>
      </ScrollView>
      <BottomTabs active="Runs" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0F1D1F" },
  screen: { flex: 1 },
  content: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 30 },
  scrollContent: { paddingBottom: 80 },
  statusPill: {
    alignSelf: "flex-start",
    alignItems: "center",
    backgroundColor: "#19292C",
    borderColor: "#2A3638",
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: "row",
    marginBottom: 12,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  statusDot: {
    backgroundColor: "#70A9C7",
    borderRadius: 4,
    height: 8,
    marginRight: 7,
    width: 8,
  },
  completeDot: { backgroundColor: "#72BCA0" },
  statusText: { color: "#B9C9C5", fontSize: 13, fontWeight: "700" },
  card: {
    backgroundColor: "#19292C",
    borderColor: "#2A3638",
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 12,
    padding: 16,
  },
  sectionTitle: { color: "#F2F6F3", fontSize: 17, fontWeight: "700" },
  stateRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  state: { alignItems: "center", flex: 1 },
  dot: { borderRadius: 3, height: 6, marginBottom: 4, width: 6 },
  doneDot: { backgroundColor: "#6DBE9A" },
  runningDot: { backgroundColor: "#70A9C7" },
  queuedDot: { backgroundColor: "#7E8A8D" },
  stateCount: { color: "#AFC0BD", fontSize: 16, fontWeight: "700" },
  stateLabel: { color: "#AFC0BD", fontSize: 12 },
  infoBox: {
    backgroundColor: "#15323A",
    borderColor: "#29474F",
    borderRadius: 8,
    borderWidth: 1,
    marginTop: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  infoText: { color: "#AFC0BD", fontSize: 13 },
  reviewCard: {
    alignItems: "center",
    backgroundColor: "#2A211F",
    borderColor: "#63413C",
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    padding: 16,
  },
  pressed: { opacity: 0.75 },
  reviewEyebrow: {
    color: "#FF8A82",
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  reviewSample: {
    color: "#F2F6F3",
    fontSize: 17,
    fontWeight: "700",
    marginTop: 5,
  },
  reviewFailure: { color: "#BDA8A4", fontSize: 13, marginTop: 4 },
  chevron: { color: "#C8D2CF", fontSize: 34, lineHeight: 34 },
  summary: { color: "#AFC0BD", fontSize: 13, marginTop: 6 },
  step: {
    backgroundColor: "#213033",
    borderRadius: 10,
    marginTop: 10,
    overflow: "hidden",
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  failedStep: { borderColor: "#5E3C38", borderWidth: 1 },
  stepHeading: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  stepName: { color: "#F2F6F3", fontSize: 15, fontWeight: "700" },
  progressText: { color: "#95AAA4", fontSize: 12 },
  progressTrack: {
    backgroundColor: "#324145",
    borderRadius: 2,
    flexDirection: "row",
    height: 5,
    marginTop: 9,
    overflow: "hidden",
  },
  segment: { height: 5 },
  done: { backgroundColor: "#72BCA0" },
  running: { backgroundColor: "#6B9EB4" },
  waiting: { backgroundColor: "#536166" },
  failed: { backgroundColor: "#B95B53" },
  countRow: { flexDirection: "row", flexWrap: "wrap", marginTop: 7 },
  doneText: { color: "#72BCA0", fontSize: 11, marginRight: 10 },
  runningText: { color: "#83AFCA", fontSize: 11, marginRight: 10 },
  waitingText: { color: "#99A7A4", fontSize: 11 },
  failedText: { color: "#FF8178", fontSize: 11, marginRight: 10 },
  footer: { alignItems: "center", paddingHorizontal: 4, paddingTop: 8 },
  footerText: { color: "#6F8180", fontSize: 12 },
});
