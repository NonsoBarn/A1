import * as Clipboard from "expo-clipboard";
import { ArrowDown2, ArrowSwapVertical } from "iconsax-react-native";
import { useEffect, useState } from "react";
import {
  Image,
  Keyboard,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";

import { AppText } from "@/src/shared/components";
import { useTheme } from "@/src/shared/theme";
import { Fonts, FontSizes } from "@/constants/typography";

const PURPLE = "#6C5CE7";
const ETH_RATE = 3124.5;

export function SendCryptoScreen({ onClose }: { onClose: () => void }) {
  const theme = useTheme();
  const [amount, setAmount] = useState("");
  const [recipient, setRecipient] = useState("");
  const [keyboardOffset, setKeyboardOffset] = useState(0);

  const ethValue =
    amount && !isNaN(parseFloat(amount))
      ? (parseFloat(amount) / ETH_RATE).toFixed(6)
      : "0.00";

  useEffect(() => {
    const showEvent = Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent = Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";
    const show = Keyboard.addListener(showEvent, (e) =>
      setKeyboardOffset(e.endCoordinates.height)
    );
    const hide = Keyboard.addListener(hideEvent, () => setKeyboardOffset(0));
    return () => { show.remove(); hide.remove(); };
  }, []);

  const handlePaste = async () => {
    const text = await Clipboard.getStringAsync();
    if (text) setRecipient(text);
  };

  return (
    <View style={[styles.safe, { backgroundColor: theme.background, paddingTop: 16, paddingBottom: keyboardOffset }]}>
      <View style={styles.header}>
        <View style={styles.headerSide} />
        <AppText weight="bold" size="md">Send</AppText>
        <View style={styles.headerSide}>
          <Pressable onPress={onClose} style={[styles.closeBtn, { backgroundColor: theme.cardAlt }]} hitSlop={8}>
            <AppText weight="medium" size="sm" color={theme.heading}>✕</AppText>
          </Pressable>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      >
        <View style={styles.amountRow}>
          <View style={styles.amountLeft}>
            <AppText size="xs" color={theme.textMuted}>Enter amount</AppText>
            <View style={styles.dollarRow}>
              <AppText weight="bold" size="2xl" color="#C8C8C8">$</AppText>
              <TextInput
                style={[styles.dollarInput, { color: theme.heading }]}
                value={amount}
                onChangeText={setAmount}
                placeholder="0.00"
                placeholderTextColor="#C8C8C8"
                keyboardType="decimal-pad"
              />
              <View style={[styles.convertCircle, { backgroundColor: theme.primaryLight }]}>
                <ArrowSwapVertical size={15} color={PURPLE} variant="TwoTone" />
              </View>
            </View>
            <AppText size="xs" color={theme.textLight}>{ethValue} ETH</AppText>
          </View>

          <View style={styles.amountRight}>
            <AppText size="xs" color={theme.textMuted}>From</AppText>
            <Pressable style={styles.ethSelector}>
              <Image
                source={require("@/assets/images/Ethereum (ETH).png")}
                style={styles.ethImage}
                resizeMode="contain"
              />
              <AppText weight="semiBold" size="sm">ETH</AppText>
              <ArrowDown2 size={11} color={theme.icon} variant="Bold" />
            </Pressable>
          </View>
        </View>

        <View style={styles.maxRow}>
          <AppText weight="semiBold" size="sm" color={PURPLE}>Use Max</AppText>
          <AppText size="sm" color={theme.textMuted}>Avail.  12.4541 ETH</AppText>
        </View>

        <View style={[styles.divider, { backgroundColor: theme.border }]} />

        <AppText weight="bold" size="md" style={styles.sendToTitle}>Send to</AppText>
        <View style={styles.sendToLabelRow}>
          <AppText size="xs" color={theme.textMuted} style={{ flex: 1 }}>
            Enter Chat name, Address or ENS name
          </AppText>
          <Pressable onPress={handlePaste} hitSlop={8}>
            <AppText size="sm" weight="medium" color="#A89FD6">Paste</AppText>
          </Pressable>
        </View>
        <View style={[styles.recipientBox, { backgroundColor: theme.input }]}>
          <TextInput
            style={[styles.recipientInput, { color: theme.heading }]}
            value={recipient}
            onChangeText={setRecipient}
            placeholder="Frame Pivot Base"
            placeholderTextColor={theme.placeholder}
          />
        </View>
        <View style={[styles.addressChip, { backgroundColor: theme.primaryLight }]}>
          <AppText size="xs" weight="medium" color={PURPLE}>0xd4e...e870</AppText>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: keyboardOffset > 0 ? 16 : 70 }]}>
        <Pressable style={styles.sendBtn}>
          <AppText weight="semiBold" size="sm" color={theme.textMuted}>Send</AppText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  headerSide: { width: 44, alignItems: "flex-end" },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },

  content: { paddingHorizontal: 22 },

  amountRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginTop: 16,
  },
  amountLeft: { gap: 5 },
  dollarRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  dollarInput: {
    fontFamily: Fonts.bold,
    fontSize: FontSizes["2xl"],
    minWidth: 70,
    padding: 0,
  },
  convertCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },

  amountRight: { alignItems: "flex-end", gap: 7 },
  ethSelector: { flexDirection: "row", alignItems: "center", gap: 5 },
  ethImage: { width: 24, height: 24 },

  maxRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 14,
    marginBottom: 20,
  },

  divider: { height: 1, marginBottom: 24 },

  sendToTitle: { marginBottom: 12 },
  sendToLabelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 9,
  },
  recipientBox: {
    borderRadius: 11,
    paddingHorizontal: 15,
    paddingVertical: 17,
    marginBottom: 12,
    minHeight: 70,
    justifyContent: "center",
  },
  recipientInput: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.sm,
    padding: 0,
  },
  addressChip: {
    alignSelf: "flex-start",
    borderRadius: 18,
    paddingHorizontal: 13,
    paddingVertical: 7,
  },

  footer: { paddingTop: 16, paddingBottom: 16, alignItems: "center" },
  sendBtn: {
    backgroundColor: "#C8F5CE",
    borderRadius: 26,
    paddingVertical: 14,
    width: "55%",
    alignItems: "center",
  },
});
