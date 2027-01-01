import { SymbolView } from "expo-symbols";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#8FD2DE",
        tabBarInactiveTintColor: "#96A5A2",
        tabBarActiveBackgroundColor: "#1C3034",
        tabBarStyle: {
          backgroundColor: "#122126",
          borderTopColor: "#2A383B",
          borderTopWidth: 1,
          height: 58,
          paddingBottom: 4,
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
