import { useMockRunScenario } from "@/notifications/MockRunScenario";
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

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Settings</Text>
        <View style={styles.card}>
          <Text style={styles.title}>Push notifications</Text>
          <Text style={styles.detail}>{detail}</Text>

          {permissionStatus === "undetermined" ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => void enableNotifications()}
              style={styles.button}
            >
              <Text style={styles.buttonText}>Turn on</Text>
            </Pressable>
          ) : null}

          {permissionStatus === "denied" ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => void openNotificationSettings()}
              style={styles.button}
            >
              <Text style={styles.buttonText}>Open Settings</Text>
            </Pressable>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#0F1D1F" },
  content: { padding: 16 },
  heading: {
    color: "#F2F6F3",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#19292C",
    borderColor: "#2A3638",
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
  },
  title: { color: "#E7EEEB", fontSize: 16, fontWeight: "700" },
  detail: { color: "#B9C7C3", fontSize: 13, lineHeight: 18, marginTop: 6 },
  button: {
    alignItems: "center",
    backgroundColor: "#FFB35C",
    borderRadius: 8,
    marginTop: 14,
    paddingVertical: 12,
  },
  buttonText: { color: "#0F1D1F", fontWeight: "700" },
});
