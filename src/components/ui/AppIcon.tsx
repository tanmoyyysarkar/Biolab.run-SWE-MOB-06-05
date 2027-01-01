import { SymbolView, type SymbolViewProps } from "expo-symbols";
import type { StyleProp, ViewStyle } from "react-native";

export type AppIconName =
  | "done"
  | "running"
  | "waiting"
  | "failed"
  | "warning"
  | "runs"
  | "loads"
  | "samples"
  | "credits"
  | "chevronRight"
  | "clock"
  | "calendar"
  | "sequencer"
  | "bell"
  | "bellOff"
  | "settings"
  | "info";

const ICON_MAP: Record<AppIconName, SymbolViewProps["name"]> = {
  done: {
    ios: "checkmark.circle.fill",
    android: "check_circle",
    web: "check_circle",
  },
  running: {
    ios: "circle.lefthalf.filled",
    android: "timelapse",
    web: "timelapse",
  },
  waiting: {
    ios: "circle",
    android: "radio_button_unchecked",
    web: "radio_button_unchecked",
  },
  failed: {
    ios: "xmark.circle.fill",
    android: "cancel",
    web: "cancel",
  },
  warning: {
    ios: "exclamationmark.triangle.fill",
    android: "warning",
    web: "warning",
  },
  runs: {
    ios: "waveform",
    android: "science",
    web: "science",
  },
  loads: {
    ios: "tray.full",
    android: "inventory_2",
    web: "inventory_2",
  },
  samples: {
    ios: "testtube.2",
    android: "biotech",
    web: "biotech",
  },
  credits: {
    ios: "creditcard",
    android: "payments",
    web: "payments",
  },
  chevronRight: {
    ios: "chevron.right",
    android: "chevron_right",
    web: "chevron_right",
  },
  clock: {
    ios: "clock",
    android: "schedule",
    web: "schedule",
  },
  calendar: {
    ios: "calendar",
    android: "calendar_today",
    web: "calendar_today",
  },
  sequencer: {
    ios: "cpu",
    android: "memory",
    web: "memory",
  },
  bell: {
    ios: "bell.fill",
    android: "notifications",
    web: "notifications",
  },
  bellOff: {
    ios: "bell.slash.fill",
    android: "notifications_off",
    web: "notifications_off",
  },
  settings: {
    ios: "gearshape",
    android: "settings",
    web: "settings",
  },
  info: {
    ios: "info.circle",
    android: "info",
    web: "info",
  },
};

type AppIconProps = {
  name: AppIconName;
  color: string;
  size?: number;
  style?: StyleProp<ViewStyle>;
};

export function AppIcon({ name, color, size = 16, style }: AppIconProps) {
  return (
    <SymbolView
      name={ICON_MAP[name]}
      tintColor={color}
      size={size}
      style={style}
    />
  );
}
