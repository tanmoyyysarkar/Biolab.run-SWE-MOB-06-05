import { DarkTheme, LightTheme, Motion, Radii } from "@/theme/tokens";
import { useEffect } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

export type ProgressSegment = {
  value: number;
  color: string;
};

type SegmentedProgressBarProps = {
  segments: ProgressSegment[];
  total: number;
  height?: number;
  trackColor?: string;
  style?: StyleProp<ViewStyle>;
};

export function SegmentedProgressBar({
  segments,
  total,
  height = 5,
  trackColor = DarkTheme.waitingBg,
  style,
}: SegmentedProgressBarProps) {
  const safeTotal = Math.max(total, 1);
  const used = segments.reduce((sum, seg) => sum + Math.max(0, seg.value), 0);
  const remaining = Math.max(0, safeTotal - used);

  return (
    <View
      style={[
        styles.track,
        { height, backgroundColor: trackColor, borderRadius: Radii.pill },
        style,
      ]}
    >
      {segments.map((segment, index) =>
        segment.value > 0 ? (
          <View
            key={index}
            style={{
              flex: segment.value,
              height,
              backgroundColor: segment.color,
            }}
          />
        ) : null,
      )}
      {remaining > 0 ? <View style={{ flex: remaining }} /> : null}
    </View>
  );
}

type SingleProgressBarProps = {
  progress: number; // 0 to 1
  height?: number;
  color?: string;
  trackColor?: string;
  style?: StyleProp<ViewStyle>;
};

export function SingleProgressBar({
  progress,
  height = 6,
  color = LightTheme.accent,
  trackColor = LightTheme.track,
  style,
}: SingleProgressBarProps) {
  const clamped = Math.max(0, Math.min(1, progress));
  const reducedMotion = useReducedMotion();
  const widthPct = useSharedValue(reducedMotion ? clamped : 0);

  useEffect(() => {
    if (reducedMotion) {
      widthPct.value = clamped;
      return;
    }
    widthPct.value = withTiming(clamped, {
      duration: Motion.progress,
      easing: Motion.easeOut,
    });
  }, [clamped, reducedMotion, widthPct]);

  const fillStyle = useAnimatedStyle(() => ({
    width: `${Math.round(widthPct.value * 1000) / 10}%`,
  }));

  return (
    <View
      style={[
        styles.track,
        { height, backgroundColor: trackColor, borderRadius: Radii.pill },
        style,
      ]}
    >
      <Animated.View
        style={[
          { height, backgroundColor: color, borderRadius: Radii.pill },
          fillStyle,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: "row",
    overflow: "hidden",
    width: "100%",
  },
});
