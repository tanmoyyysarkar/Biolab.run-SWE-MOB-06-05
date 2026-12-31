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

const MOCK_RUN_ID = "R-0139";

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
  const [scenarioActive, setScenarioActive] = useState(false);
  const scenarioTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scheduled = useRef(false);

  const scheduleFailureNotification = async () => {
    if (scheduled.current) return;

    const permissions = await Notifications.getPermissionsAsync();
    if (!permissions.granted) return;

    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Run needs attention",
          body: "A test failed. Open BioLab.run to review the run.",
          data: { url: `/runs/${MOCK_RUN_ID}` },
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
        await scheduleFailureNotification();
      } else if (result.status === Notifications.PermissionStatus.DENIED) {
        setPermissionStatus("denied");
      } else {
        setPermissionStatus("undetermined");
      }
    };

    void refreshPermission();

    scenarioTimer.current = setTimeout(() => {
      if (mounted) setScenarioActive(true);
    }, 10_000);

    return () => {
      mounted = false;
      if (scenarioTimer.current) clearTimeout(scenarioTimer.current);
    };
  }, []);

  const enableNotifications = async () => {
    const result = await Notifications.requestPermissionsAsync();
    if (result.granted) {
      setPermissionStatus("granted");
      await scheduleFailureNotification();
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

export function useMockRunScenario() {
  const context = useContext(MockScenarioContext);
  if (!context)
    throw new Error(
      "useMockRunScenario must be used inside MockRunScenarioProvider",
    );
  return context;
}
