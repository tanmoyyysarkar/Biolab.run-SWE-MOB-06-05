import {
    publishMockRunFailure,
    publishMockSequencingCompletion,
} from "@/data/mockBackend";
import type { AlertPayload } from "@/data/types";
import { BottomSheet, Button, Column, Text } from "@expo/ui";
import AsyncStorage from "@react-native-async-storage/async-storage";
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
  notificationPermissionCanAskAgain: boolean;
  notificationPromptDialogVisible: boolean;
  showNotificationOffIndicator: boolean;
  enableNotifications: () => Promise<void>;
  openNotificationSettings: () => Promise<void>;
  acknowledgeNotificationIndicator: () => void;
  allowNotificationPrompt: () => Promise<void>;
  denyNotificationPrompt: () => Promise<void>;
  neverAskNotificationPrompt: () => Promise<void>;
};

const PROMPT_ATTEMPTED_KEY = "notificationPermissionPromptAttempted";
const NEVER_ASK_KEY = "notificationPermissionNeverAskAgain";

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
  const [
    notificationPermissionCanAskAgain,
    setNotificationPermissionCanAskAgain,
  ] = useState(true);
  const [notificationPromptDialogVisible, setNotificationPromptDialogVisible] =
    useState(false);
  const [showNotificationOffIndicator, setShowNotificationOffIndicator] =
    useState(false);
  const hasPromptDialogOpenedOnLaunch = useRef(false);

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
    setNotificationPermissionCanAskAgain(result.canAskAgain);
    setShowNotificationOffIndicator(showIndicator);
  };

  const openNotificationSettings = async () => {
    await Linking.openSettings();
  };

  const requestNotifications = async () => {
    await AsyncStorage.setItem(PROMPT_ATTEMPTED_KEY, "true");
    setNotificationPromptDialogVisible(false);

    if (notificationPermissionCanAskAgain) {
      const result = await Notifications.requestPermissionsAsync();
      applyPermissionResult(result);
    } else {
      await openNotificationSettings();
    }
  };

  const enableNotifications = async () => {
    if (notificationPermissionCanAskAgain) {
      await requestNotifications();
    } else {
      await openNotificationSettings();
    }
  };

  const allowNotificationPrompt = async () => {
    await requestNotifications();
  };

  const denyNotificationPrompt = async () => {
    await AsyncStorage.setItem(PROMPT_ATTEMPTED_KEY, "true");
    setNotificationPromptDialogVisible(false);
  };

  const neverAskNotificationPrompt = async () => {
    await AsyncStorage.multiSet([
      [PROMPT_ATTEMPTED_KEY, "true"],
      [NEVER_ASK_KEY, "true"],
    ]);
    setNotificationPromptDialogVisible(false);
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

      const [result, promptAttempted, neverAskAgain] = await Promise.all([
        Notifications.getPermissionsAsync(),
        AsyncStorage.getItem(PROMPT_ATTEMPTED_KEY),
        AsyncStorage.getItem(NEVER_ASK_KEY),
      ]);
      if (!mounted) return;

      applyPermissionResult(result);

      const shouldPresentPrompt =
        !result.granted &&
        promptAttempted !== "true" &&
        neverAskAgain !== "true" &&
        result.canAskAgain &&
        !hasPromptDialogOpenedOnLaunch.current;

      if (shouldPresentPrompt) {
        hasPromptDialogOpenedOnLaunch.current = true;
        setNotificationPromptDialogVisible(true);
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
        notificationPermissionCanAskAgain,
        notificationPromptDialogVisible,
        showNotificationOffIndicator,
        enableNotifications,
        openNotificationSettings,
        acknowledgeNotificationIndicator,
        allowNotificationPrompt,
        denyNotificationPrompt,
        neverAskNotificationPrompt,
      }}
    >
      {children}
      <BottomSheet
        isPresented={notificationPromptDialogVisible}
        onDismiss={() => void denyNotificationPrompt()}
        showDragIndicator
        snapPoints={["half"]}
      >
        <Column spacing={12}>
          <Text
            textStyle={{ color: "#E7EEEB", fontSize: 20, fontWeight: "700" }}
          >
            Enable notifications?
          </Text>
          <Text textStyle={{ color: "#A9BABB", fontSize: 14 }}>
            Get alerts when a lab run fails or a sequencing load completes.
          </Text>
          <Column spacing={8}>
            <Button
              label={
                notificationPermissionCanAskAgain ? "Allow" : "Open Settings"
              }
              variant="filled"
              onPress={() => void allowNotificationPrompt()}
            />
            <Button
              label="Deny"
              variant="outlined"
              onPress={() => void denyNotificationPrompt()}
            />
            <Button
              label="Never ask again"
              variant="text"
              onPress={() => void neverAskNotificationPrompt()}
            />
          </Column>
        </Column>
      </BottomSheet>
    </MockScenarioContext.Provider>
  );
}

export function useMockRunScenario() {
  const context = useContext(MockScenarioContext);
  if (!context)
    throw new Error("The notification settings context isn't available here.");
  return context;
}
