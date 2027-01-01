import { Motion } from "@/theme/tokens";
import type { PropsWithChildren } from "react";
import {
  Pressable,
  type AccessibilityProps,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type PressableCardProps = PropsWithChildren<{
  onPress: (event: GestureResponderEvent) => void;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  accessibilityRole?: AccessibilityProps["accessibilityRole"];
}>;

export function PressableCard({
  onPress,
  style,
  children,
  accessibilityLabel,
  accessibilityRole = "button",
}: PressableCardProps) {
  const reducedMotion = useReducedMotion();
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    opacity.value = withTiming(0.86, { duration: Motion.pressIn });
    if (!reducedMotion) {
      scale.value = withTiming(0.988, {
        duration: Motion.pressIn,
        easing: Motion.easeOut,
      });
    }
  };

  const handlePressOut = () => {
    opacity.value = withTiming(1, { duration: Motion.pressOut });
    if (!reducedMotion) {
      scale.value = withTiming(1, {
        duration: Motion.pressOut,
        easing: Motion.easeOut,
      });
    }
  };

  return (
    <AnimatedPressable
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[style, animatedStyle]}
    >
      {children}
    </AnimatedPressable>
  );
}
