export type GameArtType = 'auction' | 'mystery' | 'draft' | 'higher' | 'trivia';
export type GameColor = 'green' | 'purple' | 'orange' | 'blue' | 'pink';

export type Game = {
  id: string;
  name: string;
  desc: string;
  tag: string;
  color: GameColor;
  players: string;
  time: string;
  art: GameArtType;
};

export const GAMES: Game[] = [
  {
    id: 'auction',
    name: 'Futbol Müzayedesi',
    desc: 'Bütçeni yönet. Efsane kadroyu kur.',
    tag: 'STRATEJİ',
    color: 'green',
    players: '1.248',
    time: '5 dk',
    art: 'auction',
  },
  {
    id: 'who',
    name: 'Ben Kimim?',
    desc: 'İpuçlarını birleştir, yıldızı bul.',
    tag: 'TAHMİN',
    color: 'purple',
    players: '864',
    time: '3 dk',
    art: 'mystery',
  },
  {
    id: 'draft',
    name: 'Draft Savaşı',
    desc: 'Sırayla seç. En iyi 11 senin olsun.',
    tag: 'STRATEJİ',
    color: 'orange',
    players: '612',
    time: '4 dk',
    art: 'draft',
  },
  {
    id: 'higher',
    name: 'Yüksek mi, Düşük mü?',
    desc: 'İçgüdülerine ne kadar güveniyorsun?',
    tag: 'TAHMİN',
    color: 'blue',
    players: '428',
    time: '2 dk',
    art: 'higher',
  },
  {
    id: 'trivia',
    name: 'Bilgi Düellosu',
    desc: 'Bilgin konuşsun. Rakibin sussun.',
    tag: 'BİLGİ',
    color: 'pink',
    players: '956',
    time: '3 dk',
    art: 'trivia',
  },
];

export const CATEGORIES = ['Tümü', 'Futbol', 'Bilgi', 'Yakında'] as const;
export type Category = (typeof CATEGORIES)[number];

export const RECENT_DUELS = [
  { name: 'Müzayede', who: 'mertinho', score: '453 – 438', win: true },
  { name: 'Bilgi Düellosu', who: 'eceplays', score: '4 – 5', win: false },
  { name: 'Müzayede', who: 'selin.exe', score: '461 – 442', win: true },
] as const;

export const PROFILE_NAME = 'Demir Yılmaz';
