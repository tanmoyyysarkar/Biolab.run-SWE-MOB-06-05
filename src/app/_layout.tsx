import { getAlertDestination } from "@/navigation/alertDestination";
import { MockRunScenarioProvider } from "@/notifications/MockRunScenario";
import * as Notifications from "expo-notifications";
import {
  DefaultTheme,
  router,
  Stack,
  ThemeProvider,
  type Href,
} from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef } from "react";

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
          <Stack.Screen
            name="index"
            options={{
              title: "Alerts",
            }}
          />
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
        </Stack>
      </ThemeProvider>
    </MockRunScenarioProvider>
  );
}
