import { firstLoad } from "@/data/loads";
import { firstRun } from "@/data/runs";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

const bottomTabs = ["Runs", "Loads", "Alerts"] as const;

export function BottomTabs({
  active = "Alerts",
}: {
  active?: (typeof bottomTabs)[number];
}) {
  const destination = (tab: (typeof bottomTabs)[number]) => {
    if (tab === active) {
      return;
    }

    if (tab === "Runs") {
      router.push(`/runs/${firstRun.id}`);
    } else if (tab === "Loads") {
      router.push(`/loads/${firstLoad.id}`);
    } else {
      router.push("/");
    }
  };

  return (
    <View style={styles.bottomTabs}>
      {bottomTabs.map((tab) => (
        <Pressable
          key={tab}
          accessibilityRole="tab"
          accessibilityState={{ selected: tab === active }}
          onPress={() => destination(tab)}
          style={[styles.bottomItem, tab === active && styles.bottomItemActive]}
        >
          <Text
            style={[
              styles.bottomText,
              tab === active && styles.bottomTextActive,
            ]}
          >
            {tab}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bottomTabs: {
    alignItems: "center",
    backgroundColor: "#122126",
    borderTopColor: "#2A383B",
    borderTopWidth: 1,
    flexDirection: "row",
    minHeight: 64,
    paddingHorizontal: 12,
  },
  bottomItem: {
    alignItems: "center",
    borderRadius: 12,
    flex: 1,
    height: 44,
    justifyContent: "center",
  },
  bottomItemActive: {
    backgroundColor: "#1C3034",
  },
  bottomText: { color: "#96A5A2", fontSize: 13, fontWeight: "600" },
  bottomTextActive: { color: "#8FD2DE", fontWeight: "800" },
});
