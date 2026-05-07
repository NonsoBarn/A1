import { Crown, MessageNotif, Sticker } from "iconsax-react-native";
import { Modal, Pressable, StyleSheet, View } from "react-native";

import { AppText } from "@/src/shared/components";
import { Colors } from "@/src/shared/constants";
import { useTheme } from "@/src/shared/theme";
import { FH, FW, MS } from "@/src/shared/utils/responsive";

type SortOption = "new" | "trending" | "controversial";

interface SortModalProps {
  visible: boolean;
  selected: SortOption;
  onSelect: (option: SortOption) => void;
  onClose: () => void;
}

const OPTIONS: { key: SortOption; label: string; Icon: any }[] = [
  { key: "new",           label: "New posts",      Icon: Sticker },
  { key: "trending",      label: "Trending posts", Icon: Crown },
  { key: "controversial", label: "Controversial",  Icon: MessageNotif },
];

export function SortModal({ visible, selected, onSelect, onClose }: SortModalProps) {
  const theme = useTheme();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={[styles.container, { backgroundColor: Colors.black + "40" }]}>
        <Pressable style={StyleSheet.absoluteFillObject} onPress={onClose} />
        <View style={[styles.sheet, { backgroundColor: theme.card }]}>
          <View style={[styles.handle, { backgroundColor: theme.borderStrong }]} />

          <View style={styles.header}>
            <View style={styles.headerSpacer} />
            <AppText weight="semiBold" size="md">Sort feeds by</AppText>
            <Pressable onPress={onClose} style={[styles.closeBtn, { backgroundColor: theme.cardAlt }]} hitSlop={8}>
              <AppText weight="medium" size="md" color={theme.textMuted}>✕</AppText>
            </Pressable>
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          {OPTIONS.map(({ key, label, Icon }, index) => (
            <View key={key}>
              <Pressable
                style={styles.optionRow}
                onPress={() => { onSelect(key); onClose(); }}
              >
                <View style={[styles.iconWrap, { backgroundColor: theme.cardAlt }]}>
                  <Icon
                    size={FW(20)}
                    color={selected === key ? Colors.primary : theme.icon}
                    variant="Bulk"
                  />
                </View>
                <AppText
                  weight={selected === key ? "semiBold" : "regular"}
                  size="md"
                  color={selected === key ? Colors.primary : theme.heading}
                >
                  {label}
                </AppText>
              </Pressable>
              {index < OPTIONS.length - 1 && (
                <View style={[styles.divider, { backgroundColor: theme.border }]} />
              )}
            </View>
          ))}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
  },
  sheet: {
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingBottom: FH(40),
  },
  handle: {
    width: FW(36),
    height: 4,
    borderRadius: 2,
    alignSelf: "center",
    marginTop: FH(12),
    marginBottom: FH(4),
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: FW(20),
    paddingVertical: FH(16),
  },
  headerSpacer: { width: FW(36) },
  closeBtn: {
    width: FW(36),
    height: FW(36),
    borderRadius: FW(18),
    alignItems: "center",
    justifyContent: "center",
  },
  divider: { height: 1 },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: MS(14),
    paddingHorizontal: FW(20),
    paddingVertical: FH(20),
  },
  iconWrap: {
    width: FW(40),
    height: FW(40),
    borderRadius: FW(20),
    alignItems: "center",
    justifyContent: "center",
  },
});
