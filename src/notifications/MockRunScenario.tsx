import type { AlertPayload } from "@/data/types";
import { mockRunAlert } from "@/notifications/mockRunAlert";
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
  scenarioActive: boolean;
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
  const lastNotificationResponse = Notifications.useLastNotificationResponse();
  const [permissionStatus, setPermissionStatus] =
    useState<NotificationPermissionStatus>("loading");
  const [scenarioActive, setScenarioActive] = useState(false);
  const scheduled = useRef(false);

  useEffect(() => {
    const activateScenario = (data: Record<string, unknown> | undefined) => {
      if (data?.alertId === mockRunAlert.id) setScenarioActive(true);
    };

    const syncPresentedNotifications = async () => {
      try {
        const presented = await Notifications.getPresentedNotificationsAsync();
        if (
          presented.some(
            (notification) =>
              notification.request.content.data?.alertId === mockRunAlert.id,
          )
        ) {
          setScenarioActive(true);
        }
      } catch (error) {
        console.warn("Could not sync presented notifications", error);
      }
    };

    const receivedSubscription = Notifications.addNotificationReceivedListener(
      (notification) => activateScenario(notification.request.content.data),
    );
    const appStateSubscription = AppState.addEventListener(
      "change",
      (state) => {
        if (state === "active") void syncPresentedNotifications();
      },
    );

    void syncPresentedNotifications();

    return () => {
      receivedSubscription.remove();
      appStateSubscription.remove();
    };
  }, []);

  useEffect(() => {
    activateScenarioFromResponse(
      lastNotificationResponse?.notification.request.content.data,
      setScenarioActive,
    );
  }, [lastNotificationResponse]);

  // This generates a failure notification after 10s of opening the app
  const scheduleAlertNotification = async (alert: AlertPayload) => {
    if (scheduled.current) return;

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
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: 10,
        },
      });
      scheduled.current = true;
    } catch (error) {
      console.warn("Could not schedule the mock run notification", error);
    }
  };

  useEffect(() => {
    let mounted = true;

    const refreshPermission = async () => {
      const result = await Notifications.getPermissionsAsync();
      if (!mounted) return;

      if (result.granted) {
        setPermissionStatus("granted");
        await scheduleAlertNotification(mockRunAlert);
      } else if (result.status === Notifications.PermissionStatus.DENIED) {
        setPermissionStatus("denied");
      } else {
        setPermissionStatus("undetermined");
      }
    };

    void refreshPermission();

    return () => {
      mounted = false;
    };
  }, []);

  const enableNotifications = async () => {
    const result = await Notifications.requestPermissionsAsync();
    if (result.granted) {
      setPermissionStatus("granted");
      await scheduleAlertNotification(mockRunAlert);
    } else if (result.status === Notifications.PermissionStatus.DENIED) {
      setPermissionStatus("denied");
    } else {
      setPermissionStatus("undetermined");
    }
  };

  const openNotificationSettings = async () => {
    await Linking.openSettings();
  };

  return (
    <MockScenarioContext.Provider
      value={{
        permissionStatus,
        scenarioActive,
        enableNotifications,
        openNotificationSettings,
      }}
    >
      {children}
    </MockScenarioContext.Provider>
  );
}

function activateScenarioFromResponse(
  data: Record<string, unknown> | undefined,
  setActive: (active: boolean) => void,
) {
  if (data?.alertId === mockRunAlert.id) setActive(true);
}

export function useMockRunScenario() {
  const context = useContext(MockScenarioContext);
  if (!context)
    throw new Error(
      "useMockRunScenario must be used inside MockRunScenarioProvider",
    );
  return context;
}
