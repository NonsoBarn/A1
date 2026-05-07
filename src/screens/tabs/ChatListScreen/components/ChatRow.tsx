import { router } from "expo-router";
import { Lock1 } from "iconsax-react-native";
import { Pressable, StyleSheet, View } from "react-native";

import { AppText, Avatar } from "@/src/shared/components";
import { useTheme } from "@/src/shared/theme";
import { Chat } from "../types";

export function ChatRow({ item }: { item: Chat }) {
  const theme = useTheme();

  return (
    <Pressable
      style={styles.row}
      onPress={() => router.push(`/chat/${item.id}?encrypted=${item.encrypted ? "1" : "0"}`)}
    >
      <Avatar initials={item.initials} color={item.avatarColor} size={46} image={item.image} />
      <View style={styles.content}>
        <View style={styles.top}>
          <View style={styles.nameRow}>
            <AppText weight="semiBold" size="md">{item.name}</AppText>
            {item.encrypted && (
              <View style={styles.lockDot}>
                <Lock1 size={6} color="#fff" variant="Bold" />
              </View>
            )}
          </View>
          <AppText size="xs" color={theme.textMuted}>{item.time}</AppText>
        </View>
        <AppText size="sm" color={theme.textMuted} numberOfLines={1}>
          {item.preview}
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", paddingVertical: 18, gap: 12 },
  content: { flex: 1, gap: 4 },
  top: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 5 },
  lockDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#ADADAD",
    alignItems: "center",
    justifyContent: "center",
  },
});
