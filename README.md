# Frenlies

A Web3 social + messaging mobile app built with Expo. Users can browse community feeds, join live audio rooms, chat with contacts, and send crypto — all within a shared social graph.

---

## Quick Start

**Prerequisites:** Node.js 18+, Expo CLI, and either Xcode (iOS) or Android Studio (Android).

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npx expo start
```

From the terminal, press **`i`** to open in the iOS Simulator or **`a`** for Android Emulator. For a physical device, scan the QR code with the Expo Go app.

```bash
# Platform shortcuts
npm run ios       # iOS simulator directly
npm run android   # Android emulator directly
```

---

## Tech Stack

| Layer | Choice | Version |
|---|---|---|
| Framework | Expo | SDK 54 |
| Routing | Expo Router | v6 |
| Language | TypeScript | strict mode |
| Animations | react-native-reanimated | v4 |
| Icons | iconsax-react-native | latest |
| Font | Space Grotesk | all weights |
| Navigation | @react-navigation/bottom-tabs | v7 |
| Clipboard | expo-clipboard | — |

---

## Project Structure

```
app/                          ← Expo Router file-based routes (thin wrappers only)
  _layout.tsx                 ← Root stack: fonts, splash screen, ThemeProvider
  (app)/
    _layout.tsx               ← Tab layout with custom animated tab bar
    index.tsx                 ← Explore tab
    learn.tsx                 ← Learn tab
    wallet.tsx                ← Wallet tab
    activities.tsx            ← Activities tab
    more.tsx                  ← Chat list tab
  chat/
    [id].tsx                  ← Chat detail screen
    send-crypto.tsx           ← Send crypto route (modal fallback)

src/
  screens/                    ← All screen logic, colocated by feature
    tabs/
      ExploreScreen/          ← Feed + audio rooms, with all sub-components
      ChatListScreen/         ← Chat list + ChatRow
      ActivitiesScreen/
      _layout/
        CustomTabBar.tsx      ← Animated tab bar
    chat/
      ChatDetailScreen/       ← Chat UI, bubbles, floating action menu
      SendCryptoScreen/       ← Send crypto sheet
  shared/
    components/               ← AppText, AppButton, AppInput, Avatar
    constants/                ← Colors, typography tokens, profile images
    hooks/                    ← useKeyboard
    theme/                    ← ThemeProvider, useTheme, light/dark themes
    utils/                    ← Responsive helpers (FW, FH, FRF, MS)

assets/
  fonts/                      ← SpaceGrotesk-*.ttf (5 weights)
  images/
    profileImg/               ← 17 contact profile images
    Stock/                    ← Feed post images

documentation/
  DEV_GUIDE.md                ← In-depth developer reference
```

Route files in `app/` are intentionally thin — they only import and re-export from `src/screens/`. All logic lives in the screen implementation.

---

## Features Implemented

### Explore Screen
- **Feed tab** with post cards: author info, title, body, stock image with link preview overlay, comment count, and upvote/downvote controls
- **Audio rooms tab** with colored room cards, live listener stacks, and host info
- Smooth **crossfade transition** between tabs (both lists stay mounted; animated opacity swap at 400ms avoids the `numColumns` remount constraint)
- Collapsible header that shrinks and fades as the user scrolls
- **Sort modal** (bottom sheet): New / Trending / Controversial
- **Post options modal** (bottom sheet): Share, Follow, Block, Not interested — triggered from the share icon on any post card
- **Audio room modal** (full 90% bottom sheet): colored header matching the room card, participant grid, action bar (Leave, Request, React, Muted)
- **Audio room options modal**: three-dots menu inside the room modal — Share, Follow/Block host, Not interested in channel, Report

### Chat
- **Chat list** with contact avatars (real profile photos), last message preview, timestamp, and encrypted indicator (grey circle with lock icon) for DM chats
- **Chat detail screen**: per-contact header with name and encrypted badge, sent/received bubble layout, floating action menu (animated `AddCircle` rotates 45° to become close)
- **Send crypto sheet**: launched as a native `Modal` (`presentationStyle="pageSheet"`) from within the chat — consistent on both iOS and Android. Includes amount input with live ETH conversion, recipient address field with paste support, and available balance display

### Navigation & Routing
- Custom animated **tab bar**: active tab expands (`flex: 2`), shows a green dot + label; inactive tab collapses to icon only. Driven entirely by Reanimated shared values
- Route params pass `id` and `encrypted` flag into chat detail via `useLocalSearchParams`

### Dark Mode
- System-aware theming via `useColorScheme()` — no manual toggle required
- `ThemeProvider` at the root wraps the entire app; every component calls `useTheme()` to get the current theme object
- `lightTheme` and `darkTheme` share identical keys, so swapping is a single context value change
- `AppText` defaults its color to `theme.heading` — most text adapts automatically without explicit color props
- All screens, modals, tab bar, bubbles, inputs, and icons are fully themed

---

## Architecture Decisions

### Colocation
Screen-specific components, types, and data live inside the screen folder. A component only moves to `src/shared/` when it is used in two or more screens.

### Thin route files
`app/` files are wrappers — they import from `src/screens/` and do nothing else. This keeps routing concerns separate from UI logic and makes screens testable without the router.

### Responsive dimensions
All hardcoded dimensions are wrapped: `FW()` for widths, `FH()` for heights, `FRF()` for font sizes, `MS()` for gaps and spacing. The base design is 390 × 844 (iPhone 14). Exception: `borderRadius` fractions, `StyleSheet.hairlineWidth`, and `0` are never wrapped.

### Animations
`react-native-reanimated` is used exclusively — never `Animated` from React Native core. `useAnimatedKeyboard()` drives the floating chat menu so it rises smoothly with the keyboard on the UI thread. `Keyboard.addListener` (via `useKeyboard`) handles simpler `paddingBottom` avoidance in modals.

### Cross-platform modals
The Send Crypto screen uses React Native's `Modal` component with `presentationStyle="pageSheet"` rather than Expo Router navigation. This gives consistent sheet behaviour on both iOS and Android without relying on iOS-only presentation styles.

### Static image requires
Profile photos and stock images use static `require()` calls — Metro bundler needs to resolve image paths at build time, so dynamic string paths are not supported.

---

## Design System

### Color tokens

| Token | Light | Dark | Usage |
|---|---|---|---|
| `primary` | `#6C5CE7` | `#6C5CE7` | Purple — bubbles, accents |
| `active` | `#47EE5A` | `#47EE5A` | Green — active tab, FAB |
| `background` | `#FFFFFF` | `#111111` | Screen backgrounds |
| `card` | `#FFFFFF` | `#1A1A1A` | Modal sheets, floating menus |
| `cardAlt` / `input` | `#F5F5F5` | `#222222` | Input fields, icon containers |
| `heading` | `#111111` | `#FFFFFF` | Primary text |
| `textMuted` | `#999999` | `#8E8E93` | Secondary text, timestamps |
| `border` | `#F0F0F0` | `#2A2A2A` | Dividers, input borders |
| `icon` | `#111111` | `#FFFFFF` | Navigation and action icons |
| `primaryLight` | `#EDE9FE` | `#2D2860` | Purple tint — chips, convert circle |

Opacity suffixes are appended as hex strings via the `Opacity` map:
```ts
Colors.primary + Opacity[20]  // → "#6C5CE733"
```

### Typography

Space Grotesk is the only font. Weights: Light · Regular · Medium · SemiBold · Bold.

| Size key | px | Typical use |
|---|---|---|
| `xs` | 11 | Timestamps, labels |
| `sm` | 13 | Body, previews |
| `md` | 15 | Default |
| `lg` | 17 | Post titles |
| `2xl` | 24 | Screen headings |
| `4xl` | 36 | Large display text |

### Shared components

```tsx
// Text — defaults to theme.heading, inherits theme automatically
<AppText weight="semiBold" size="lg">Hello</AppText>

// Button
<AppButton title="Send" variant="primary" onPress={handleSend} loading={false} />

// Input — themed background, border, and placeholder automatically
<AppInput label="Amount" placeholder="0.00" keyboardType="decimal-pad" />

// Avatar — renders profile image if provided, falls back to initials
<Avatar initials="FP" color={Colors.avatarPurple} size={46} image={profileImg} />
```

---

## Linting

```bash
npm run lint
```

The project uses `eslint-config-expo` with TypeScript strict mode. No `console.log`, no unused imports, no hardcoded hex strings in component files.
