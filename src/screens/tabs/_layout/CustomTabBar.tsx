import { type BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Radar2, MenuBoard, Trade, Activity, MessageText, type Icon } from "iconsax-react-native";
import { useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Fonts } from "@/constants/typography";
import { useTheme } from "@/src/shared/theme";

const ACTIVE_GREEN = "#47EE5A";
const DURATION = 300;
const EASING = Easing.out(Easing.cubic);

type TabName = "index" | "learn" | "wallet" | "activities" | "more";

type TabItem = {
  name: TabName;
  label: string;
  Icon: Icon;
};

export const TABS: TabItem[] = [
  { name: "index",      label: "Explore",    Icon: Radar2 },
  { name: "learn",      label: "Learn",      Icon: MenuBoard },
  { name: "wallet",     label: "Wallet",     Icon: Trade },
  { name: "activities", label: "Activities", Icon: Activity },
  { name: "more",       label: "Chat",       Icon: MessageText },
];

function TabBarItem({
  tab,
  isFocused,
  onPress,
}: {
  tab: TabItem;
  isFocused: boolean;
  onPress: () => void;
}) {
  const { Icon, label } = tab;
  const theme = useTheme();

  const flex = useSharedValue(isFocused ? 2 : 1);
  const labelOpacity = useSharedValue(isFocused ? 1 : 0);
  const iconOpacity = useSharedValue(isFocused ? 0 : 1);

  useEffect(() => {
    flex.value = withTiming(isFocused ? 2 : 1, { duration: DURATION, easing: EASING });
    labelOpacity.value = withTiming(isFocused ? 1 : 0, { duration: DURATION, easing: EASING });
    iconOpacity.value = withTiming(isFocused ? 0 : 1, { duration: DURATION, easing: EASING });
  }, [isFocused]);

  const containerStyle = useAnimatedStyle(() => ({ flex: flex.value }));
  const labelStyle = useAnimatedStyle(() => ({ opacity: labelOpacity.value }));
  const iconStyle = useAnimatedStyle(() => ({ opacity: iconOpacity.value }));

  return (
    <Animated.View style={[styles.tabItem, containerStyle]}>
      <Pressable onPress={onPress} style={styles.pressable}>
        <Animated.View style={[StyleSheet.absoluteFill, styles.center, iconStyle]}>
          <Icon size={22} color={theme.icon} variant="TwoTone" />
        </Animated.View>
        <Animated.View style={[StyleSheet.absoluteFill, styles.center, labelStyle]}>
          <View style={styles.activeContent}>
            <View style={styles.dot} />
            <Text style={[styles.activeLabel, { color: theme.heading }]}>{label}</Text>
          </View>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

export function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const theme = useTheme();

  return (
    <View style={[styles.tabBar, { backgroundColor: theme.tabBar, paddingBottom: insets.bottom || 12 }]}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const tab = TABS.find((t) => t.name === route.name);
        if (!tab) return null;

        const onPress = () => {
          const event = navigation.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
          if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name);
        };

        return (
          <TabBarItem key={route.key} tab={tab} isFocused={isFocused} onPress={onPress} />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: "row",
    paddingTop: 12,
    borderTopWidth: 0,
    elevation: 0,
  },
  pressable: { flex: 1, height: 44 },
  tabItem: { height: 44, overflow: "hidden" },
  center: { alignItems: "center", justifyContent: "center" },
  activeContent: { flexDirection: "row", alignItems: "center", gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: ACTIVE_GREEN },
  activeLabel: { fontFamily: Fonts.semiBold, fontSize: 15 },
});
