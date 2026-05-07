import { Image, ImageSourcePropType, StyleSheet, Text, View } from "react-native";

import { Fonts } from "@/src/shared/constants";

interface AvatarProps {
  initials: string;
  color: string;
  size?: number;
  image?: ImageSourcePropType;
}

export function Avatar({ initials, color, size = 46, image }: AvatarProps) {
  return (
    <View
      style={[
        styles.circle,
        { backgroundColor: color, width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      {image
        ? <Image source={image} style={{ width: size, height: size, borderRadius: size / 2 }} />
        : <Text style={[styles.text, { fontSize: size * 0.3 }]}>{initials}</Text>
      }
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { alignItems: "center", justifyContent: "center", overflow: "hidden" },
  text: { fontFamily: Fonts.bold, color: "#fff" },
});
