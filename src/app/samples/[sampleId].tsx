import { BottomTabs } from "@/components/mobile/MobileChrome";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function SampleRoute() {
  const { sampleId } = useLocalSearchParams<{ sampleId: string }>();

  const steps = [
    { name: "Trim reads", status: "Complete", time: "12:40", tone: "done" },
    {
      name: "Align to GRCh38",
      status: "Complete",
      time: "12:45",
      tone: "done",
    },
    {
      name: "Mark duplicates",
      status: "Failed",
      time: "12:47",
      tone: "failed",
    },
  ] as const;

  return (
    <View style={styles.container}>
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <Text style={styles.title}>Sample {sampleId}</Text>
        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>
            Processing failed at Mark duplicates.
          </Text>
          <Text style={styles.noticeDetail}>
            Review the step log on the web.
          </Text>
        </View>
        {steps.map((step) => (
          <View
            key={step.name}
            style={[styles.step, step.tone === "failed" && styles.failedStep]}
          >
            <Text style={styles.stepName}>{step.name}</Text>
            <Text
              style={[
                styles.stepStatus,
                step.tone === "failed" && styles.failedText,
              ]}
            >
              {step.status} · {step.time}
            </Text>
          </View>
        ))}
      </ScrollView>
      <BottomTabs active="Runs" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0F1D1F" },
  screen: { flex: 1 },
  content: { padding: 16 },
  title: {
    color: "#F2F6F3",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 16,
  },
  notice: {
    backgroundColor: "#2A211F",
    borderColor: "#63413C",
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
  },
  noticeTitle: { color: "#F2F6F3", fontSize: 16, fontWeight: "700" },
  noticeDetail: { color: "#BDA8A4", marginTop: 8 },
  step: {
    backgroundColor: "#19292C",
    borderColor: "#2A3638",
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 10,
    padding: 16,
  },
  failedStep: { borderColor: "#63413C" },
  stepName: { color: "#F2F6F3", fontSize: 16, fontWeight: "700" },
  stepStatus: { color: "#72BCA0", marginTop: 6 },
  failedText: { color: "#FF8178" },
});
