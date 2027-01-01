import { DarkTheme, LightTheme } from "@/theme/tokens";
import { Tabs, useSegments } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const segments = useSegments();
  const isLoadsTab = (segments as string[]).includes("loads");
  const tabColors = isLoadsTab
    ? {
        activeTint: LightTheme.text,
        inactiveTint: LightTheme.textSecondary,
        activeBackground: LightTheme.tabActiveBg,
        background: LightTheme.tabBg,
        border: LightTheme.tabBorder,
      }
    : {
        activeTint: DarkTheme.accent,
        inactiveTint: DarkTheme.textMuted,
        activeBackground: DarkTheme.tabActiveBg,
        background: DarkTheme.tabBg,
        border: DarkTheme.tabBorder,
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
          height: 62 + insets.bottom,
          paddingBottom: Math.max(insets.bottom, 6),
          paddingHorizontal: 10,
          paddingTop: 6,
        },
        tabBarItemStyle: {
          borderRadius: 999,
          marginHorizontal: 4,
          overflow: "hidden",
        },
        tabBarLabelStyle: {
          fontSize: 11.5,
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
              size={20}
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
              size={20}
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
              size={20}
            />
          ),
        }}
      />
    </Tabs>
  );
}
