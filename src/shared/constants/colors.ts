export const Colors = {
  // Brand
  primary: "#6C5CE7",       // purple — bubbles, accents, active states
  active: "#47EE5A",        // green — active tab indicator

  // Backgrounds
  bgWhite: "#FFFFFF",
  bgLight: "#F5F5F5",
  bgLighter: "#F2F2F2",
  primaryLight: "#EDE9FE",  // purple tint — chips, icon circles

  // Text
  textPrimary: "#111111",
  textSecondary: "#666666",
  textMuted: "#999999",
  textLight: "#BABABA",
  textPlaceholder: "#AAAAAA",

  // Borders & dividers
  border: "#F0F0F0",
  borderStrong: "#E0E0E0",

  // Semantic
  success: "#47EE5A",
  error: "#FF3B30",
  warning: "#FFCC00",

  // Avatar palette (initials backgrounds)
  avatarPurple: "#C4B5FD",
  avatarGreen: "#86EFAC",
  avatarRed: "#FCA5A5",
  avatarBlue: "#93C5FD",
  avatarOrange: "#FCD34D",

  // Send crypto screen
  ethBg: "#EDE9FE",
  sendBtnBg: "#C8F5CE",

  // FAB
  fabGreen: "#06530F",

  // Audio room card backgrounds
  cardPurple:    "#7977D0",
  cardYellow:    "#F5C518",
  cardGreen:     "#5DBA7A",
  cardDarkGreen: "#2A5A3A",

  // Misc
  white: "#FFFFFF",
  black: "#000000",
  transparent: "transparent",
};

// Hex opacity suffixes — append to any color string
// e.g. Colors.primary + Opacity[20] → "#6C5CE733"
export const Opacity: Record<number, string> = {
  5:  "0D",
  10: "1A",
  15: "26",
  20: "33",
  25: "40",
  30: "4D",
  40: "66",
  50: "80",
  60: "99",
  70: "B3",
  80: "CC",
  90: "E6",
  100: "FF",
};
