import {
  publishMockRunFailure,
  publishMockSequencingCompletion,
} from "@/data/mockBackend";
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
import { AppState, Platform } from "react-native";

export type NotificationPermissionStatus =
  | "loading"
  | "undetermined"
  | "granted"
  | "denied";

type MockScenarioContextValue = {
  permissionStatus: NotificationPermissionStatus;
  showNotificationOffIndicator: boolean;
  enableNotifications: () => Promise<void>;
  openNotificationSettings: () => Promise<void>;
  acknowledgeNotificationIndicator: () => void;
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

const mapPermissionStatus = (
  result: Notifications.NotificationPermissionsStatus,
): { status: NotificationPermissionStatus; showIndicator: boolean } => {
  if (result.granted) {
    return { status: "granted", showIndicator: false };
  }
  if (result.status === Notifications.PermissionStatus.DENIED) {
    return { status: "denied", showIndicator: true };
  }
  return { status: "undetermined", showIndicator: true };
};

export function MockRunScenarioProvider({ children }: PropsWithChildren) {
  const [permissionStatus, setPermissionStatus] =
    useState<NotificationPermissionStatus>("loading");
  const [showNotificationOffIndicator, setShowNotificationOffIndicator] =
    useState(false);
  const hasRequestedOnLaunch = useRef(false);

  const presentMockNotification = async (alert: AlertPayload) => {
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
    } catch (error) {
      console.warn("The run notification couldn't be displayed.", error);
    }
  };

  useEffect(() => {
    const sequencingTimer = setTimeout(() => {
      const alert = publishMockSequencingCompletion();
      void presentMockNotification(alert);
    }, 5_000);
    const failedRunTimer = setTimeout(() => {
      const alert = publishMockRunFailure();
      void presentMockNotification(alert);
    }, 10_000);

    return () => {
      clearTimeout(sequencingTimer);
      clearTimeout(failedRunTimer);
    };
  }, []);

  const applyPermissionResult = (
    result: Notifications.NotificationPermissionsStatus,
  ) => {
    const { status, showIndicator } = mapPermissionStatus(result);
    setPermissionStatus(status);
    setShowNotificationOffIndicator(showIndicator);
  };

  const enableNotifications = async () => {
    const result = await Notifications.requestPermissionsAsync();
    applyPermissionResult(result);
  };

  const openNotificationSettings = async () => {
    await Linking.openSettings();
  };

  const acknowledgeNotificationIndicator = () => {
    setShowNotificationOffIndicator(false);
  };

  useEffect(() => {
    let mounted = true;

    const refreshPermission = async () => {
      if (Platform.OS === "android") {
        await Notifications.setNotificationChannelAsync("default", {
          name: "Run alerts",
          importance: Notifications.AndroidImportance.HIGH,
        });
      }

      let result = await Notifications.getPermissionsAsync();
      if (!mounted) return;

      if (
        !hasRequestedOnLaunch.current &&
        result.status === Notifications.PermissionStatus.UNDETERMINED
      ) {
        hasRequestedOnLaunch.current = true;
        result = await Notifications.requestPermissionsAsync();
        if (!mounted) return;
      }

      applyPermissionResult(result);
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
        showNotificationOffIndicator,
        enableNotifications,
        openNotificationSettings,
        acknowledgeNotificationIndicator,
      }}
    >
      {children}
    </MockScenarioContext.Provider>
  );
}

export function useMockRunScenario() {
  const context = useContext(MockScenarioContext);
  if (!context)
    throw new Error("The notification settings context isn't available here.");
  return context;
}
