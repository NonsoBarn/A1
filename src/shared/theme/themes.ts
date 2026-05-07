export const lightTheme = {
  // Surfaces
  background:   "#FFFFFF",
  card:         "#FFFFFF",
  cardAlt:      "#F5F5F5",
  input:        "#F5F5F5",

  // Text
  heading:      "#111111",
  text:         "#666666",
  textMuted:    "#999999",
  textLight:    "#BABABA",
  placeholder:  "#AAAAAA",

  // Icons
  icon:         "#111111",
  iconMuted:    "#999999",

  // Brand (same in both modes)
  primary:      "#6C5CE7",
  primaryLight: "#EDE9FE",
  active:       "#47EE5A",

  // Borders
  border:       "#F0F0F0",
  borderStrong: "#E0E0E0",

  // Chat bubbles
  sentBubble:     "#FFFFFF",
  sentBubbleText: "#111111",

  // Surfaces: tab bar, modals
  tabBar:       "#FFFFFF",

  // Semantic
  error:        "#FF3B30",
  white:        "#FFFFFF",
  black:        "#000000",
};

export const darkTheme: AppTheme = {
  // Surfaces
  background:   "#111111",
  card:         "#1A1A1A",
  cardAlt:      "#222222",
  input:        "#222222",

  // Text
  heading:      "#FFFFFF",
  text:         "#C7C7CC",
  textMuted:    "#8E8E93",
  textLight:    "#636366",
  placeholder:  "#636366",

  // Icons
  icon:         "#FFFFFF",
  iconMuted:    "#8E8E93",

  // Brand (same in both modes)
  primary:      "#6C5CE7",
  primaryLight: "#2D2860",
  active:       "#47EE5A",

  // Borders
  border:       "#2A2A2A",
  borderStrong: "#3A3A3C",

  // Chat bubbles
  sentBubble:     "#2A2A2A",
  sentBubbleText: "#FFFFFF",

  // Surfaces: tab bar, modals
  tabBar:       "#1A1A1A",

  // Semantic
  error:        "#FF3B30",
  white:        "#FFFFFF",
  black:        "#000000",
};

export type AppTheme = typeof lightTheme;
export type ThemeMode = "light" | "dark" | "system";
