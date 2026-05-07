import { router, useLocalSearchParams } from "expo-router";
import {
  AddCircle,
  ArrowLeft,
  Camera,
  EmojiNormal,
  Lock1,
  Microphone2,
  More,
  Sticker,
} from "iconsax-react-native";
import { useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedKeyboard,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import { Fonts, FontSizes } from "@/constants/typography";
import { CHATS } from "@/src/screens/tabs/ChatListScreen/data";
import { SendCryptoScreen } from "@/src/screens/chat/SendCryptoScreen";
import { MESSAGES, MENU_ITEMS } from "./data";
import { ReceivedBubble } from "./components/ReceivedBubble";
import { SentBubble } from "./components/SentBubble";

const BUBBLE_COLOR = "#6C5CE7";

export default function ChatDetailScreen() {
  const { id, encrypted } = useLocalSearchParams<{ id: string; encrypted: string }>();
  const chat = CHATS.find((c) => c.id === id);
  const isEncrypted = encrypted === "1";
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSendCrypto, setShowSendCrypto] = useState(false);
  const keyboard = useAnimatedKeyboard();

  const rotation = useSharedValue(0);
  const menuOpacity = useSharedValue(0);
  const menuTranslateY = useSharedValue(12);

  const toggleMenu = () => {
    const next = !menuOpen;
    setMenuOpen(next);
    rotation.value = withTiming(next ? 45 : 0, { duration: 250, easing: Easing.out(Easing.cubic) });
    menuOpacity.value = withTiming(next ? 1 : 0, { duration: 220, easing: Easing.out(Easing.cubic) });
    menuTranslateY.value = withTiming(next ? 0 : 12, { duration: 220, easing: Easing.out(Easing.cubic) });
  };

  const addIconStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const menuStyle = useAnimatedStyle(() => ({
    opacity: menuOpacity.value,
    transform: [{ translateY: menuTranslateY.value }],
    pointerEvents: menuOpacity.value > 0 ? "auto" : "none",
    bottom: Math.max(72, 40 + keyboard.height.value),
  }));

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <ArrowLeft size={22} color="#111" variant="Outline" />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerName}>{chat?.name ?? "Chat"}</Text>
          {isEncrypted && (
            <View style={styles.encryptedRow}>
              <Lock1 size={12} color="#999" variant="TwoTone" />
              <Text style={styles.encryptedText}>encrypted</Text>
            </View>
          )}
        </View>
        <Pressable hitSlop={8}>
          <View style={{ transform: [{ rotate: "90deg" }] }}>
            <More size={22} color="#999" variant="Outline" />
          </View>
        </Pressable>
      </View>

      <View style={styles.divider} />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={styles.datePillWrap}>
          <View style={styles.datePill}>
            <Text style={styles.datePillText}>Today, Aug 27</Text>
          </View>
        </View>

        <FlatList
          data={MESSAGES}
          keyExtractor={(m) => m.id}
          contentContainerStyle={styles.messageList}
          renderItem={({ item }) =>
            item.fromMe ? (
              <SentBubble message={item} />
            ) : (
              <ReceivedBubble message={item} contactImage={chat?.image} />
            )
          }
        />

        <Animated.View style={[styles.floatingMenu, menuStyle]}>
          {MENU_ITEMS.map(({ id, label, Icon }) => (
            <Pressable
              key={id}
              style={styles.menuItem}
              onPress={() => {
                toggleMenu();
                if (id === "crypto") setShowSendCrypto(true);
              }}
            >
              <Icon size={22} color="#111" variant="TwoTone" />
              <Text style={styles.menuLabel}>{label}</Text>
            </Pressable>
          ))}
        </Animated.View>

        <View style={styles.inputBar}>
          <Pressable hitSlop={8}>
            <Camera size={26} color="#555" variant="Outline" />
          </Pressable>
          <View style={styles.inputPill}>
            <TextInput
              style={styles.input}
              placeholder="Message..."
              placeholderTextColor="#aaa"
            />
            <Pressable hitSlop={6}>
              <Sticker size={20} color="#888" variant="Outline" />
            </Pressable>
            <Pressable hitSlop={6}>
              <EmojiNormal size={20} color="#888" variant="Outline" />
            </Pressable>
            <Pressable onPress={toggleMenu} hitSlop={6}>
              <Animated.View style={addIconStyle}>
                <AddCircle size={26} color={BUBBLE_COLOR} variant="Bulk" />
              </Animated.View>
            </Pressable>
          </View>
          <Pressable hitSlop={8}>
            <Microphone2 size={24} color="#555" variant="Outline" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>

      <Modal visible={showSendCrypto} animationType="slide" presentationStyle="pageSheet">
        <SendCryptoScreen onClose={() => setShowSendCrypto(false)} />
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 12,
  },
  headerCenter: { flex: 1, alignItems: "center", gap: 2 },
  headerName: { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: "#111" },
  encryptedRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  encryptedText: { fontFamily: Fonts.regular, fontSize: FontSizes.xs, color: "#999" },
  divider: { height: 1, backgroundColor: "#F0F0F0" },

  datePillWrap: { alignItems: "center", marginVertical: 16 },
  datePill: {
    backgroundColor: "#F2F2F2",
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  datePillText: { fontFamily: Fonts.regular, fontSize: FontSizes.sm, color: "#666" },

  messageList: { paddingHorizontal: 16, gap: 10, paddingBottom: 16 },

  floatingMenu: {
    position: "absolute",
    right: 16,
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    minWidth: 200,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  menuLabel: { fontFamily: Fonts.medium, fontSize: FontSizes.md, color: "#111" },

  inputBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
  },
  inputPill: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: 24,
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 8,
  },
  input: {
    flex: 1,
    fontFamily: Fonts.regular,
    fontSize: FontSizes.sm,
    color: "#111",
    padding: 0,
  },
});
