import { StyleSheet, View } from "react-native";

import { AppText } from "@/src/shared/components";
import { Colors } from "@/src/shared/constants";
import { useTheme } from "@/src/shared/theme";
import { FontSizes } from "@/constants/typography";
import { Message } from "../types";

const BUBBLE_COLOR = "#6C5CE7";

export function SentBubble({ message }: { message: Message }) {
  const theme = useTheme();
  return (
    <View style={styles.sentRow}>
      {message.time ? (
        <AppText size="xs" color={theme.textMuted} style={styles.sentTime}>
          {message.time}
        </AppText>
      ) : null}
      <View style={[styles.sentBubble, { backgroundColor: theme.sentBubble }]}>
        <View style={styles.sentContent}>
          <AppText size="sm" color={theme.sentBubbleText} style={styles.sentText}>
            {message.text}
          </AppText>
          <AppText style={styles.tick}> ✓</AppText>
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
  sentTime: { marginBottom: 4 },
  sentBubble: {
    borderWidth: 1,
    borderColor: BUBBLE_COLOR,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 10,
    maxWidth: 240,
  },
  sentContent: { flexDirection: "row", flexWrap: "wrap", alignItems: "flex-end" },
  sentText: { flexShrink: 1 },
  tick: { fontSize: 11, color: BUBBLE_COLOR, lineHeight: FontSizes.sm * 1.4 },
});
