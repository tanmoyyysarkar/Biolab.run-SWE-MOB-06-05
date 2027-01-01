import { DarkTheme, Motion, Radii } from "@/theme/tokens";
import { useEffect, useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type LayoutChangeEvent,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

type SegmentedControlProps<T extends string> = {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
};

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: SegmentedControlProps<T>) {
  const [containerWidth, setContainerWidth] = useState(0);
  const reducedMotion = useReducedMotion();
  const activeIndex = Math.max(0, options.indexOf(value));
  const padding = 3;
  const innerWidth = Math.max(0, containerWidth - padding * 2);
  const segmentWidth = innerWidth / Math.max(options.length, 1);

  const translateX = useSharedValue(activeIndex * segmentWidth);

  useEffect(() => {
    const target = activeIndex * segmentWidth;
    if (reducedMotion || containerWidth === 0) {
      translateX.value = target;
      return;
    }
    translateX.value = withTiming(target, {
      duration: Motion.segment,
      easing: Motion.easeOut,
    });
  }, [activeIndex, containerWidth, reducedMotion, segmentWidth, translateX]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const handleLayout = (event: LayoutChangeEvent) => {
    setContainerWidth(event.nativeEvent.layout.width);
  };

  return (
    <View style={styles.container} onLayout={handleLayout}>
      {segmentWidth > 0 ? (
        <Animated.View
          style={[
            styles.indicator,
            { width: segmentWidth },
            indicatorStyle,
          ]}
        />
      ) : null}
      {options.map((option) => {
        const isActive = option === value;
        return (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityState={{ selected: isActive }}
            onPress={() => onChange(option)}
            style={styles.segment}
          >
            <Text
              style={[
                styles.label,
                isActive ? styles.labelActive : styles.labelInactive,
              ]}
            >
              {option}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: DarkTheme.surface,
    borderColor: DarkTheme.border,
    borderRadius: Radii.md,
    borderWidth: 1,
    flexDirection: "row",
    height: 40,
    padding: 3,
    position: "relative",
  },
  indicator: {
    backgroundColor: DarkTheme.whitePill,
    borderRadius: Radii.sm + 1,
    bottom: 3,
    left: 3,
    position: "absolute",
    top: 3,
  },
  segment: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    zIndex: 1,
  },
  label: {
    fontSize: 13.5,
    fontWeight: "700",
  },
  labelActive: {
    color: DarkTheme.whitePillText,
  },
  labelInactive: {
    color: DarkTheme.textSecondary,
  },
});
