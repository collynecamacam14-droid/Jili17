export interface Game {
  id: string;
  title: string;
  category: 'Slots' | 'Table' | 'Live' | 'Jackpot';
  image: string;
  provider: string;
  isHot?: boolean;
  isNew?: boolean;
}

export interface User {
  name: string;
  balance: number;
  currency: string;
}
