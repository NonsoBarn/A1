import {
  ArrowDown,
  ArrowUp,
  Export,
  Link2,
  MessageText,
  More,
} from "iconsax-react-native";
import { Image, Pressable, StyleSheet, View } from "react-native";

import { AppText, Avatar } from "@/src/shared/components";
import { Colors } from "@/src/shared/constants";
import { FH, FW, MS } from "@/src/shared/utils/responsive";
import { Post } from "../types";

export function PostCard({ post, onSharePress }: { post: Post; onSharePress?: () => void }) {
  return (
    <View style={styles.card}>
      {/* Author */}
      <View style={styles.authorRow}>
        <Avatar
          initials={post.avatarInitials}
          color={post.avatarColor}
          size={FW(42)}
          image={post.avatarImage}
        />
        <View style={styles.authorMeta}>
          <View style={styles.nameRow}>
            <AppText
              weight="semiBold"
              size="sm"
              style={styles.username}
              numberOfLines={1}
            >
              {post.username}
            </AppText>
            <AppText size="xs" color={Colors.textMuted}>
              {post.timeAgo}
            </AppText>
          </View>
          <View style={styles.channelRow}>
            <AppText size="xs" color={Colors.textMuted}>
              Posted in{" "}
            </AppText>
            <View style={styles.channelTag}>
              <AppText size="xs" weight="semiBold" color={Colors.primary}>
                {post.channel}
              </AppText>
            </View>
          </View>
        </View>
        <Pressable hitSlop={10}>
          <More size={FW(20)} color={Colors.textMuted} variant="TwoTone" />
        </Pressable>
      </View>

      {/* Title */}
      <AppText weight="bold" size="lg" style={styles.title}>
        {post.title}
      </AppText>

      {/* Image */}
      {post.image && (
        <View style={styles.postImageWrap}>
          <Image source={post.image} style={styles.postImage} resizeMode="cover" />
          {post.link && (
            <View style={styles.linkOverlay}>
              <Link2 size={FW(22)} color={Colors.white} variant="TwoTone" />
              <View style={styles.linkText}>
                <AppText size="sm" weight="semiBold" color={Colors.white} numberOfLines={1}>
                  {post.link.title}
                </AppText>
                <AppText size="xs" color={Colors.white + "B3"} numberOfLines={1}>
                  {post.link.url}
                </AppText>
              </View>
            </View>
          )}
        </View>
      )}

      {/* Body */}
      <AppText
        size="sm"
        color={Colors.textMuted}
        numberOfLines={3}
        style={styles.body}
      >
        {post.body}
      </AppText>

      {/* Footer */}
      <View style={styles.footer}>
        {/* Left — comments + share */}
        <View style={styles.footerLeft}>
          <View style={styles.commentGroup}>
            <MessageText
              size={FW(20)}
              color={Colors.textMuted}
              variant="Outline"
            />
            <AppText size="sm" color={Colors.textMuted} weight="medium">
              {post.comments}
            </AppText>
          </View>
          <Pressable hitSlop={10} onPress={onSharePress}>
            <Export size={FW(20)} color={Colors.textMuted} variant="TwoTone" />
          </Pressable>
        </View>

        {/* Right — votes */}
        <View style={styles.voteGroup}>
          <View style={styles.upvoteBtn}>
            <ArrowUp size={FW(13)} color={Colors.primary} variant="Linear" />
          </View>
          <AppText size="sm" weight="semiBold" color={Colors.textPrimary}>
            {post.upvotes}
          </AppText>
          <View style={styles.downvoteBtn}>
            <ArrowDown size={FW(13)} color={Colors.error} variant="Linear" />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: FW(20),
    paddingVertical: FH(18),
  },

  authorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: MS(10),
    marginBottom: FH(12),
  },
  authorMeta: { flex: 1, gap: 3 },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: MS(8),
    flexWrap: "wrap",
  },
  username: { flexShrink: 1 },
  channelRow: { flexDirection: "row", alignItems: "center" },
  channelTag: {
    // borderWidth: 1,
    // borderColor: Colors.primary + Opacity[30],
    backgroundColor: Colors.primaryLight,
    borderRadius: 5,
    paddingHorizontal: MS(7),
    paddingVertical: 2,
  },

  title: {
    marginBottom: FH(8),
    lineHeight: FH(24),
  },
  body: {
    lineHeight: FH(20),
    marginBottom: FH(4),
  },
  postImageWrap: {
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: FH(8),
  },
  postImage: {
    width: "100%",
    height: FH(160),
  },
  linkOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    gap: MS(10),
    backgroundColor: Colors.primary + "CC",
    paddingHorizontal: FW(14),
    paddingVertical: FH(10),
  },
  linkText: { flex: 1, gap: 2 },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: FH(14),
  },
  footerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: MS(20),
  },
  commentGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: MS(6),
  },

  voteGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: MS(7),
  },
  upvoteBtn: {
    width: FW(32),
    height: FW(32),
    borderRadius: FW(16),
    borderWidth: 1.5,
    borderColor: Colors.primary + "80",
    // backgroundColor: Colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  downvoteBtn: {
    width: FW(32),
    height: FW(32),
    borderRadius: FW(16),
    borderWidth: 1.5,
    borderColor: Colors.error + "80",
    // backgroundColor: Colors.error + "1A",
    alignItems: "center",
    justifyContent: "center",
  },
});
