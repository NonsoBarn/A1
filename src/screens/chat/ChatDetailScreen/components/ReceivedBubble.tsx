import { Image, ImageSourcePropType, StyleSheet, View } from "react-native";

import { AppText } from "@/src/shared/components";
import { useTheme } from "@/src/shared/theme";
import { Fonts, FontSizes } from "@/constants/typography";
import { Message } from "../types";

const BUBBLE_COLOR = "#6C5CE7";

export function ReceivedBubble({ message, contactImage }: { message: Message; contactImage?: ImageSourcePropType }) {
  const theme = useTheme();
  return (
    <View style={styles.receivedRow}>
      <View style={styles.avatarSmall}>
        {contactImage && <Image source={contactImage} style={styles.avatarImg} />}
      </View>
      <View style={styles.receivedGroup}>
        <View style={styles.receivedBubble}>
          <AppText size="sm" color="#fff">{message.text}</AppText>
        </View>
        {message.time ? (
          <AppText
            size="xs"
            color={theme.textMuted}
            style={styles.receivedTime}
          >
            {message.time}
          </AppText>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  receivedRow: { flexDirection: "row", alignItems: "flex-end", gap: 8 },
  avatarSmall: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#C4B5FD", overflow: "hidden" },
  avatarImg: { width: 36, height: 36, borderRadius: 18 },
  receivedGroup: { gap: 4 },
  receivedBubble: {
    backgroundColor: BUBBLE_COLOR,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 10,
    maxWidth: 240,
  },
  receivedTime: {
    alignSelf: "flex-end",
  },
});
