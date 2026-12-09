import type { IWatchlistRepository } from "@/app/database/interfaces/i-watchlist-repository";
import type {
  WatchListPageType,
  WatchListType,
  WatchlistItemType,
} from "@/shared/types";

export class WatchlistRepository implements IWatchlistRepository {
  async fetchWatchlist(_cursor: string): Promise<WatchListPageType> {
    return { items: [], nextCursor: null };
  }

  async createWatchlist(name: string): Promise<WatchListType> {
    return { id: "", name, items: [] };
  }

  async updateWatchlist(_id: string, _name: string): Promise<void> {}

  async deleteWatchlist(_id: string): Promise<void> {}

  async createWatchlistItem(
    _watchlistId: string,
    symbol: string,
  ): Promise<WatchlistItemType> {
    return { id: "", name: symbol, description: "", ticker: symbol };
  }

  async deleteWatchlistItem(
    _watchlistId: string,
    _watchlistItemId: string,
  ): Promise<void> {}
}
