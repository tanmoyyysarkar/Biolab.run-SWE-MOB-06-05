import { getAlertDestination } from "@/navigation/alertDestination";
import {
  MockRunScenarioProvider,
  useMockRunScenario,
} from "@/notifications/MockRunScenario";
import * as Notifications from "expo-notifications";
import {
  DefaultTheme,
  router,
  Stack,
  ThemeProvider,
  useSegments,
  type Href,
} from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";
import { useEffect, useRef } from "react";
import { Pressable, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

function SettingsHeaderButton() {
  const { showNotificationOffIndicator } = useMockRunScenario();
  const segments = useSegments();
  const isLoadsTab = (segments as string[]).includes("loads");

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Open settings"
      onPress={() => router.push("/settings")}
      style={{ paddingHorizontal: 8, paddingVertical: 6 }}
    >
      <View>
        <SymbolView
          name={{ ios: "gearshape", android: "settings", web: "settings" }}
          tintColor={isLoadsTab ? "#26383C" : "#E7EEEB"}
          size={22}
        />
        {showNotificationOffIndicator ? (
          <View
            style={{
              position: "absolute",
              right: -2,
              top: -2,
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: "#FF8178",
              borderWidth: 1,
              borderColor: isLoadsTab ? "#DDE7EA" : "#0F1D1F",
            }}
          />
        ) : null}
      </View>
    </Pressable>
  );
}

const AppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "#0F1D1F",
  },
};

export default function RootLayout() {
  const lastNotificationResponse = Notifications.useLastNotificationResponse();
  const routedResponseId = useRef<string | null>(null);

  useEffect(() => {
    if (!lastNotificationResponse) return;

    const responseId = lastNotificationResponse.notification.request.identifier;
    const data = lastNotificationResponse.notification.request.content.data;
    const url = getAlertDestination(data?.type, data?.targetId);

    if (url && routedResponseId.current !== responseId) {
      routedResponseId.current = responseId;
      router.replace(url as Href);
    }
  }, [lastNotificationResponse]);

  return (
    <SafeAreaProvider>
      <MockRunScenarioProvider>
        <ThemeProvider value={AppTheme}>
          <StatusBar style="light" />
          <Stack
            screenOptions={{
              headerBackTitle: "Back",
              headerTitleAlign: "center",
              headerShadowVisible: false,
              headerStyle: {
                backgroundColor: AppTheme.colors.background,
              },
              headerTintColor: "white",
            }}
          >
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen
              name="runs/[runId]"
              options={{
                title: "Run",
              }}
            />
            <Stack.Screen
              name="loads/[loadId]"
              options={{
                title: "Load",
                headerStyle: { backgroundColor: "#DDE7EA" },
                headerTintColor: "#26383C",
              }}
            />
            <Stack.Screen
              name="samples/[sampleId]"
              options={{
                title: "Sample",
              }}
            />
            <Stack.Screen name="settings" options={{ title: "Settings" }} />
            <Stack.Screen
              name="(tabs)"
              options={{
                title: "BioLab",
                headerRight: () => <SettingsHeaderButton />,
              }}
            />
          </Stack>
        </ThemeProvider>
      </MockRunScenarioProvider>
    </SafeAreaProvider>
  );
}
