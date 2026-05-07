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

import { AppText } from "@/src/shared/components";
import { Colors } from "@/src/shared/constants";
import { useTheme } from "@/src/shared/theme";
import { CHATS } from "@/src/screens/tabs/ChatListScreen/data";
import { SendCryptoScreen } from "@/src/screens/chat/SendCryptoScreen";
import { MESSAGES, MENU_ITEMS } from "./data";
import { ReceivedBubble } from "./components/ReceivedBubble";
import { SentBubble } from "./components/SentBubble";

const BUBBLE_COLOR = "#6C5CE7";

export default function ChatDetailScreen() {
  const theme = useTheme();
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
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <ArrowLeft size={22} color={theme.icon} variant="Outline" />
        </Pressable>
        <View style={styles.headerCenter}>
          <AppText weight="bold" size="md">{chat?.name ?? "Chat"}</AppText>
          {isEncrypted && (
            <View style={styles.encryptedRow}>
              <Lock1 size={12} color={theme.iconMuted} variant="TwoTone" />
              <AppText size="xs" color={theme.textMuted}>encrypted</AppText>
            </View>
          )}
        </View>
        <Pressable hitSlop={8}>
          <View style={{ transform: [{ rotate: "90deg" }] }}>
            <More size={22} color={theme.iconMuted} variant="Outline" />
          </View>
        </Pressable>
      </View>

      <View style={[styles.divider, { backgroundColor: theme.border }]} />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={styles.datePillWrap}>
          <View style={[styles.datePill, { backgroundColor: theme.cardAlt }]}>
            <AppText size="sm" color={theme.text}>Today, Aug 27</AppText>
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

        <Animated.View style={[styles.floatingMenu, { backgroundColor: theme.card }, menuStyle]}>
          {MENU_ITEMS.map(({ id, label, Icon }) => (
            <Pressable
              key={id}
              style={styles.menuItem}
              onPress={() => {
                toggleMenu();
                if (id === "crypto") setShowSendCrypto(true);
              }}
            >
              <Icon size={22} color={theme.icon} variant="TwoTone" />
              <AppText weight="medium" size="md">{label}</AppText>
            </Pressable>
          ))}
        </Animated.View>

        <View style={[styles.inputBar, { backgroundColor: theme.background, borderTopColor: theme.border }]}>
          <Pressable hitSlop={8}>
            <Camera size={26} color={theme.iconMuted} variant="Outline" />
          </Pressable>
          <View style={[styles.inputPill, { backgroundColor: theme.input }]}>
            <TextInput
              style={[styles.input, { color: theme.heading }]}
              placeholder="Message..."
              placeholderTextColor={theme.placeholder}
            />
            <Pressable hitSlop={6}>
              <Sticker size={20} color={theme.iconMuted} variant="Outline" />
            </Pressable>
            <Pressable hitSlop={6}>
              <EmojiNormal size={20} color={theme.iconMuted} variant="Outline" />
            </Pressable>
            <Pressable onPress={toggleMenu} hitSlop={6}>
              <Animated.View style={addIconStyle}>
                <AddCircle size={26} color={BUBBLE_COLOR} variant="Bulk" />
              </Animated.View>
            </Pressable>
          </View>
          <Pressable hitSlop={8}>
            <Microphone2 size={24} color={theme.iconMuted} variant="Outline" />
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
  safe: { flex: 1 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 12,
  },
  headerCenter: { flex: 1, alignItems: "center", gap: 2 },
  encryptedRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  divider: { height: 1 },

  datePillWrap: { alignItems: "center", marginVertical: 16 },
  datePill: {
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },

  messageList: { paddingHorizontal: 16, gap: 10, paddingBottom: 16 },

  floatingMenu: {
    position: "absolute",
    right: 16,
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

  inputBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
    borderTopWidth: 1,
  },
  inputPill: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 24,
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 8,
  },
  input: {
    flex: 1,
    fontFamily: "SpaceGrotesk-Regular",
    fontSize: 13,
    padding: 0,
  },
});
