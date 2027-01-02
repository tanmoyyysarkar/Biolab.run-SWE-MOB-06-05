import { fetchLoadById } from "@/data/fetch";
import * as MockBackend from "@/data/mockBackend";
import { fetchMockAlerts } from "@/data/mockBackend";
import { getAlertDestination } from "@/navigation/alertDestination";
import { mockRunAlert } from "@/notifications/mockRunAlert";
import {
    MockRunScenarioProvider,
    useMockRunScenario,
} from "@/notifications/MockRunScenario";
import { mockSequencingAlert } from "@/notifications/mockSequencingAlert";
import { afterEach, expect, jest, test } from "@jest/globals";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    act,
    fireEvent,
    render,
    screen,
    waitFor,
} from "@testing-library/react-native";
import * as Notifications from "expo-notifications";
import { AppState, Pressable, Text } from "react-native";

jest.mock("expo-notifications", () => ({
  AndroidImportance: { HIGH: 4 },
  PermissionStatus: {
    DENIED: "denied",
    GRANTED: "granted",
    UNDETERMINED: "undetermined",
  },
  getPermissionsAsync: async () => ({}),
  requestPermissionsAsync: async () => ({}),
  scheduleNotificationAsync: async () => "notification-id",
  setNotificationChannelAsync: async () => null,
  setNotificationHandler: () => undefined,
}));
jest.mock("@react-native-async-storage/async-storage", () => ({
  __esModule: true,
  default: {
    getItem: async () => null,
    setItem: async () => undefined,
    multiSet: async () => undefined,
  },
}));
jest.mock("@expo/ui", () => {
  const React = require("react");
  const { Pressable, Text, View } = require("react-native");
  return {
    BottomSheet: ({ isPresented, children }: any) =>
      isPresented ? React.createElement(View, null, children) : null,
    Button: ({ label, onPress }: any) =>
      React.createElement(
        Pressable,
        { accessibilityRole: "button", onPress },
        React.createElement(Text, null, label),
      ),
    Column: ({ children }: any) => React.createElement(View, null, children),
    Text,
  };
});

function PermissionStatusLabel() {
  const {
    permissionStatus,
    showNotificationOffIndicator,
    notificationPromptDialogVisible,
    acknowledgeNotificationIndicator,
  } = useMockRunScenario();

  return (
    <>
      <Text>{`${permissionStatus}:${showNotificationOffIndicator}`}</Text>
      <Text>{`dialog:${notificationPromptDialogVisible}`}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={acknowledgeNotificationIndicator}
      >
        <Text>Dismiss notification indicator</Text>
      </Pressable>
    </>
  );
}

afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

const undeterminedPermission = {
  canAskAgain: true,
  expires: "never",
  granted: false,
  status: Notifications.PermissionStatus.UNDETERMINED,
} as Notifications.NotificationPermissionsStatus;

const deniedPermission = {
  canAskAgain: false,
  expires: "never",
  granted: false,
  status: Notifications.PermissionStatus.DENIED,
} as Notifications.NotificationPermissionsStatus;

const grantedPermission = {
  canAskAgain: true,
  expires: "never",
  granted: true,
  status: Notifications.PermissionStatus.GRANTED,
} as Notifications.NotificationPermissionsStatus;

test("publishes the in-app run alert when first-launch notification permission is denied", async () => {
  jest.useFakeTimers();
  const getPermissionsAsync = jest.spyOn(Notifications, "getPermissionsAsync");
  const requestPermissionsAsync = jest.spyOn(
    Notifications,
    "requestPermissionsAsync",
  );
  const scheduleNotificationAsync = jest.spyOn(
    Notifications,
    "scheduleNotificationAsync",
  );

  getPermissionsAsync
    .mockResolvedValueOnce(undeterminedPermission)
    .mockResolvedValue(deniedPermission);
  requestPermissionsAsync.mockResolvedValue(deniedPermission);

  await render(
    <MockRunScenarioProvider>
      <PermissionStatusLabel />
    </MockRunScenarioProvider>,
  );

  await waitFor(() => {
    expect(screen.getByText("dialog:true")).toBeTruthy();
  });

  await fireEvent.press(screen.getByRole("button", { name: "Allow" }));

  await waitFor(() => {
    expect(screen.getByText("denied:true")).toBeTruthy();
  });

  await act(async () => {
    await jest.advanceTimersByTimeAsync(10_000);
  });

  const alerts = await fetchMockAlerts();
  const publishedAlert = alerts.find((alert) => alert.id === mockRunAlert.id);

  expect(publishedAlert).toMatchObject({
    title: "R-0139 (Somatic tumour-only) failed: 1 sample needs review.",
    body: "The affected sample stopped at Mark duplicates.",
  });
  expect(scheduleNotificationAsync).not.toHaveBeenCalled();
  expect(requestPermissionsAsync).toHaveBeenCalledTimes(1);
});

test("schedules a system notification when permission is already granted", async () => {
  jest.useFakeTimers();
  const getPermissionsAsync = jest.spyOn(Notifications, "getPermissionsAsync");
  const scheduleNotificationAsync = jest.spyOn(
    Notifications,
    "scheduleNotificationAsync",
  );
  getPermissionsAsync.mockResolvedValue(grantedPermission);

  await render(
    <MockRunScenarioProvider>
      <PermissionStatusLabel />
    </MockRunScenarioProvider>,
  );

  await act(async () => {
    await jest.advanceTimersByTimeAsync(1);
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
  });
  expect(screen.getByText("granted:false")).toBeTruthy();

  await act(async () => {
    await jest.advanceTimersByTimeAsync(10_000);
  });

  expect(scheduleNotificationAsync).toHaveBeenCalledWith({
    content: {
      title: mockRunAlert.title,
      body: mockRunAlert.body,
      data: {
        alertId: mockRunAlert.id,
        type: mockRunAlert.type,
        targetId: mockRunAlert.targetId,
      },
    },
    trigger: null,
  });
});

test("publishes and notifies a completed sequencing load after five seconds", async () => {
  jest.useFakeTimers();
  const publishMockSequencingCompletion = jest.spyOn(
    MockBackend,
    "publishMockSequencingCompletion",
  );
  const scheduleNotificationAsync = jest.spyOn(
    Notifications,
    "scheduleNotificationAsync",
  );
  jest
    .spyOn(Notifications, "getPermissionsAsync")
    .mockResolvedValue(grantedPermission);

  await render(
    <MockRunScenarioProvider>
      <PermissionStatusLabel />
    </MockRunScenarioProvider>,
  );

  await act(async () => {
    await jest.advanceTimersByTimeAsync(4_999);
  });
  expect(publishMockSequencingCompletion).not.toHaveBeenCalled();

  await act(async () => {
    await jest.advanceTimersByTimeAsync(1);
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
  });

  expect(publishMockSequencingCompletion).toHaveBeenCalledTimes(1);
  await expect(fetchMockAlerts()).resolves.toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        id: mockSequencingAlert.id,
        type: "loads",
        severity: "success",
        targetId: "SR-0007",
      }),
    ]),
  );
  expect(
    getAlertDestination(mockSequencingAlert.type, mockSequencingAlert.targetId),
  ).toBe("/loads/SR-0007");
  await expect(fetchLoadById("SR-0007")).resolves.toMatchObject({
    id: "SR-0007",
    status: "Complete",
    totalSamples: 24,
    loaded: 24,
  });
  expect(scheduleNotificationAsync).toHaveBeenCalledWith({
    content: {
      title: mockSequencingAlert.title,
      body: mockSequencingAlert.body,
      data: {
        alertId: mockSequencingAlert.id,
        type: mockSequencingAlert.type,
        targetId: mockSequencingAlert.targetId,
      },
    },
    trigger: null,
  });
});

test("dismissing the notification-off indicator leaves permission denied", async () => {
  jest.useFakeTimers();
  jest
    .spyOn(Notifications, "getPermissionsAsync")
    .mockResolvedValue(deniedPermission);

  await render(
    <MockRunScenarioProvider>
      <PermissionStatusLabel />
    </MockRunScenarioProvider>,
  );

  await act(async () => {
    await jest.advanceTimersByTimeAsync(1);
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
  });
  expect(screen.getByText("denied:true")).toBeTruthy();

  await fireEvent.press(
    screen.getByRole("button", { name: "Dismiss notification indicator" }),
  );

  expect(screen.getByText("denied:false")).toBeTruthy();
});

test("refreshes notification permission when the app becomes active", async () => {
  jest.useFakeTimers();
  let onAppStateChange:
    | ((state: "active" | "background" | "inactive") => void)
    | undefined;
  const addEventListener = jest
    .spyOn(AppState, "addEventListener")
    .mockImplementation((_event, listener) => {
      onAppStateChange = listener;
      return { remove: jest.fn() };
    });
  jest
    .spyOn(Notifications, "getPermissionsAsync")
    .mockResolvedValueOnce(deniedPermission)
    .mockResolvedValue(grantedPermission);

  await render(
    <MockRunScenarioProvider>
      <PermissionStatusLabel />
    </MockRunScenarioProvider>,
  );

  await act(async () => {
    await jest.advanceTimersByTimeAsync(1);
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
  });
  expect(screen.getByText("denied:true")).toBeTruthy();
  expect(addEventListener).toHaveBeenCalledWith("change", expect.any(Function));

  await act(async () => {
    onAppStateChange?.("active");
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
  });

  expect(screen.getByText("granted:false")).toBeTruthy();
});

test("cancels the delayed failure alert when the provider unmounts", async () => {
  jest.useFakeTimers();
  const publishMockRunFailure = jest.spyOn(
    MockBackend,
    "publishMockRunFailure",
  );
  const publishMockSequencingCompletion = jest.spyOn(
    MockBackend,
    "publishMockSequencingCompletion",
  );
  const scheduleNotificationAsync = jest.spyOn(
    Notifications,
    "scheduleNotificationAsync",
  );
  jest
    .spyOn(Notifications, "getPermissionsAsync")
    .mockResolvedValue(grantedPermission);

  const { unmount } = await render(
    <MockRunScenarioProvider>
      <PermissionStatusLabel />
    </MockRunScenarioProvider>,
  );

  await act(async () => {
    await jest.advanceTimersByTimeAsync(1);
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
  });
  expect(screen.getByText("granted:false")).toBeTruthy();
  await unmount();

  await act(async () => {
    await jest.advanceTimersByTimeAsync(10_000);
  });

  expect(publishMockRunFailure).not.toHaveBeenCalled();
  expect(publishMockSequencingCompletion).not.toHaveBeenCalled();
  expect(scheduleNotificationAsync).not.toHaveBeenCalled();
});

test("persists never ask again and closes the prompt", async () => {
  jest.useFakeTimers();
  jest
    .spyOn(Notifications, "getPermissionsAsync")
    .mockResolvedValue(undeterminedPermission);
  const multiSet = jest.spyOn(AsyncStorage, "multiSet");

  await render(
    <MockRunScenarioProvider>
      <PermissionStatusLabel />
    </MockRunScenarioProvider>,
  );

  await waitFor(() => {
    expect(screen.getByText("dialog:true")).toBeTruthy();
  });

  await fireEvent.press(
    screen.getByRole("button", { name: "Never ask again" }),
  );

  await waitFor(() => {
    expect(screen.getByText("dialog:false")).toBeTruthy();
  });

  expect(multiSet).toHaveBeenCalledWith([
    ["notificationPermissionPromptAttempted", "true"],
    ["notificationPermissionNeverAskAgain", "true"],
  ]);
});
