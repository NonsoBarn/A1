import {
  CloseCircle,
  Export,
  Flag2,
  Forbidden,
  ProfileAdd,
  ProfileDelete,
  ProfileRemove,
} from "iconsax-react-native";
import { Modal, Pressable, StyleSheet, View } from "react-native";

import { AppText } from "@/src/shared/components";
import { Colors } from "@/src/shared/constants";
import { useTheme } from "@/src/shared/theme";
import { FH, FW, MS } from "@/src/shared/utils/responsive";
import { AudioRoom } from "../types";

type Props = {
  room: AudioRoom;
  visible: boolean;
  onClose: () => void;
};

type Option = {
  id: string;
  label: string | ((room: AudioRoom) => React.ReactNode);
  Icon: any;
  danger?: boolean;
};

const OPTIONS: Option[] = [
  { id: "share",     label: "Share audio room to chat",  Icon: Export },
  { id: "follow",    label: "Follow the host",            Icon: ProfileAdd },
  { id: "block",     label: "Block the host",             Icon: ProfileDelete },
  { id: "notHost",   label: "Not interested in the host", Icon: ProfileRemove },
  {
    id: "notChannel",
    label: (room: AudioRoom) => (
      <>
        <AppText size="md">Not interested in </AppText>
        <AppText size="md" weight="semiBold" color={Colors.primary}>
          #{room.host.channel}
        </AppText>
      </>
    ),
    Icon: Forbidden,
  },
  { id: "report", label: "Report this room", Icon: Flag2, danger: true },
];

export function AudioRoomOptionsModal({ room, visible, onClose }: Props) {
  const theme = useTheme();

  return (
    <Modal visible={visible} animationType="slide" transparent statusBarTranslucent>
      <View style={[styles.overlay, { backgroundColor: Colors.black + "66" }]}>
        <Pressable style={StyleSheet.absoluteFillObject} onPress={onClose} />

        <View style={[styles.sheet, { backgroundColor: theme.card }]}>
          <View style={[styles.handle, { backgroundColor: theme.border }]} />

          <Pressable style={styles.closeBtn} onPress={onClose} hitSlop={8}>
            <CloseCircle size={FW(28)} color={theme.iconMuted} variant="TwoTone" />
          </Pressable>

          {OPTIONS.map((opt, i) => (
            <View key={opt.id}>
              <Pressable style={styles.row} onPress={onClose}>
                <opt.Icon
                  size={FW(22)}
                  color={opt.danger ? Colors.error : theme.icon}
                  variant="TwoTone"
                />
                <View style={styles.labelRow}>
                  {typeof opt.label === "function"
                    ? opt.label(room)
                    : <AppText size="md" color={opt.danger ? Colors.error : theme.heading}>
                        {opt.label}
                      </AppText>
                  }
                </View>
              </Pressable>
              {i < OPTIONS.length - 1 && (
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
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: FW(24),
    paddingBottom: FH(40),
    paddingTop: FH(12),
  },
  handle: {
    alignSelf: "center",
    width: FW(36),
    height: 4,
    borderRadius: 2,
    marginBottom: FH(16),
  },
  closeBtn: {
    position: "absolute",
    top: FH(12),
    right: FW(20),
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: MS(16),
    paddingVertical: FH(18),
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
  },
  divider: {
    height: 1,
  },
});
