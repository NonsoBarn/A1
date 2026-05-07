import { StyleSheet, Text, View } from "react-native";

import { Fonts, FontSizes } from "@/constants/typography";
import { Message } from "../types";

const BUBBLE_COLOR = "#6C5CE7";

export function SentBubble({ message }: { message: Message }) {
  return (
    <View style={styles.sentRow}>
      {message.time ? (
        <Text style={styles.sentTime}>{message.time}</Text>
      ) : null}
      <View style={styles.sentBubble}>
        <View style={styles.sentContent}>
          <Text style={styles.sentText}>{message.text}</Text>
          <Text style={styles.tick}> ✓</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sentRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "flex-end",
    gap: 6,
  },
  sentTime: { fontFamily: Fonts.regular, fontSize: 10, color: "#aaa", marginBottom: 4 },
  sentBubble: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: BUBBLE_COLOR,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 10,
    maxWidth: 240,
  },
  sentContent: { flexDirection: "row", flexWrap: "wrap", alignItems: "flex-end" },
  sentText: { fontFamily: Fonts.regular, fontSize: FontSizes.sm, color: "#111", flexShrink: 1 },
  tick: { fontSize: 11, color: BUBBLE_COLOR, lineHeight: FontSizes.sm * 1.4 },
});
