import { ActivityIndicator, Pressable, StyleSheet, Text, ViewStyle } from "react-native";

import { Colors, FontSizes, Fonts } from "@/src/shared/constants";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface AppButtonProps {
  title: string;
  onPress?: () => void;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

const variantStyles = {
  primary:   { bg: Colors.primary,      text: Colors.white,   border: Colors.primary },
  secondary: { bg: Colors.active,       text: Colors.black,   border: Colors.active },
  outline:   { bg: Colors.transparent,  text: Colors.primary, border: Colors.primary },
  ghost:     { bg: Colors.transparent,  text: Colors.primary, border: Colors.transparent },
};

const sizeStyles = {
  sm: { height: 40, fontSize: FontSizes.sm, paddingHorizontal: 16 },
  md: { height: 52, fontSize: FontSizes.md, paddingHorizontal: 20 },
  lg: { height: 58, fontSize: FontSizes.lg, paddingHorizontal: 24 },
};

export function AppButton({
  title,
  onPress,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  style,
}: AppButtonProps) {
  const v = variantStyles[variant];
  const s = sizeStyles[size];
  const opacity = disabled || loading ? 0.5 : 1;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.base,
        {
          backgroundColor: v.bg,
          borderColor: v.border,
          height: s.height,
          paddingHorizontal: s.paddingHorizontal,
          opacity,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={v.text} />
      ) : (
        <Text style={[styles.label, { color: v.text, fontSize: s.fontSize }]}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 28,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontFamily: Fonts.semiBold,
  },
});
