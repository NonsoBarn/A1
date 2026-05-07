import { router } from "expo-router";
import { Lock1 } from "iconsax-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Fonts, FontSizes } from "@/constants/typography";
import { Avatar } from "@/src/shared/components";
import { Chat } from "../types";

export function ChatRow({ item }: { item: Chat }) {
  return (
    <Pressable style={styles.row} onPress={() => router.push(`/chat/${item.id}?encrypted=${item.encrypted ? "1" : "0"}`)}>
      <Avatar initials={item.initials} color={item.avatarColor} size={46} image={item.image} />
      <View style={styles.content}>
        <View style={styles.top}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{item.name}</Text>
            {item.encrypted && (
              <View style={styles.lockDot}>
                <Lock1 size={6} color="#fff" variant="Bold" />
              </View>
            )}
          </View>
          <Text style={styles.time}>{item.time}</Text>
        </View>
        <Text style={styles.preview} numberOfLines={1}>
          {item.preview}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", paddingVertical: 18, gap: 12 },
  content: { flex: 1, gap: 4 },
  top: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 5 },
  name: { fontFamily: Fonts.semiBold, fontSize: FontSizes.md, color: "#111" },
  lockDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#ADADAD",
    alignItems: "center",
    justifyContent: "center",
  },
  time: { fontFamily: Fonts.regular, fontSize: FontSizes.xs, color: "#999" },
  preview: { fontFamily: Fonts.regular, fontSize: FontSizes.sm, color: "#999" },
});
