export const theme = {
  colors: {
    mint: '#c3f180',
    mintPressed: '#b3e06e',
    background: '#151716',
    backgroundAlt: '#151916',
    backgroundElevated: '#1c1f1e',
    surface: '#222625',
    surfaceSoft: 'rgba(255, 255, 255, 0.04)',
    text: '#ffffff',
    muted: '#9ca3af',
    mutedStrong: '#6b7280',
    border: 'rgba(255, 255, 255, 0.12)',
    borderFocus: 'rgba(195, 241, 128, 0.55)',
    danger: '#f87171',
    glow: 'rgba(195, 241, 128, 0.12)',
    hardShadow: '#0a0c0f',
  },
  fonts: {
    display: 'BarlowCondensed_700Bold',
    displayBlack: 'BarlowCondensed_800ExtraBold',
    body: 'DMSans_400Regular',
    bodyMedium: 'DMSans_500Medium',
    bodySemiBold: 'DMSans_600SemiBold',
    bodyBold: 'DMSans_700Bold',
  },
  spacing: {
    xs: 8,
    sm: 12,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  radius: {
    sm: 10,
    md: 14,
    lg: 18,
  },
} as const;

export type Theme = typeof theme;
