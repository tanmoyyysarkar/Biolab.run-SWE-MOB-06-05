import { AppIcon } from "@/components/ui/AppIcon";
import { StatusPill } from "@/components/ui/StatusPill";
import { useMockRunScenario } from "@/notifications/MockRunScenario";
import { DarkTheme, Radii, Spacing } from "@/theme/tokens";
import { useEffect } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function SettingsRoute() {
  const {
    permissionStatus,
    enableNotifications,
    openNotificationSettings,
    acknowledgeNotificationIndicator,
  } = useMockRunScenario();

  useEffect(() => {
    acknowledgeNotificationIndicator();
  }, [acknowledgeNotificationIndicator]);

  const detail =
    permissionStatus === "granted"
      ? "On — failed run notifications will appear"
      : permissionStatus === "denied"
        ? "Off — alerts remain available in the app"
        : permissionStatus === "undetermined"
          ? "Off — choose when to enable notifications"
          : "Checking notification permission";

  const pillProps =
    permissionStatus === "granted"
      ? { label: "On", tone: "done" as const }
      : permissionStatus === "denied"
        ? { label: "Off", tone: "warning" as const }
        : permissionStatus === "undetermined"
          ? { label: "Off", tone: "waiting" as const }
          : { label: "Checking", tone: "info" as const };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Settings</Text>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconWrap}>
              <AppIcon
                name={permissionStatus === "granted" ? "bell" : "bellOff"}
                size={16}
                color={
                  permissionStatus === "granted"
                    ? DarkTheme.done
                    : DarkTheme.warning
                }
              />
            </View>
            <View style={styles.titleBlock}>
              <Text style={styles.title}>Push notifications</Text>
              <Text style={styles.detail}>{detail}</Text>
            </View>
            <StatusPill label={pillProps.label} tone={pillProps.tone} compact />
          </View>

          {permissionStatus === "undetermined" ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => void enableNotifications()}
              style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.buttonText}>Turn on</Text>
            </Pressable>
          ) : null}

          {permissionStatus === "denied" ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => void openNotificationSettings()}
              style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.buttonText}>Open Settings</Text>
            </Pressable>
          ) : null}
        </View>

        <View style={styles.infoCard}>
          <AppIcon name="info" size={14} color={DarkTheme.textMuted} />
          <Text style={styles.infoText}>
            BioLab Mobile · Lab run & sequencing monitor
          </Text>
        </View>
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
  heading: {
    color: DarkTheme.text,
    fontSize: 24,
    fontWeight: "700",
    letterSpacing: -0.3,
    marginBottom: Spacing.lg,
  },
  card: {
    backgroundColor: DarkTheme.surface,
    borderColor: DarkTheme.border,
    borderRadius: Radii.xl,
    borderWidth: 1,
    padding: Spacing.lg,
  },
  cardHeader: {
    alignItems: "flex-start",
    flexDirection: "row",
    gap: 12,
  },
  iconWrap: {
    alignItems: "center",
    backgroundColor: DarkTheme.surfaceElevated,
    borderColor: DarkTheme.borderStrong,
    borderRadius: Radii.md,
    borderWidth: 1,
    height: 36,
    justifyContent: "center",
    width: 36,
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    color: DarkTheme.text,
    fontSize: 15.5,
    fontWeight: "700",
  },
  detail: {
    color: DarkTheme.textSecondary,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 4,
  },
  button: {
    alignItems: "center",
    backgroundColor: DarkTheme.warning,
    borderRadius: Radii.md,
    marginTop: Spacing.lg,
    paddingVertical: 12,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: DarkTheme.bg,
    fontSize: 14,
    fontWeight: "700",
  },
  infoCard: {
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
    justifyContent: "center",
    marginTop: Spacing.xl,
  },
  infoText: {
    color: DarkTheme.textMuted,
    fontSize: 12,
  },
});
