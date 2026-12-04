export type FriendColor = 'purple' | 'orange' | 'green' | 'blue';

export type Friend = {
  name: string;
  handle: string;
  initials: string;
  color: FriendColor;
  status: string;
  wins: number;
  points: string;
};

/** Figma Make App.tsx `friends` + kart istatistikleri */
export const FRIENDS: Friend[] = [
  {
    name: 'Ece',
    handle: 'eceplays',
    initials: 'EC',
    color: 'purple',
    status: 'Oyuna hazır',
    wins: 32,
    points: '1.640',
  },
  {
    name: 'Mert',
    handle: 'mertinho',
    initials: 'ME',
    color: 'orange',
    status: 'Müzayedede',
    wins: 24,
    points: '1.250',
  },
  {
    name: 'Selin',
    handle: 'selin.exe',
    initials: 'SE',
    color: 'green',
    status: 'Oyuna hazır',
    wins: 24,
    points: '1.250',
  },
  {
    name: 'Can',
    handle: 'cankick',
    initials: 'CA',
    color: 'blue',
    status: '12 dk önce',
    wins: 24,
    points: '1.250',
  },
];

export const DEMO_ROOM_CODE = '2G-X7K9';

export const FRIEND_AVATAR: Record<
  FriendColor,
  { bg: string; ink: string }
> = {
  green: { bg: '#bfd3a1', ink: '#30372a' },
  purple: { bg: '#b3a0d0', ink: '#34224a' },
  orange: { bg: '#d5a585', ink: '#543322' },
  blue: { bg: '#98b4d2', ink: '#233950' },
};
