/** Figma Make App.tsx `players` — tek cihaz auction demosu */

export type AuctionPlayer = {
  name: string;
  position: string;
  rating: number;
  country: string;
  number: number;
};

export const AUCTION_PLAYERS: AuctionPlayer[] = [
  { name: 'Rafael Costa', position: 'FORVET', rating: 92, country: 'Brezilya', number: 9 },
  { name: 'Leo Moretti', position: 'ORTA SAHA', rating: 89, country: 'İtalya', number: 10 },
  { name: 'Emir Yılmaz', position: 'KALECİ', rating: 87, country: 'Türkiye', number: 1 },
  { name: 'Noah Laurent', position: 'DEFANS', rating: 91, country: 'Fransa', number: 4 },
  { name: 'Kai Richter', position: 'FORVET', rating: 88, country: 'Almanya', number: 11 },
  { name: 'Diego Silva', position: 'ORTA SAHA', rating: 94, country: 'Portekiz', number: 8 },
  { name: 'Arda Demir', position: 'DEFANS', rating: 86, country: 'Türkiye', number: 3 },
  { name: 'Luca Rossi', position: 'FORVET', rating: 90, country: 'İtalya', number: 7 },
  { name: 'Alex Morgan', position: 'ORTA SAHA', rating: 85, country: 'İngiltere', number: 6 },
  { name: 'Sami Haddad', position: 'KALECİ', rating: 88, country: 'Fas', number: 12 },
];

export const AUCTION_BUDGET = 20;
export const AUCTION_SQUAD_SIZE = 5;
export const AUCTION_ROUND_SECONDS = 12;
export const AUCTION_MATCHING_MS = 2400;
export const AUCTION_GAME_NAME = 'Futbol Müzayedesi';
export const AUCTION_DEFAULT_OPPONENT = 'Deniz';

export function opponentInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}
