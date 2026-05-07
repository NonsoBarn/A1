import { SearchNormal, SmsEdit } from "iconsax-react-native";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Fonts, FontSizes } from "@/constants/typography";
import { CHATS } from "./data";
import { ChatRow } from "./components/ChatRow";

export default function ChatListScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Chat</Text>
        <View style={styles.searchBar}>
          <SearchNormal size={16} color="#999" variant="TwoTone" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#999"
          />
        </View>
        <Pressable hitSlop={8}>
          <SmsEdit size={24} color="#111" variant="Outline" />
        </Pressable>
      </View>

      <FlatList
        data={CHATS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ChatRow item={item} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 20,
    gap: 12,
  },
  title: { fontFamily: Fonts.bold, fontSize: FontSizes["2xl"], color: "#111" },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderColor: "#F2F2F2",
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
    color: "#111",
    padding: 0,
  },
  list: { paddingHorizontal: 20 },
  separator: { height: 1, backgroundColor: "#F0F0F0" },
});
