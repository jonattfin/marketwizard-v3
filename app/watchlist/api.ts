import { apiFetch } from "@/shared/api";
import type { Watchlist, WatchlistItem, WatchlistPage } from "./types";

export const watchlistApi = {
  fetchPage(cursor: string): Promise<WatchlistPage> {
    return apiFetch(`/api/watchlist?cursor=${encodeURIComponent(cursor)}`);
  },

  create(name: string): Promise<Watchlist> {
    return apiFetch("/api/watchlist", {
      method: "POST",
      body: JSON.stringify({ name }),
    });
  },

  update(id: string, name: string): Promise<{ updated: true }> {
    return apiFetch("/api/watchlist", {
      method: "PUT",
      body: JSON.stringify({ id, name }),
    });
  },

  remove(id: string): Promise<{ deleted: true }> {
    return apiFetch("/api/watchlist", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });
  },

  createItem(watchlistId: string, ticker: string): Promise<WatchlistItem> {
    return apiFetch("/api/watchlist-item", {
      method: "POST",
      body: JSON.stringify({ watchlistId, ticker }),
    });
  },

  removeItem(watchlistId: string, itemId: string): Promise<{ deleted: true }> {
    return apiFetch("/api/watchlist-item", {
      method: "DELETE",
      body: JSON.stringify({ id: watchlistId, itemId }),
    });
  },
};
