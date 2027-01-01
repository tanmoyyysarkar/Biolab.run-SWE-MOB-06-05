import { AppIcon } from "@/components/ui/AppIcon";
import { PressableCard } from "@/components/ui/PressableCard";
import { SingleProgressBar } from "@/components/ui/ProgressBar";
import { StatusPill, type StatusTone } from "@/components/ui/StatusPill";
import { mockLoads } from "@/data/loads";
import type { LoadDetail } from "@/data/types";
import { DarkTheme, LightTheme, Radii, Spacing } from "@/theme/tokens";
import { router, useNavigation } from "expo-router";
import { useEffect } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

function getLoadTone(status: LoadDetail["status"]): StatusTone {
  if (status === "Complete") return "done";
  if (status === "Failed") return "failed";
  return "running";
}

export default function LoadsRoute() {
  const navigation = useNavigation();

  useEffect(() => {
    const parent = navigation.getParent();

    const showLightHeader = () => {
      parent?.setOptions({
        title: "Loads",
        headerStyle: { backgroundColor: LightTheme.bg },
        headerTintColor: LightTheme.text,
      });
    };

    const showDarkHeader = () => {
      parent?.setOptions({
        title: "BioLab",
        headerStyle: { backgroundColor: DarkTheme.bg },
        headerTintColor: DarkTheme.text,
      });
    };

    showLightHeader();
    const unsubscribeFocus = navigation.addListener("focus", showLightHeader);
    const unsubscribeBlur = navigation.addListener("blur", showDarkHeader);

    return () => {
      unsubscribeFocus();
      unsubscribeBlur();
      showDarkHeader();
    };
  }, [navigation]);

  const loads = Object.values(mockLoads);

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.heading}>Loads</Text>
          <Text style={styles.headerMeta}>{loads.length} sequencing runs</Text>
        </View>

        {loads.map((load) => {
          const ratio =
            load.totalSamples > 0 ? load.loaded / load.totalSamples : 0;

          return (
            <PressableCard
              key={load.id}
              accessibilityLabel={`Open load ${load.id}`}
              onPress={() => router.push(`/loads/${load.id}`)}
              style={styles.card}
            >
              <View style={styles.cardTop}>
                <View style={styles.titleBlock}>
                  <View style={styles.idRow}>
                    <AppIcon
                      name="sequencer"
                      size={14}
                      color={LightTheme.accent}
                    />
                    <Text style={styles.loadId}>{load.id}</Text>
                  </View>
                  <Text style={styles.loadDetail}>{load.instrument}</Text>
                </View>

                <StatusPill
                  label={load.status}
                  tone={getLoadTone(load.status)}
                  theme="light"
                  compact
                  pulse={load.status === "Loading"}
                />
              </View>

              <SingleProgressBar
                progress={ratio}
                height={6}
                color={
                  load.status === "Complete"
                    ? LightTheme.done
                    : LightTheme.accent
                }
                trackColor={LightTheme.track}
                style={styles.progressBar}
              />

              <View style={styles.cardFooter}>
                <Text style={styles.sampleSummary}>
                  {load.loaded} of {load.totalSamples} loaded
                  {load.estimatedCompletion
                    ? ` · ${load.estimatedCompletion}`
                    : ""}
                </Text>
                <AppIcon
                  name="chevronRight"
                  size={13}
                  color={LightTheme.textMuted}
                />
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
    backgroundColor: LightTheme.bg,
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
    color: LightTheme.text,
    fontSize: 24,
    fontWeight: "700",
    letterSpacing: -0.3,
  },
  headerMeta: {
    color: LightTheme.textMuted,
    fontSize: 12.5,
  },
  card: {
    backgroundColor: LightTheme.surface,
    borderColor: LightTheme.border,
    borderRadius: Radii.lg,
    borderWidth: 1,
    marginBottom: Spacing.md,
    padding: Spacing.lg,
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
  loadId: {
    color: LightTheme.text,
    fontSize: 16,
    fontWeight: "700",
    fontVariant: ["tabular-nums"],
  },
  loadDetail: {
    color: LightTheme.textSecondary,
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
    color: LightTheme.textMuted,
    fontSize: 12,
    fontVariant: ["tabular-nums"],
  },
});
