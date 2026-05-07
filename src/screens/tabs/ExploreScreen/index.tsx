import {
  Add,
  Menu,
  Microphone,
  MusicPlaylist,
  Notification,
  SearchNormal,
  Setting4,
} from "iconsax-react-native";
import { useState } from "react";
import { FlatList, Pressable, StyleSheet, View } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { SortModal } from "./components/SortModal";

import { AppText } from "@/src/shared/components";
import { Colors } from "@/src/shared/constants";
import { FH, FW, MS } from "@/src/shared/utils/responsive";
import { AudioRoomCard } from "./components/AudioRoomCard";
import { AudioRoomModal } from "./components/AudioRoomModal";
import { PostCard } from "./components/PostCard";
import { PostOptionsModal } from "./components/PostOptionsModal";
import { AUDIO_ROOMS, POSTS } from "./data";
import { AudioRoom, FeedTab, Post } from "./types";

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);
const FADE_DURATION = 400;

export default function ExploreScreen() {
  const [activeTab, setActiveTab] = useState<FeedTab>("feeds");
  const [showSort, setShowSort] = useState(false);
  const [sortBy, setSortBy] = useState<"new" | "trending" | "controversial">(
    "new",
  );
  const [selectedRoom, setSelectedRoom] = useState<AudioRoom | null>(null);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const scrollY = useSharedValue(0);
  const feedsOpacity = useSharedValue(1);
  const audioOpacity = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  const headerAnimStyle = useAnimatedStyle(() => ({
    height: interpolate(scrollY.value, [0, 70], [70, 0], Extrapolation.CLAMP),
    opacity: interpolate(scrollY.value, [0, 40], [1, 0], Extrapolation.CLAMP),
    overflow: "hidden",
  }));

  const feedsAnimStyle = useAnimatedStyle(() => ({
    opacity: feedsOpacity.value,
    pointerEvents: feedsOpacity.value > 0.5 ? "auto" : "none",
  }));

  const audioAnimStyle = useAnimatedStyle(() => ({
    opacity: audioOpacity.value,
    pointerEvents: audioOpacity.value > 0.5 ? "auto" : "none",
  }));

  const switchTab = (tab: FeedTab) => {
    if (tab === activeTab) return;
    setActiveTab(tab);
    if (tab === "audio") {
      feedsOpacity.value = withTiming(0, { duration: FADE_DURATION });
      audioOpacity.value = withTiming(1, { duration: FADE_DURATION });
    } else {
      audioOpacity.value = withTiming(0, { duration: FADE_DURATION });
      feedsOpacity.value = withTiming(1, { duration: FADE_DURATION });
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Collapsible header */}
      <Animated.View style={headerAnimStyle}>
        <View style={styles.header}>
          <Pressable hitSlop={8}>
            <Menu size={FW(26)} color={Colors.textPrimary} variant="Bulk" />
          </Pressable>

          <Pressable style={styles.searchBar}>
            <SearchNormal
              size={FW(16)}
              color={Colors.textMuted}
              variant="TwoTone"
            />
            <AppText size="sm" color={Colors.textMuted}>
              Search
            </AppText>
          </Pressable>

          <Pressable hitSlop={8} style={styles.bellWrap}>
            <Notification
              size={FW(26)}
              color={Colors.textPrimary}
              variant="TwoTone"
            />
            <View style={styles.badge}>
              <AppText color={Colors.textPrimary} style={styles.badgeText}>
                0
              </AppText>
            </View>
          </Pressable>
        </View>
      </Animated.View>

      {/* Tabs — always visible */}
      <View style={styles.tabRow}>
        <Pressable
          style={[
            styles.tab,
            activeTab === "feeds" ? styles.tabActive : styles.tabInactive,
          ]}
          onPress={() => switchTab("feeds")}
        >
          <MusicPlaylist
            size={FW(15)}
            color={
              activeTab === "feeds" ? Colors.textPrimary : Colors.textMuted
            }
            variant="TwoTone"
          />
          <AppText
            size="sm"
            weight="semiBold"
            color={
              activeTab === "feeds" ? Colors.textPrimary : Colors.textMuted
            }
          >
            Feeds
          </AppText>
        </Pressable>

        <Pressable
          style={[
            styles.tab,
            activeTab === "audio" ? styles.tabActive : styles.tabInactive,
          ]}
          onPress={() => switchTab("audio")}
        >
          <Microphone
            size={FW(15)}
            color={
              activeTab === "audio" ? Colors.textPrimary : Colors.textMuted
            }
            variant="TwoTone"
          />
          <AppText
            size="sm"
            weight="semiBold"
            color={
              activeTab === "audio" ? Colors.textPrimary : Colors.textMuted
            }
          >
            Audio rooms
          </AppText>
        </Pressable>

        <Pressable
          hitSlop={8}
          style={styles.filterBtn}
          onPress={() => setShowSort(true)}
        >
          <Setting4 size={FW(22)} color={Colors.textMuted} variant="TwoTone" />
        </Pressable>
      </View>

      <View style={styles.divider} />

      {/* Both lists mounted — crossfade between them */}
      <View style={styles.listsContainer}>
        <Animated.View style={[styles.listLayer, feedsAnimStyle]}>
          <AnimatedFlatList
            data={POSTS as any}
            keyExtractor={(item: any) => item.id}
            renderItem={({ item }: any) => (
              <PostCard
                post={item}
                onSharePress={() => setSelectedPost(item)}
              />
            )}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            onScroll={scrollHandler}
            scrollEventThrottle={16}
          />
        </Animated.View>

        <Animated.View style={[styles.listLayer, audioAnimStyle]}>
          <AnimatedFlatList
            data={AUDIO_ROOMS as any}
            keyExtractor={(item: any) => item.id}
            numColumns={2}
            renderItem={({ item }: any) => (
              <AudioRoomCard
                room={item}
                onPress={() => setSelectedRoom(item)}
              />
            )}
            columnWrapperStyle={styles.columnWrapper}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.audioListContent}
            onScroll={scrollHandler}
            scrollEventThrottle={16}
          />
        </Animated.View>
      </View>

      {/* FAB */}
      <Pressable style={styles.fab}>
        <View style={styles.fabIconShadow}>
          {activeTab === "feeds" ? (
            <Add size={FW(28)} color={Colors.white} variant="Outline" />
          ) : (
            <Microphone size={FW(26)} color={Colors.white} variant="TwoTone" />
          )}
        </View>
      </Pressable>

      <SortModal
        visible={showSort}
        selected={sortBy}
        onSelect={setSortBy}
        onClose={() => setShowSort(false)}
      />

      <AudioRoomModal
        room={selectedRoom}
        onClose={() => setSelectedRoom(null)}
      />

      <PostOptionsModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bgWhite },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: FW(20),
    paddingTop: FH(6),
    paddingBottom: FH(14),
    gap: MS(12),
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: MS(8),
    borderWidth: 1.5,
    // backgroundColor: Colors.bgLighter,
    borderColor: Colors.bgLighter,
    borderRadius: 32,
    paddingHorizontal: FW(16),
    paddingVertical: FH(11),
    marginHorizontal: FW(74),
  },
  bellWrap: {
    position: "relative",
    width: FW(32),
    height: FW(32),
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    top: -2,
    right: -2,
    width: FW(16),
    height: FW(16),
    borderRadius: FW(8),
    backgroundColor: Colors.active,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    fontSize: 9,
    fontFamily: "SpaceGrotesk-Bold",
    lineHeight: 10,
  },

  tabRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: FW(20),
    paddingTop: FH(10),
    paddingBottom: FH(14),
    gap: MS(8),
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    gap: MS(6),
    borderRadius: 32,
    paddingHorizontal: FW(16),
    paddingVertical: FH(9),
  },
  tabActive: {
    backgroundColor: Colors.active,
  },
  tabInactive: {
    backgroundColor: Colors.bgWhite,
    borderWidth: 1.5,
    borderColor: Colors.active,
  },
  filterBtn: {
    marginLeft: "auto" as any,
  },

  divider: { height: 1, backgroundColor: Colors.border },
  separator: { height: 1, backgroundColor: Colors.border },

  listsContainer: { flex: 1 },
  listLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  listContent: { paddingBottom: FH(100) },
  audioListContent: { paddingHorizontal: FW(14), paddingBottom: FH(100) },
  columnWrapper: { gap: 0 },

  fabIconShadow: {
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
  },

  fab: {
    position: "absolute",
    bottom: FH(28),
    right: FW(20),
    width: FW(54),
    height: FW(54),
    borderRadius: FW(27),
    backgroundColor: Colors.active,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 8,
  },
});
