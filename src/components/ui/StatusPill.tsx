import { DarkTheme, LightTheme, Motion, Radii } from "@/theme/tokens";
import { useEffect } from "react";
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { AppIcon, type AppIconName } from "./AppIcon";

export type StatusTone =
  | "done"
  | "running"
  | "waiting"
  | "warning"
  | "failed"
  | "info";

type StatusPillProps = {
  label: string;
  tone: StatusTone;
  theme?: "dark" | "light";
  compact?: boolean;
  pulse?: boolean;
  icon?: AppIconName;
  style?: StyleProp<ViewStyle>;
};

const DEFAULT_ICONS: Record<StatusTone, AppIconName> = {
  done: "done",
  running: "running",
  waiting: "waiting",
  warning: "warning",
  failed: "failed",
  info: "info",
};

function getDarkColors(tone: StatusTone) {
  switch (tone) {
    case "done":
      return {
        bg: DarkTheme.doneBg,
        border: DarkTheme.doneBorder,
        fg: DarkTheme.done,
      };
    case "running":
      return {
        bg: DarkTheme.runningBg,
        border: DarkTheme.runningBorder,
        fg: DarkTheme.running,
      };
    case "warning":
      return {
        bg: DarkTheme.warningBg,
        border: DarkTheme.warningBorder,
        fg: DarkTheme.warning,
      };
    case "failed":
      return {
        bg: DarkTheme.failedBg,
        border: DarkTheme.failedBorder,
        fg: DarkTheme.failed,
      };
    case "info":
      return {
        bg: DarkTheme.accentBg,
        border: DarkTheme.accentBorder,
        fg: DarkTheme.accent,
      };
    case "waiting":
    default:
      return {
        bg: DarkTheme.waitingBg,
        border: DarkTheme.waitingBorder,
        fg: DarkTheme.waiting,
      };
  }
}

function getLightColors(tone: StatusTone) {
  switch (tone) {
    case "done":
      return {
        bg: LightTheme.doneBg,
        border: LightTheme.doneBorder,
        fg: LightTheme.done,
      };
    case "failed":
    case "warning":
      return {
        bg: LightTheme.failedBg,
        border: LightTheme.failedBorder,
        fg: LightTheme.failed,
      };
    case "running":
    case "info":
      return {
        bg: LightTheme.accentBg,
        border: LightTheme.accentBorder,
        fg: LightTheme.accent,
      };
    case "waiting":
    default:
      return {
        bg: LightTheme.track,
        border: LightTheme.border,
        fg: LightTheme.textSecondary,
      };
  }
}

export function StatusPill({
  label,
  tone,
  theme = "dark",
  compact = false,
  pulse = false,
  icon,
  style,
}: StatusPillProps) {
  const reducedMotion = useReducedMotion();
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (pulse && !reducedMotion) {
      opacity.value = withRepeat(
        withTiming(0.55, { duration: Motion.pulse / 2, easing: Motion.easeOut }),
        -1,
        true,
      );
      return () => {
        cancelAnimation(opacity);
        opacity.value = 1;
      };
    }
    opacity.value = 1;
    return undefined;
  }, [opacity, pulse, reducedMotion]);

  const pulseStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const colors = theme === "light" ? getLightColors(tone) : getDarkColors(tone);
  const iconName = icon ?? DEFAULT_ICONS[tone];

  return (
    <View
      style={[
        styles.pill,
        compact ? styles.compact : styles.regular,
        { backgroundColor: colors.bg, borderColor: colors.border },
        style,
      ]}
    >
      <Animated.View style={pulse ? pulseStyle : undefined}>
        <AppIcon
          name={iconName}
          color={colors.fg}
          size={compact ? 11 : 13}
        />
      </Animated.View>
      <Text
        style={[
          styles.label,
          compact ? styles.labelCompact : styles.labelRegular,
          { color: colors.fg },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignSelf: "flex-start",
    alignItems: "center",
    borderRadius: Radii.pill,
    borderWidth: 1,
    flexDirection: "row",
  },
  regular: {
    gap: 6,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  compact: {
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  label: {
    fontWeight: "600",
    letterSpacing: 0.1,
  },
  labelRegular: {
    fontSize: 12.5,
  },
  labelCompact: {
    fontSize: 11,
  },
});
