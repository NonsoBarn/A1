import { Image, ImageSourcePropType, StyleSheet, Text, View } from "react-native";

import { Fonts, FontSizes } from "@/constants/typography";
import { Message } from "../types";

const BUBBLE_COLOR = "#6C5CE7";

export function ReceivedBubble({ message, contactImage }: { message: Message; contactImage?: ImageSourcePropType }) {
  return (
    <View style={styles.receivedRow}>
      <View style={styles.avatarSmall}>
        {contactImage && <Image source={contactImage} style={styles.avatarImg} />}
      </View>
      <View style={styles.receivedGroup}>
        <View style={styles.receivedBubble}>
          <Text style={styles.receivedText}>{message.text}</Text>
        </View>
        {message.time ? (
          <Text style={styles.receivedTime}>{message.time}</Text>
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
  receivedText: { fontFamily: Fonts.regular, fontSize: FontSizes.sm, color: "#fff" },
  receivedTime: {
    fontFamily: Fonts.regular,
    fontSize: 10,
    color: "#aaa",
    alignSelf: "flex-end",
  },
});
