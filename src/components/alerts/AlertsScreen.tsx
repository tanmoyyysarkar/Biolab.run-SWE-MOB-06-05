import { BottomTabs } from "@/components/mobile/MobileChrome";
import { markAlertRead } from "@/data/fetch";
import type { AlertPayload, AlertType } from "@/data/types";
import { getAlertDestination } from "@/navigation/alertDestination";
import { useMockRunScenario } from "@/notifications/MockRunScenario";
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
  const [readFilter, setReadFilter] = useState<"All" | "Unread">("All");
  const [typeFilter, setTypeFilter] = useState<"All" | AlertType>("All");
  const { permissionStatus, enableNotifications, openNotificationSettings } =
    useMockRunScenario();

  const visible = alerts.filter((alert) => {
    const matchesRead = readFilter === "All" || alert.readAt === null;
    const matchesType = typeFilter === "All" || alert.type === typeFilter;

    return matchesRead && matchesType;
  });

  const formatTimestamp = (createdAt: string) =>
    new Date(createdAt).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const openAlert = (alert: AlertPayload) => {
    markAlertRead(alert.id);

    const url = getAlertDestination(alert.type, alert.targetId);
    if (url) router.push(url as Href);
  };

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
            onPress={() => setReadFilter(item)}
            style={[
              styles.segment,
              readFilter === item && styles.segmentActive,
            ]}
          >
            <Text
              style={[
                styles.segmentText,
                readFilter === item && styles.segmentTextActive,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.segmented}>
        {(["All", "loads", "runs", "samples", "credits"] as const).map(
          (item) => (
            <Pressable
              key={item}
              accessibilityRole="button"
              onPress={() => setTypeFilter(item)}
              style={[
                styles.segment,
                typeFilter === item && styles.segmentActive,
              ]}
            >
              <Text
                style={[
                  styles.segmentText,
                  typeFilter === item && styles.segmentTextActive,
                ]}
              >
                {item === "All"
                  ? "All Types"
                  : item.charAt(0).toUpperCase() + item.slice(1)}
              </Text>
            </Pressable>
          ),
        )}
      </View>

      <ScrollView contentContainerStyle={styles.feed}>
        {visible.map((alert) => (
          <Pressable
            key={alert.id}
            accessibilityRole="button"
            onPress={() => openAlert(alert)}
            style={({ pressed }) => [styles.row, pressed && styles.pressed]}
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
