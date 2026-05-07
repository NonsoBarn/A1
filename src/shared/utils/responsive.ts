import { Dimensions } from "react-native";

const { width: W, height: H } = Dimensions.get("window");

// Base design dimensions (iPhone 14 / 390×844)
const BASE_WIDTH  = 390;
const BASE_HEIGHT = 844;

export const SCREEN_WIDTH  = W;
export const SCREEN_HEIGHT = H;

/** Scale a horizontal dimension (width, horizontal padding/margin) */
export function FW(n: number): number {
  return (W / BASE_WIDTH) * n;
}

/**
 * Scale a vertical dimension (height, vertical padding/margin).
 * Moderated to 70% so tall phones don't over-inflate spacing.
 */
export function FH(n: number): number {
  const scale = H / BASE_HEIGHT;
  const moderated = 1 + (scale - 1) * 0.7;
  return moderated * n;
}

/**
 * Scale a font size. Clamped between 0.85× and 1.25× so text
 * never gets unreadably small or absurdly large.
 */
export function FRF(n: number): number {
  const scale = Math.min(W / BASE_WIDTH, H / BASE_HEIGHT);
  const clamped = Math.min(Math.max(scale, 0.85), 1.25);
  return Math.round(clamped * n);
}

/**
 * Scale spacing (gap, padding, margin).
 * factor controls how aggressively it scales (default 0.5 = moderate).
 */
export function MS(n: number, factor = 0.5): number {
  const scale = W / BASE_WIDTH;
  return n + (scale - 1) * factor * n;
}

/** Width as a percentage of screen width */
export function FWP(percent: number): number {
  return (W * percent) / 100;
}

/** Height as a percentage of screen height */
export function FHP(percent: number): number {
  return (H * percent) / 100;
}

// Device helpers
export const isSmallDevice  = () => W < 375;
export const isShortDevice  = () => H < 700;
export const isLargeDevice  = () => W >= 414;
export const isTablet       = () => W >= 768;
