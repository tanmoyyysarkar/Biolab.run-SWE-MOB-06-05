import { publishMockRunFailure } from "@/data/mockBackend";
import type { AlertPayload } from "@/data/types";
import * as Linking from "expo-linking";
import * as Notifications from "expo-notifications";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type PropsWithChildren,
} from "react";
import { AppState } from "react-native";

export type NotificationPermissionStatus =
  | "loading"
  | "undetermined"
  | "granted"
  | "denied";

type MockScenarioContextValue = {
  permissionStatus: NotificationPermissionStatus;
  enableNotifications: () => Promise<void>;
  openNotificationSettings: () => Promise<void>;
};

const MockScenarioContext = createContext<MockScenarioContextValue | null>(
  null,
);

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export function MockRunScenarioProvider({ children }: PropsWithChildren) {
  const [permissionStatus, setPermissionStatus] =
    useState<NotificationPermissionStatus>("loading");
  const notificationDelivered = useRef(false);

  const presentMockNotification = async (alert: AlertPayload) => {
    if (notificationDelivered.current) return;

    const permissions = await Notifications.getPermissionsAsync();
    if (!permissions.granted) return;

    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: alert.title,
          body: alert.body || alert.title,
          data: {
            alertId: alert.id,
            type: alert.type,
            ...(alert.targetId ? { targetId: alert.targetId } : {}),
          },
        },
        // A null trigger presents the local notification immediately.
        trigger: null,
      });
      notificationDelivered.current = true;
    } catch (error) {
      console.warn("Could not present the mock run notification", error);
    }
  };

  useEffect(() => {
    const scenarioTimer = setTimeout(() => {
      const alert = publishMockRunFailure();
      void presentMockNotification(alert);
    }, 10_000);

    return () => clearTimeout(scenarioTimer);
  }, []);

  const enableNotifications = async () => {
    const result = await Notifications.requestPermissionsAsync();
    if (result.granted) {
      setPermissionStatus("granted");
    } else if (result.status === Notifications.PermissionStatus.DENIED) {
      setPermissionStatus("denied");
    } else {
      setPermissionStatus("undetermined");
    }
  };

  const openNotificationSettings = async () => {
    await Linking.openSettings();
  };

  useEffect(() => {
    let mounted = true;

    const refreshPermission = async () => {
      const result = await Notifications.getPermissionsAsync();
      if (!mounted) return;

      if (result.granted) {
        setPermissionStatus("granted");
      } else if (result.status === Notifications.PermissionStatus.DENIED) {
        setPermissionStatus("denied");
      } else {
        setPermissionStatus("undetermined");
      }
    };

    void refreshPermission();

    const appStateSubscription = AppState.addEventListener(
      "change",
      (state) => {
        if (state === "active") void refreshPermission();
      },
    );

    return () => {
      mounted = false;
      appStateSubscription.remove();
    };
  }, []);

  return (
    <MockScenarioContext.Provider
      value={{
        permissionStatus,
        enableNotifications,
        openNotificationSettings,
      }}
    >
      {children}
    </MockScenarioContext.Provider>
  );
}

export function useMockRunScenario() {
  const context = useContext(MockScenarioContext);
  if (!context)
    throw new Error(
      "useMockRunScenario must be used inside MockRunScenarioProvider",
    );
  return context;
}
