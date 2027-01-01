import { Tabs, useSegments } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const segments = useSegments();
  const isLoadsTab = (segments as string[]).includes("loads");
  const tabColors = isLoadsTab
    ? {
        activeTint: "#26383C",
        inactiveTint: "#769096",
        activeBackground: "#DDE7EA",
        background: "#F4F7F8",
        border: "#C9D4D6",
      }
    : {
        activeTint: "#8FD2DE",
        inactiveTint: "#96A5A2",
        activeBackground: "#1C3034",
        background: "#122126",
        border: "#2A383B",
      };

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: tabColors.activeTint,
        tabBarInactiveTintColor: tabColors.inactiveTint,
        tabBarActiveBackgroundColor: tabColors.activeBackground,
        tabBarStyle: {
          backgroundColor: tabColors.background,
          borderTopColor: tabColors.border,
          borderTopWidth: 1,
          height: 58 + insets.bottom,
          paddingBottom: insets.bottom,
          paddingTop: 4,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "700",
        },
      }}
    >
      <Tabs.Screen
        name="alerts"
        options={{
          title: "Alerts",
          tabBarIcon: ({ color, focused }) => (
            <SymbolView
              name={{
                ios: focused ? "bell.fill" : "bell",
                android: "notifications",
                web: "notifications",
              }}
              tintColor={color}
              size={22}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="runs"
        options={{
          title: "Runs",
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: "waveform", android: "science", web: "science" }}
              tintColor={color}
              size={22}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="loads"
        options={{
          title: "Loads",
          tabBarIcon: ({ color, focused }) => (
            <SymbolView
              name={{
                ios: focused ? "tray.full.fill" : "tray.full",
                android: "inventory",
                web: "inventory",
              }}
              tintColor={color}
              size={22}
            />
          ),
        }}
      />
    </Tabs>
  );
}
