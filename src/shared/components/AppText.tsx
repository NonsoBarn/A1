import { Text, TextProps } from "react-native";

import { FontSizes, Fonts } from "@/src/shared/constants";
import { useTheme } from "@/src/shared/theme";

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
  color,
  style,
  ...props
}: AppTextProps) {
  const theme = useTheme();
  return (
    <Text
      style={[
        {
          fontFamily: Fonts[weight],
          fontSize: FontSizes[size],
          color: color ?? theme.heading,
        },
        style,
      ]}
      {...props}
    />
  );
}
