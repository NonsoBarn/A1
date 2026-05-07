import { Brodcast, More } from "iconsax-react-native";
import { Image, Pressable, StyleSheet, View } from "react-native";

import { AppText, Avatar } from "@/src/shared/components";
import { Colors } from "@/src/shared/constants";
import { useTheme } from "@/src/shared/theme";
import { FH, FW, MS } from "@/src/shared/utils/responsive";
import { AudioRoom } from "../types";

export function AudioRoomCard({ room, onPress }: { room: AudioRoom; onPress: () => void }) {
  const theme = useTheme();
  const textColor = room.lightText ? Colors.white : Colors.textPrimary;
  const mutedColor = room.lightText ? Colors.white + "B3" : theme.textMuted;

  return (
    <Pressable style={styles.wrapper} onPress={onPress}>
      {/* Card */}
      <View style={[styles.card, { backgroundColor: room.cardBg }]}>
        {/* LIVE row */}
        <View style={styles.liveRow}>
          <View style={styles.liveBadge}>
            <Brodcast size={FW(13)} color={textColor} variant="TwoTone" />
            <AppText size="xs" weight="bold" color={textColor}>LIVE</AppText>
          </View>
          <Pressable hitSlop={8}>
            <More size={FW(18)} color={textColor} variant="TwoTone" />
          </Pressable>
        </View>

        {/* Title */}
        <AppText weight="bold" size="md" color={textColor} style={styles.title}>
          {room.title}
        </AppText>

        {/* Listeners */}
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
        </View>
        <AppText size="xs" color={mutedColor} style={styles.liveCount}>
          {room.liveCount}
        </AppText>
      </View>

      {/* Host info */}
      <View style={styles.hostRow}>
        <Avatar
          initials={room.host.avatarInitials}
          color={room.host.avatarColor}
          size={FW(32)}
          image={room.host.image}
        />
        <View style={styles.hostMeta}>
          <AppText size="xs" weight="semiBold" numberOfLines={1}>
            {room.host.name}
          </AppText>
          <View style={styles.channelRow}>
            <AppText size="xs" color={theme.textMuted}>Hosted in </AppText>
            <AppText size="xs" weight="semiBold" color={Colors.primary} numberOfLines={1}>
              {room.host.channel}
            </AppText>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    marginHorizontal: FW(6),
    marginBottom: FH(16),
  },

  card: {
    borderRadius: 16,
    padding: FW(14),
    marginBottom: FH(10),
  },

  liveRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: FH(12),
  },
  liveBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: MS(5),
  },

  title: {
    lineHeight: FH(22),
    marginBottom: FH(14),
  },

  listenersRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: FH(4),
  },
  avatarStack: {
    flexDirection: "row",
    alignItems: "center",
  },
  listenerAvatar: {
    width: FW(26),
    height: FW(26),
    borderRadius: FW(13),
    borderWidth: 1.5,
    borderColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  listenerAvatarImg: {
    width: FW(26),
    height: FW(26),
    borderRadius: FW(13),
  },
  listenerInitial: {
    fontSize: 9,
    fontFamily: "SpaceGrotesk-Bold",
    color: Colors.white,
  },
  liveCount: {
    marginTop: FH(2),
  },

  hostRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: MS(8),
  },
  hostMeta: {
    flex: 1,
    gap: 1,
  },
  channelRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
  },
});
