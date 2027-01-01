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
  const denominator = Math.max(safeTotal, used);
  let cursor = 0;

  return (
    <View
      style={[
        styles.track,
        { height, backgroundColor: trackColor, borderRadius: Radii.pill },
        style,
      ]}
    >
      {segments.map((segment, index) => {
        const start = cursor / denominator;
        cursor += Math.max(0, segment.value);

        return (
          <AnimatedSegment
            key={index}
            start={start}
            end={cursor / denominator}
            color={segment.color}
            height={height}
          />
        );
      })}
    </View>
  );
}

function AnimatedSegment({
  start,
  end,
  color,
  height,
}: {
  start: number;
  end: number;
  color: string;
  height: number;
}) {
  const reducedMotion = useReducedMotion();
  const startPct = useSharedValue(reducedMotion ? start : 0);
  const endPct = useSharedValue(reducedMotion ? end : 0);

  useEffect(() => {
    if (reducedMotion) {
      startPct.value = start;
      endPct.value = end;
      return;
    }

    startPct.value = withTiming(start, {
      duration: Motion.progress,
      easing: Motion.easeOut,
    });
    endPct.value = withTiming(end, {
      duration: Motion.progress,
      easing: Motion.easeOut,
    });
  }, [end, reducedMotion, start, startPct, endPct]);

  const segmentStyle = useAnimatedStyle(() => {
    const animatedStart = startPct.value;
    const animatedEnd = endPct.value;

    return {
      left: `${Math.round(animatedStart * 1000) / 10}%`,
      width: `${Math.max(0, Math.round((animatedEnd - animatedStart) * 1000) / 10)}%`,
    };
  });

  return (
    <Animated.View
      style={[styles.segment, { height, backgroundColor: color }, segmentStyle]}
    />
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
    overflow: "hidden",
    position: "relative",
    width: "100%",
  },
  segment: {
    position: "absolute",
    top: 0,
  },
});
