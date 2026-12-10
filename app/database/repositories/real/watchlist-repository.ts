import { and, asc, eq, inArray } from "drizzle-orm";
import { getDatabase } from "@/app/database/db";
import type { IWatchlistRepository } from "@/app/database/interfaces/i-watchlist-repository";
import { watchlistItems, watchlists } from "@/app/database/schema";
import type {
  Watchlist,
  WatchlistItem,
  WatchlistPage,
} from "@/app/watchlist/types";

export class WatchlistRepository implements IWatchlistRepository {
  async fetchWatchlist(cursor: string): Promise<WatchlistPage> {
    const pageSize = 2;
    const offset = Number.parseInt(cursor, 10);
    const database = getDatabase();
    const rows = await database
      .select({ id: watchlists.id, name: watchlists.name })
      .from(watchlists)
      .orderBy(asc(watchlists.createdAt), asc(watchlists.id))
      .limit(pageSize + 1)
      .offset(offset);
    const pageRows = rows.slice(0, pageSize);
    const ids = pageRows.map(({ id }) => id);
    const itemRows = ids.length
      ? await database
          .select({
            id: watchlistItems.id,
            watchlistId: watchlistItems.watchlistId,
            name: watchlistItems.name,
            description: watchlistItems.description,
            ticker: watchlistItems.ticker,
          })
          .from(watchlistItems)
          .where(inArray(watchlistItems.watchlistId, ids))
          .orderBy(asc(watchlistItems.createdAt), asc(watchlistItems.id))
      : [];
    const itemsByWatchlist = new Map<string, WatchlistItem[]>();

    for (const item of itemRows) {
      const { watchlistId, ...watchlistItem } = item;
      const items = itemsByWatchlist.get(watchlistId) ?? [];
      items.push(watchlistItem);
      itemsByWatchlist.set(watchlistId, items);
    }

    return {
      items: pageRows.map(({ id, name }) => ({
        id,
        name,
        items: itemsByWatchlist.get(id) ?? [],
      })),
      nextCursor:
        rows.length > pageSize ? (offset + pageSize).toString() : null,
    };
  }

  async createWatchlist(name: string): Promise<Watchlist> {
    const database = getDatabase();
    const [watchlist] = await database
      .insert(watchlists)
      .values({ name })
      .returning({ id: watchlists.id, name: watchlists.name });

    return { ...watchlist, items: [] };
  }

  async updateWatchlist(id: string, name: string): Promise<void> {
    const database = getDatabase();
    await database
      .update(watchlists)
      .set({ name })
      .where(eq(watchlists.id, id));
  }

  async deleteWatchlist(id: string): Promise<void> {
    const database = getDatabase();
    await database.delete(watchlists).where(eq(watchlists.id, id));
  }

  async createWatchlistItem(
    watchlistId: string,
    symbol: string,
  ): Promise<WatchlistItem> {
    const database = getDatabase();
    const [item] = await database
      .insert(watchlistItems)
      .values({
        watchlistId,
        name: symbol,
        description: "",
        ticker: symbol,
      })
      .returning({
        id: watchlistItems.id,
        name: watchlistItems.name,
        description: watchlistItems.description,
        ticker: watchlistItems.ticker,
      });

    return item;
  }

  async deleteWatchlistItem(
    watchlistId: string,
    watchlistItemId: string,
  ): Promise<void> {
    const database = getDatabase();
    await database
      .delete(watchlistItems)
      .where(
        and(
          eq(watchlistItems.watchlistId, watchlistId),
          eq(watchlistItems.id, watchlistItemId),
        ),
      );
  }
}
