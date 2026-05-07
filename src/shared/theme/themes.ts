export const lightTheme = {
  // Backgrounds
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

  // Brand
  primary:      "#6C5CE7",
  primaryLight: "#EDE9FE",
  active:       "#47EE5A",

  // Borders
  border:       "#F0F0F0",
  divider:      "#F0F0F0",

  // Semantic
  success:      "#47EE5A",
  error:        "#FF3B30",
  warning:      "#FFCC00",

  // Misc
  white:        "#FFFFFF",
  black:        "#000000",
};

export type AppTheme = typeof lightTheme;
export type ThemeMode = "light" | "dark" | "system";
