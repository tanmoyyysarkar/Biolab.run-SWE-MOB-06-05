import { BottomTabs } from "@/components/mobile/MobileChrome";
import type { AlertPayload } from "@/data/types";
import { getAlertDestination } from "@/navigation/alertDestination";
import { useMockRunScenario } from "@/notifications/MockRunScenario";
import { mockRunAlert } from "@/notifications/mockRunAlert";
import { router, type Href } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const typeColors = {
  loads: "#70A9C7",
  runs: "#FFB35C",
  samples: "#FF8178",
  credits: "#70A9C7",
};

export function AlertsScreen({ alerts }: { alerts: AlertPayload[] }) {
  const [filter, setFilter] = useState<"All" | "Unread">("All");
  const {
    permissionStatus,
    scenarioActive,
    enableNotifications,
    openNotificationSettings,
  } = useMockRunScenario();

  const currentAlerts = scenarioActive
    ? [
        mockRunAlert,
        ...alerts.filter(
          (alert) =>
            getAlertDestination(alert.type, alert.targetId) !==
            getAlertDestination(mockRunAlert.type, mockRunAlert.targetId),
        ),
      ]
    : alerts;
  const visible =
    filter === "Unread"
      ? currentAlerts.filter((alert) => alert.readAt === null)
      : currentAlerts;

  const formatTimestamp = (createdAt: string) =>
    new Date(createdAt).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const openAlert = (alert: AlertPayload) => {
    const url = getAlertDestination(alert.type, alert.targetId);
    if (url) router.push(url as Href);
  };

  const isInteractive = (alert: AlertPayload) =>
    getAlertDestination(alert.type, alert.targetId) !== null;

  return (
    <View style={styles.screen}>
      <View style={styles.permissionCard}>
        <View>
          <Text style={styles.permissionTitle}>Push notifications</Text>
          <Text style={styles.permissionDetail}>
            {permissionStatus === "loading" && "Checking permission"}
            {permissionStatus === "undetermined" &&
              "Off — choose when to enable them"}
            {permissionStatus === "granted" &&
              "On — run failures will appear here"}
            {permissionStatus === "denied" &&
              "Off — you can still review runs in the app"}
          </Text>
        </View>
        {permissionStatus === "undetermined" && (
          <Pressable
            accessibilityRole="button"
            onPress={() => void enableNotifications()}
            style={styles.permissionButton}
          >
            <Text style={styles.permissionButtonText}>Turn on</Text>
          </Pressable>
        )}
        {permissionStatus === "denied" && (
          <Pressable
            accessibilityRole="button"
            onPress={() => void openNotificationSettings()}
            style={styles.permissionButton}
          >
            <Text style={styles.permissionButtonText}>Settings</Text>
          </Pressable>
        )}
      </View>

      <View style={styles.segmented}>
        {(["All", "Unread"] as const).map((item) => (
          <Pressable
            key={item}
            accessibilityRole="button"
            onPress={() => setFilter(item)}
            style={[styles.segment, filter === item && styles.segmentActive]}
          >
            <Text
              style={[
                styles.segmentText,
                filter === item && styles.segmentTextActive,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.feed}>
        {visible.map((alert) => (
          <Pressable
            key={alert.id}
            accessibilityRole="button"
            onPress={() => openAlert(alert)}
            style={({ pressed }) => [styles.row, pressed && styles.pressed]}
            disabled={!isInteractive(alert)}
          >
            <View style={styles.rowTop}>
              <View style={styles.rowTitleArea}>
                {alert.readAt === null ? (
                  <View
                    style={[
                      styles.dot,
                      { backgroundColor: typeColors[alert.type] },
                    ]}
                  />
                ) : null}
                <Text
                  style={[
                    styles.timestamp,
                    alert.readAt !== null && styles.muted,
                  ]}
                >
                  {formatTimestamp(alert.createdAt)}
                </Text>
              </View>
              {alert.readAt === null ? (
                <Text style={styles.unreadMark}>•</Text>
              ) : null}
            </View>
            <Text style={styles.title}>{alert.title}</Text>
            {alert.body ? (
              <Text style={styles.detail}>{alert.body}</Text>
            ) : null}
          </Pressable>
        ))}
      </ScrollView>
      <BottomTabs active="Alerts" />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#0F1D1F" },
  permissionCard: {
    backgroundColor: "#19292C",
    borderRadius: 12,
    marginHorizontal: 16,
    marginTop: 8,
    padding: 16,
    marginBottom: 12,
  },
  permissionTitle: {
    color: "#E7EEEB",
    fontSize: 15,
    fontWeight: "700",
  },
  permissionDetail: {
    color: "#B9C7C3",
    fontSize: 13,
    lineHeight: 18,
    marginTop: 4,
  },
  permissionButton: {
    backgroundColor: "#FFB35C",
    borderRadius: 8,
    marginTop: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  permissionButtonText: {
    color: "#0F1D1F",
    fontWeight: "700",
    textAlign: "center",
  },
  segmented: {
    backgroundColor: "#19292C",
    borderRadius: 12,
    flexDirection: "row",
    marginHorizontal: 16,
    marginBottom: 12,
    marginTop: 8,
    padding: 4,
  },
  segment: {
    alignItems: "center",
    flex: 1,
    height: 38,
    justifyContent: "center",
    borderRadius: 8,
  },
  segmentActive: { backgroundColor: "#EAF0F2" },
  segmentText: { color: "#AFC0BD", fontWeight: "700" },
  segmentTextActive: { color: "#1A2426" },
  feed: { paddingHorizontal: 16, paddingBottom: 18 },
  row: {
    backgroundColor: "#19292C",
    borderColor: "#2A3638",
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  pressed: { opacity: 0.75 },
  rowTop: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  rowTitleArea: { alignItems: "center", flexDirection: "row" },
  dot: { borderRadius: 4, height: 8, marginRight: 7, width: 8 },
  timestamp: { color: "#AFC0BD", fontSize: 11 },
  muted: { color: "#7E8D8A" },
  unreadMark: { color: "#AFC0BD", fontSize: 18 },
  title: {
    color: "#E7EEEB",
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 18,
    marginTop: 7,
  },
  detail: { color: "#B9C7C3", fontSize: 13, lineHeight: 18, marginTop: 3 },
});
