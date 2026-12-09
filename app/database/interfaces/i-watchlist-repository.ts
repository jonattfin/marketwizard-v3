import type {
  Watchlist,
  WatchlistItem,
  WatchlistPage,
} from "@/app/watchlist/types";

export interface IWatchlistRepository {
  fetchWatchlist(cursor: string): Promise<WatchlistPage>;

  createWatchlist(name: string): Promise<Watchlist>;

  updateWatchlist(id: string, name: string): Promise<void>;

  deleteWatchlist(id: string): Promise<void>;

  createWatchlistItem(
    watchlistId: string,
    symbol: string,
  ): Promise<WatchlistItem>;

  deleteWatchlistItem(
    watchlistId: string,
    watchlistItemId: string,
  ): Promise<void>;
}
