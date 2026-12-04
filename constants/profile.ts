/** Demo stats/chrome only — never use as the signed-in user's identity. */
export const PROFILE_DEFAULTS = {
  motto: 'Oyunun sosyal tarafı.',
  mottoFallback: 'İyi olan kazansın.',
  level: 8,
  joined: "2GETHER'de rekabette",
  xpCurrent: 1250,
  xpNext: 1500,
  xpLabel: '1.250 / 1.500 XP',
  xpRemain: 'Sonraki seviyeye 250 XP',
  xpProgress: 0.83,
  season: 'SEZON 01',
  rank: '#128',
  rankNote: 'Türkiye sıralaması',
} as const;

export const PROFILE_STATS = [
  { value: '38', label: 'Oynanan maç', hint: 'Bu ay +8' },
  { value: '24', label: 'Galibiyet', hint: '3 maçlık seri' },
  { value: '%68', label: 'Kazanma oranı', hint: 'İlk %12' },
  { value: '1.250', label: 'Toplam puan', hint: '↑ 140 puan' },
] as const;

export const PROFILE_FORM = ['G', 'G', 'M', 'G', 'G'] as const;

export const PROFILE_FAVORITE_GAME = {
  name: 'Futbol Müzayedesi',
  rate: '%74',
} as const;

export type AchievementTone = 'green' | 'orange' | 'purple';

export const PROFILE_ACHIEVEMENTS: {
  icon: 'trophy' | 'flash' | 'people';
  name: string;
  tone: AchievementTone;
}[] = [
  { icon: 'trophy', name: 'İlk zafer', tone: 'green' },
  { icon: 'flash', name: 'Alev aldın', tone: 'orange' },
  { icon: 'people', name: 'Sosyal kelebek', tone: 'purple' },
];

export const PROFILE_HISTORY = [
  { name: 'Müzayede', who: 'mertinho', score: '453 – 438', win: true },
  { name: 'Bilgi Düellosu', who: 'eceplays', score: '4 – 5', win: false },
  { name: 'Müzayede', who: 'selin.exe', score: '461 – 442', win: true },
] as const;
