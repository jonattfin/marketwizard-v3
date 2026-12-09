export type WatchlistItem = {
  id: string;
  name: string;
  description: string;
  ticker: string;
};

export type Watchlist = {
  id: string;
  name: string;
  items: WatchlistItem[];
};

export type WatchlistPage = {
  items: Watchlist[];
  nextCursor: string | null;
};
