import { Text, TextProps } from "react-native";

import { Colors, FontSizes, Fonts } from "@/src/shared/constants";

type Weight = keyof typeof Fonts;
type Size = keyof typeof FontSizes;

interface AppTextProps extends TextProps {
  weight?: Weight;
  size?: Size;
  color?: string;
}

export function AppText({
  weight = "regular",
  size = "md",
  color = Colors.textPrimary,
  style,
  ...props
}: AppTextProps) {
  return (
    <Text
      style={[
        {
          fontFamily: Fonts[weight],
          fontSize: FontSizes[size],
          color,
        },
        style,
      ]}
      {...props}
    />
  );
}
