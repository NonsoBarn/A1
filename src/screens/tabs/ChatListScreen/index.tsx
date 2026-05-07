import { SearchNormal, SmsEdit } from "iconsax-react-native";
import { FlatList, Pressable, StyleSheet, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AppText } from "@/src/shared/components";
import { useTheme } from "@/src/shared/theme";
import { Fonts, FontSizes } from "@/constants/typography";
import { CHATS } from "./data";
import { ChatRow } from "./components/ChatRow";

export default function ChatListScreen() {
  const theme = useTheme();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <AppText weight="bold" size="2xl">Chat</AppText>
        <View style={[styles.searchBar, { borderColor: theme.border }]}>
          <SearchNormal size={16} color={theme.iconMuted} variant="TwoTone" />
          <TextInput
            style={[styles.searchInput, { color: theme.heading }]}
            placeholder="Search"
            placeholderTextColor={theme.placeholder}
          />
        </View>
        <Pressable hitSlop={8}>
          <SmsEdit size={24} color={theme.icon} variant="Outline" />
        </Pressable>
      </View>

      <FlatList
        data={CHATS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ChatRow item={item} />}
        ItemSeparatorComponent={() => (
          <View style={[styles.separator, { backgroundColor: theme.border }]} />
        )}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 20,
    gap: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 2,
    borderRadius: 32,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 8,
    marginHorizontal: 72,
  },
  searchInput: {
    flex: 1,
    fontFamily: Fonts.regular,
    fontSize: FontSizes.sm,
    padding: 0,
  },
  list: { paddingHorizontal: 20 },
  separator: { height: 1 },
});
