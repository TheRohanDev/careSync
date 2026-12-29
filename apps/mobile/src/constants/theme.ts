export const PALETTE = {
  lavender: "#E5E3F7",
  indigo: "#5E4CE6",
  pink: "#FF9EB5",
  pinkDark: "#3B1E2E",
  white: "#FFFFFF",
  ink: "#1F1F2E",
  inkMuted: "#6B6B80",
  inkSubtle: "#8E8EA0",
  darkBg: "#12121A",
  darkSurface: "#1E1E2C",
  darkText: "#F5F5F5",
  darkMuted: "#A3A3B5",
  darkPinkText: "#FCE7F3",
} as const;

export const RADIUS = {
  sm: 12,
  md: 20,
  lg: 28,
  pill: 999,
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
} as const;

export function getThemeColors(darkMode: boolean) {
  return {
    bg: darkMode ? PALETTE.darkBg : PALETTE.white,
    onboardingBg: darkMode ? PALETTE.darkBg : PALETTE.lavender,
    surface: darkMode ? PALETTE.darkSurface : PALETTE.white,
    heroBg: darkMode ? PALETTE.pinkDark : PALETTE.pink,
    heroFg: darkMode ? PALETTE.darkPinkText : PALETTE.ink,
    text: darkMode ? PALETTE.darkText : PALETTE.ink,
    muted: darkMode ? PALETTE.darkMuted : PALETTE.inkMuted,
    subtle: darkMode ? PALETTE.darkMuted : PALETTE.inkSubtle,
    primary: PALETTE.indigo,
    onPrimary: PALETTE.white,
    heroButtonBg: PALETTE.white,
    heroButtonFg: PALETTE.ink,
  };
}
