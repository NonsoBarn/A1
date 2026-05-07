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
  Text,
  TextInput,
  View,
} from "react-native";

import { Fonts, FontSizes } from "@/constants/typography";

const PURPLE = "#6C5CE7";
const ETH_RATE = 3124.5;

export function SendCryptoScreen({ onClose }: { onClose: () => void }) {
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
    <View style={[styles.safe, { paddingTop: 16, paddingBottom: keyboardOffset }]}>
      <View style={styles.header}>
        <View style={styles.headerSide} />
        <Text style={styles.title}>Send</Text>
        <View style={styles.headerSide}>
          <Pressable onPress={onClose} style={styles.closeBtn} hitSlop={8}>
            <Text style={styles.closeX}>✕</Text>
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
            <Text style={styles.sectionLabel}>Enter amount</Text>
            <View style={styles.dollarRow}>
              <Text style={styles.dollarPrefix}>$</Text>
              <TextInput
                style={styles.dollarInput}
                value={amount}
                onChangeText={setAmount}
                placeholder="0.00"
                placeholderTextColor="#C8C8C8"
                keyboardType="decimal-pad"
              />
              <View style={styles.convertCircle}>
                <ArrowSwapVertical size={15} color={PURPLE} variant="TwoTone" />
              </View>
            </View>
            <Text style={styles.ethAmount}>{ethValue} ETH</Text>
          </View>

          <View style={styles.amountRight}>
            <Text style={styles.sectionLabel}>From</Text>
            <Pressable style={styles.ethSelector}>
              <Image
                source={require("@/assets/images/Ethereum (ETH).png")}
                style={styles.ethImage}
                resizeMode="contain"
              />
              <Text style={styles.ethLabel}>ETH</Text>
              <ArrowDown2 size={11} color="#111" variant="Bold" />
            </Pressable>
          </View>
        </View>

        <View style={styles.maxRow}>
          <Text style={styles.useMax}>Use Max</Text>
          <Text style={styles.avail}>Avail.  12.4541 ETH</Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sendToTitle}>Send to</Text>
        <View style={styles.sendToLabelRow}>
          <Text style={styles.sendToLabel}>Enter Chat name, Address or ENS name</Text>
          <Pressable onPress={handlePaste} hitSlop={8}>
            <Text style={styles.pasteText}>Paste</Text>
          </Pressable>
        </View>
        <View style={styles.recipientBox}>
          <TextInput
            style={styles.recipientInput}
            value={recipient}
            onChangeText={setRecipient}
            placeholder="Frame Pivot Base"
            placeholderTextColor="#BABABA"
          />
        </View>
        <View style={styles.addressChip}>
          <Text style={styles.addressText}>0xd4e...e870</Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: keyboardOffset > 0 ? 16 : 70 }]}>
        <Pressable style={styles.sendBtn}>
          <Text style={styles.sendBtnText}>Send</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  headerSide: { width: 44, alignItems: "flex-end" },
  title: { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: "#111" },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#F5F5F5",
    alignItems: "center",
    justifyContent: "center",
  },
  closeX: { fontFamily: Fonts.medium, fontSize: 13, color: "#111" },

  content: { paddingHorizontal: 22 },

  amountRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginTop: 16,
  },
  amountLeft: { gap: 5 },
  sectionLabel: { fontFamily: Fonts.regular, fontSize: FontSizes.xs, color: "#999" },
  dollarRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  dollarPrefix: { fontFamily: Fonts.bold, fontSize: FontSizes["2xl"], color: "#C8C8C8" },
  dollarInput: {
    fontFamily: Fonts.bold,
    fontSize: FontSizes["2xl"],
    color: "#111",
    minWidth: 70,
    padding: 0,
  },
  convertCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#EDE9FE",
    alignItems: "center",
    justifyContent: "center",
  },
  ethAmount: { fontFamily: Fonts.regular, fontSize: FontSizes.xs, color: "#BABABA" },

  amountRight: { alignItems: "flex-end", gap: 7 },
  ethSelector: { flexDirection: "row", alignItems: "center", gap: 5 },
  ethImage: { width: 24, height: 24 },
  ethLabel: { fontFamily: Fonts.semiBold, fontSize: FontSizes.sm, color: "#111" },

  maxRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 14,
    marginBottom: 20,
  },
  useMax: { fontFamily: Fonts.semiBold, fontSize: FontSizes.sm, color: PURPLE },
  avail: { fontFamily: Fonts.regular, fontSize: FontSizes.sm, color: "#999" },

  divider: { height: 1, backgroundColor: "#F0F0F0", marginBottom: 24 },

  sendToTitle: { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: "#111", marginBottom: 12 },
  sendToLabelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 9,
  },
  sendToLabel: { fontFamily: Fonts.regular, fontSize: FontSizes.xs, color: "#999", flex: 1 },
  pasteText: { fontFamily: Fonts.medium, fontSize: FontSizes.sm, color: "#A89FD6" },
  recipientBox: {
    backgroundColor: "#F5F5F5",
    borderRadius: 11,
    paddingHorizontal: 15,
    paddingVertical: 17,
    marginBottom: 12,
    minHeight: 70,
    justifyContent: "center",
  },
  recipientInput: { fontFamily: Fonts.regular, fontSize: FontSizes.sm, color: "#111", padding: 0 },
  addressChip: {
    alignSelf: "flex-start",
    backgroundColor: "#EDE9FE",
    borderRadius: 18,
    paddingHorizontal: 13,
    paddingVertical: 7,
  },
  addressText: { fontFamily: Fonts.medium, fontSize: FontSizes.xs, color: PURPLE },

  footer: { paddingTop: 16, paddingBottom: 16, alignItems: "center" },
  sendBtn: {
    backgroundColor: "#C8F5CE",
    borderRadius: 26,
    paddingVertical: 14,
    width: "55%",
    alignItems: "center",
  },
  sendBtnText: { fontFamily: Fonts.semiBold, fontSize: FontSizes.sm, color: "#999" },
});
