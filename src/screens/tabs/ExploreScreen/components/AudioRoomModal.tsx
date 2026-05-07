import { EmojiHappy, LogoutCurve, MessageText, MicrophoneSlash, More } from "iconsax-react-native";
import { FlatList, Image, Modal, Pressable, StyleSheet, View } from "react-native";
import { useState } from "react";

import { AppText, Avatar } from "@/src/shared/components";
import { Colors, Opacity } from "@/src/shared/constants";
import { useTheme } from "@/src/shared/theme";
import { FH, FW, MS } from "@/src/shared/utils/responsive";
import { AudioRoom, Participant } from "../types";
import { AudioRoomOptionsModal } from "./AudioRoomOptionsModal";

type Props = {
  room: AudioRoom | null;
  onClose: () => void;
};

function ParticipantCell({ participant }: { participant: Participant }) {
  const theme = useTheme();
  return (
    <View style={styles.cell}>
      <Avatar
        initials={participant.avatarInitials}
        color={participant.avatarColor}
        size={FW(64)}
        image={participant.image}
      />
      <AppText size="xs" weight="semiBold" numberOfLines={1} style={styles.cellName}>
        {participant.name}
      </AppText>
      <AppText size="xs" color={theme.textMuted}>
        {participant.role}
      </AppText>
    </View>
  );
}

export function AudioRoomModal({ room, onClose }: Props) {
  const theme = useTheme();
  const [showOptions, setShowOptions] = useState(false);
  if (!room) return null;

  const textColor = room.lightText ? Colors.white : Colors.textPrimary;
  const mutedColor = room.lightText ? Colors.white + Opacity[70] : theme.textMuted;

  return (
    <Modal visible={!!room} animationType="slide" transparent statusBarTranslucent>
      <View style={[styles.overlay, { backgroundColor: Colors.black + Opacity[40] }]}>
        <Pressable style={StyleSheet.absoluteFillObject} onPress={onClose} />

        <View style={[styles.sheet, { backgroundColor: theme.card }]}>
          {/* Colored header */}
          <View style={[styles.header, { backgroundColor: room.cardBg }]}>
            <View style={styles.headerTop}>
              <View style={styles.channelRow}>
                <AppText size="xs" color={mutedColor}>Hosted in </AppText>
                <View style={[styles.channelTag, { borderColor: textColor + Opacity[30] }]}>
                  <AppText size="xs" weight="semiBold" color={textColor}>
                    {room.host.channel}
                  </AppText>
                </View>
              </View>
              <Pressable hitSlop={8} onPress={() => setShowOptions(true)}>
                <More size={FW(22)} color={textColor} variant="TwoTone" />
              </Pressable>
            </View>

            <AppText weight="bold" size="lg" color={textColor} style={styles.title}>
              {room.title}
            </AppText>

            <View style={styles.listenersRow}>
              <View style={styles.avatarStack}>
                {room.listenerAvatars.slice(0, 4).map((av, i) => (
                  <View
                    key={i}
                    style={[
                      styles.listenerAvatar,
                      { backgroundColor: av.color, marginLeft: i > 0 ? -FW(8) : 0 },
                    ]}
                  >
                    {av.image
                      ? <Image source={av.image} style={styles.listenerAvatarImg} />
                      : <AppText style={styles.listenerInitial}>{av.initials}</AppText>
                    }
                  </View>
                ))}
              </View>
              <AppText size="xs" color={mutedColor}>{room.liveCount}</AppText>
            </View>
          </View>

          {/* Participants grid */}
          <FlatList
            data={room.participants}
            keyExtractor={(_, i) => String(i)}
            numColumns={4}
            renderItem={({ item }) => <ParticipantCell participant={item} />}
            contentContainerStyle={styles.gridContent}
            showsVerticalScrollIndicator={false}
            style={styles.grid}
          />

          {/* Action bar */}
          <View style={[styles.actionBar, { borderTopColor: theme.border }]}>
            <Pressable style={styles.actionBtn} onPress={onClose}>
              <View style={[styles.actionIcon, styles.leaveIcon]}>
                <LogoutCurve size={FW(22)} color={Colors.error} variant="TwoTone" />
              </View>
              <AppText size="xs" color={Colors.error}>Leave</AppText>
            </Pressable>

            <Pressable style={styles.actionBtn}>
              <View style={[styles.actionIcon, { borderColor: theme.border }]}>
                <MessageText size={FW(22)} color={theme.icon} variant="Outline" />
              </View>
              <AppText size="xs">Request</AppText>
            </Pressable>

            <Pressable style={styles.actionBtn}>
              <View style={[styles.actionIcon, { borderColor: theme.border }]}>
                <EmojiHappy size={FW(22)} color={theme.icon} variant="TwoTone" />
              </View>
              <AppText size="xs">React</AppText>
            </Pressable>

            <Pressable style={styles.actionBtn}>
              <View style={[styles.actionIcon, { borderColor: theme.border }]}>
                <MicrophoneSlash size={FW(22)} color={theme.icon} variant="TwoTone" />
              </View>
              <AppText size="xs">Muted</AppText>
            </Pressable>
          </View>
        </View>
      </View>

      <AudioRoomOptionsModal
        room={room}
        visible={showOptions}
        onClose={() => setShowOptions(false)}
      />
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
  },

  sheet: {
    height: "90%",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: "hidden",
  },

  header: {
    paddingHorizontal: FW(20),
    paddingTop: FH(24),
    paddingBottom: FH(24),
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: FH(12),
  },
  channelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: MS(6),
  },
  channelTag: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: FW(10),
    paddingVertical: FH(3),
  },
  title: {
    lineHeight: FH(28),
    marginBottom: FH(16),
  },
  listenersRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: MS(10),
  },
  avatarStack: {
    flexDirection: "row",
    alignItems: "center",
  },
  listenerAvatar: {
    width: FW(28),
    height: FW(28),
    borderRadius: FW(14),
    borderWidth: 1.5,
    borderColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  listenerAvatarImg: {
    width: FW(28),
    height: FW(28),
    borderRadius: FW(14),
  },
  listenerInitial: {
    fontSize: 9,
    fontFamily: "SpaceGrotesk-Bold",
    color: Colors.white,
  },

  grid: {
    flex: 1,
  },
  gridContent: {
    paddingHorizontal: FW(12),
    paddingVertical: FH(20),
  },
  cell: {
    flex: 1,
    alignItems: "center",
    gap: MS(4),
    paddingVertical: FH(12),
  },
  cellName: {
    maxWidth: FW(72),
    textAlign: "center",
  },

  actionBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: FW(16),
    paddingTop: FH(16),
    paddingBottom: FH(36),
    borderTopWidth: 1,
  },
  actionBtn: {
    alignItems: "center",
    gap: MS(6),
  },
  actionIcon: {
    width: FW(52),
    height: FW(52),
    borderRadius: FW(26),
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  leaveIcon: {
    borderColor: Colors.error + Opacity[30],
    backgroundColor: Colors.error + Opacity[10],
  },
});
