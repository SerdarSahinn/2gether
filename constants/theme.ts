export const theme = {
  colors: {
    mint: '#c3f180',
    background: '#151716',
    text: '#ffffff',
    muted: '#9ca3af',
  },
} as const;

export type Theme = typeof theme;
