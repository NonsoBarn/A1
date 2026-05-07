# Frenlies — Developer Guide

## 1. Project Overview

Frenlies is a Web3 social + messaging app built with Expo. Users can chat, send crypto, and flaunt NFTs within their social graph.

**Stack:** Expo SDK 54 · React Native · Expo Router v6 · TypeScript · Reanimated 3 · iconsax-react-native · Space Grotesk

---

## 2. Folder Structure

```
app/                          ← Expo Router file-based routes (thin wrappers)
  _layout.tsx                 ← Root stack (fonts, splash, stack screens)
  (app)/
    _layout.tsx               ← Tab layout with custom animated tab bar
    index.tsx                 ← Explore tab
    learn.tsx                 ← Learn tab
    wallet.tsx                ← Wallet tab
    activities.tsx            ← Activities tab
    more.tsx                  ← Chat list tab
  chat/
    [id].tsx                  ← Chat detail screen
    send-crypto.tsx           ← Send crypto modal

src/
  screens/                    ← Screen logic, colocated by feature
    tabs/                     ← Tab screen implementations
    chat/                     ← Chat-related implementations
  shared/
    components/               ← Reusable UI: AppText, AppButton, AppInput, Avatar
    constants/                ← Colors, typography tokens
    utils/                    ← Responsive helpers
    hooks/                    ← Shared hooks (useKeyboard)

assets/
  fonts/                      ← SpaceGrotesk-*.ttf
  images/                     ← App images (Ethereum (ETH).png, etc.)

constants/                    ← Re-exports only — do not add new code
documentation/                ← This file
CLAUDE.md                     ← Rules for AI-assisted development
```

---

## 3. Routing

Expo Router uses file-based routing. Route files in `app/` should be thin wrappers.

### Route Table
| File | Route | Type |
|------|-------|------|
| `app/(app)/index.tsx` | `/` | Tab — Explore |
| `app/(app)/learn.tsx` | `/learn` | Tab — Learn |
| `app/(app)/wallet.tsx` | `/wallet` | Tab — Wallet |
| `app/(app)/activities.tsx` | `/activities` | Tab — Activities |
| `app/(app)/more.tsx` | `/more` | Tab — Chat list |
| `app/chat/[id].tsx` | `/chat/:id` | Stack — Chat detail |
| `app/chat/send-crypto.tsx` | `/chat/send-crypto` | Modal |

### Navigation
```typescript
import { router } from "expo-router";

router.push("/chat/1");
router.push("/chat/send-crypto?name=Frame%20Pivot%20Base");
router.back();
```

---

## 4. Colocation Pattern

Each screen owns its sub-components. Only move to `src/shared/` when reused in 2+ places.

```
src/screens/chat/ChatDetailScreen/
  index.tsx          ← Screen root
  components/
    SentBubble.tsx
    ReceivedBubble.tsx
  hooks/
    useMenuAnimation.ts
  types.ts
```

Route file becomes a thin wrapper:
```typescript
// app/chat/[id].tsx
export { default } from "@/src/screens/chat/ChatDetailScreen";
```

---

## 5. Colors & Typography

### Colors
All color tokens live in `src/shared/constants/colors.ts`.

```typescript
import { Colors, Opacity } from "@/src/shared/constants";

// Usage
backgroundColor: Colors.primary
color: Colors.textMuted
borderColor: Colors.border

// With opacity
backgroundColor: Colors.primary + Opacity[20]  // → "#6C5CE733"
```

**Key tokens:**
| Token | Value | Use |
|-------|-------|-----|
| `Colors.primary` | `#6C5CE7` | Purple — bubbles, accents |
| `Colors.active` | `#47EE5A` | Green — active tab |
| `Colors.bgLight` | `#F5F5F5` | Input/card backgrounds |
| `Colors.border` | `#F0F0F0` | Dividers, borders |
| `Colors.primaryLight` | `#EDE9FE` | Purple tint — chips, icon circles |

### Typography
```typescript
import { Fonts, FontSizes } from "@/src/shared/constants";

fontFamily: Fonts.bold       // SpaceGrotesk-Bold
fontSize: FontSizes.md       // 15
fontSize: FontSizes["2xl"]   // 24
```

**Font scale:** xs(11) · sm(13) · md(15) · lg(17) · xl(20) · 2xl(24) · 3xl(30) · 4xl(36) · 5xl(48)

---

## 6. Responsive Utilities

All hardcoded dimensions must be wrapped. Base design is **390 × 844** (iPhone 14).

```typescript
import { FW, FH, FRF, MS, FWP, FHP } from "@/src/shared/utils/responsive";

// Horizontal dimension (width, horizontal padding)
width: FW(160)

// Vertical dimension (height, vertical padding) — moderated 70%
height: FH(56)

// Font size — clamped 0.85×–1.25×
fontSize: FRF(16)

// Spacing — gap, padding, margin (moderate scaling, factor 0.5)
gap: MS(12)
paddingHorizontal: MS(20)

// Percentages
width: FWP(50)    // 50% of screen width
height: FHP(30)   // 30% of screen height
```

**Device helpers:**
```typescript
import { isSmallDevice, isTablet } from "@/src/shared/utils/responsive";
```

---

## 7. Shared Components

Import from the barrel:
```typescript
import { AppText, AppButton, AppInput, Avatar } from "@/src/shared/components";
```

### AppText
```typescript
<AppText weight="bold" size="2xl" color={Colors.primary}>
  Heading
</AppText>

// Defaults: weight="regular", size="md", color=Colors.textPrimary
```

### AppButton
```typescript
<AppButton
  title="Send"
  variant="primary"     // primary | secondary | outline | ghost
  size="md"             // sm | md | lg
  onPress={handleSend}
  loading={isSending}
  disabled={!isValid}
/>
```

| Variant | Background | Text |
|---------|-----------|------|
| `primary` | `#6C5CE7` purple | white |
| `secondary` | `#47EE5A` green | black |
| `outline` | transparent | purple, purple border |
| `ghost` | transparent | purple, no border |

### AppInput
```typescript
<AppInput
  label="Amount"
  placeholder="0.00"
  keyboardType="decimal-pad"
  error={errors.amount}
  rightElement={<Text>ETH</Text>}
/>
```

### Avatar
```typescript
<Avatar
  initials="FP"
  color={Colors.avatarPurple}
  size={46}              // optional, default 46
/>
```

---

## 8. Keyboard Handling

### In modals (send-crypto pattern)
Use the `useKeyboard` hook which returns the current keyboard height:

```typescript
import { useKeyboard } from "@/src/shared/hooks";

const keyboardHeight = useKeyboard();

<View style={[styles.container, { paddingBottom: keyboardHeight }]}>
  <ScrollView>...</ScrollView>
  <Footer />    {/* lifts with keyboard */}
</View>
```

### In chat screens (animated)
Use `useAnimatedKeyboard` from Reanimated so the floating menu rises smoothly:

```typescript
const keyboard = useAnimatedKeyboard();

const menuStyle = useAnimatedStyle(() => ({
  bottom: Math.max(72, 40 + keyboard.height.value),
}));
```

---

## 9. Icons

Always verify icon names exist before using them:
```bash
grep -i "IconName" node_modules/iconsax-react-native/dist/index.d.ts
```

```typescript
import { Send2, ArrowLeft, AddCircle } from "iconsax-react-native";

<Send2 size={22} color={Colors.primary} variant="TwoTone" />
```

**Variant guide:**
- `TwoTone` — default, inactive states
- `Outline` — secondary actions
- `Bold` — active, emphasis
- `Bulk` — filled with opacity layer (e.g. AddCircle when active)

---

## 10. Animations

Use `react-native-reanimated` exclusively — never `Animated` from React Native core.

```typescript
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  useAnimatedKeyboard,
} from "react-native-reanimated";

const rotation = useSharedValue(0);

const iconStyle = useAnimatedStyle(() => ({
  transform: [{ rotate: `${rotation.value}deg` }],
}));

// Trigger
rotation.value = withTiming(45, { duration: 250, easing: Easing.out(Easing.cubic) });
```

---

## 11. Tab Bar

The custom animated tab bar lives in `app/(app)/_layout.tsx`.

- **Active tab:** `flex: 2`, green dot (`Colors.active`) + label, label fades in
- **Inactive tab:** `flex: 1`, TwoTone icon fades in, label fades out
- All animations driven by Reanimated `useSharedValue` per tab item
- Tab names: `index` · `learn` · `wallet` · `activities` · `more`

---

## 12. Code Conventions

| Rule | Detail |
|------|--------|
| Path alias | `@/` maps to project root — never use `../../` |
| Touch handling | `Pressable` only — never `TouchableOpacity` |
| Dimensions | Wrap with `FW()`, `FH()`, `FRF()`, `MS()` |
| Colors | `Colors.*` tokens only — no hardcoded hex |
| Comments | Only the "why" — never the "what" |
| Imports | Barrel exports (`@/src/shared/components`, not individual files) |
| `console.log` | Remove before committing |
