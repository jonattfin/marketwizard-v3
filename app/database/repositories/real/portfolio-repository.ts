import { and, asc, count, desc, eq, isNull } from "drizzle-orm";
import { getDatabase } from "@/app/database/db";
import type { IPortfolioRepository } from "@/app/database/interfaces/i-portfolio-repository";
import {
  lazyPortfolios,
  portfolioSnapshots,
  portfolios,
} from "@/app/database/schema";
import type {
  LazyPortfolioType,
  PortfolioPerformanceType,
  PortfoliosAreaType,
  PortfolioType,
} from "@/shared/types";

export class PortfolioRepository implements IPortfolioRepository {
  async fetchLazyPortfolios(
    pageNumber: number,
    pageSize: number,
  ): Promise<[number, LazyPortfolioType[]]> {
    const database = getDatabase();
    const offset = (pageNumber - 1) * pageSize;
    const [countRows, rows] = await Promise.all([
      database.select({ count: count() }).from(lazyPortfolios),
      database
        .select({ data: lazyPortfolios.data })
        .from(lazyPortfolios)
        .orderBy(asc(lazyPortfolios.id))
        .limit(pageSize)
        .offset(offset),
    ]);

    return [countRows[0]?.count ?? 0, rows.map(({ data }) => data)];
  }

  async fetchLazyPortfolioById(
    id: number,
  ): Promise<LazyPortfolioType | undefined> {
    const database = getDatabase();
    const [row] = await database
      .select({ data: lazyPortfolios.data })
      .from(lazyPortfolios)
      .where(eq(lazyPortfolios.id, id))
      .limit(1);

    return row?.data;
  }

  async fetchPortfolios(): Promise<PortfolioType[]> {
    const database = getDatabase();
    const rows = await database
      .select({ data: portfolios.data })
      .from(portfolios)
      .orderBy(asc(portfolios.id));

    return rows.map(({ data }) => data);
  }

  async fetchPortfolioById(id: string): Promise<PortfolioType | undefined> {
    const database = getDatabase();
    const [row] = await database
      .select({ data: portfolios.data })
      .from(portfolios)
      .where(eq(portfolios.id, id))
      .limit(1);

    return row?.data;
  }

  async fetchPortfoliosArea(portfolioId?: string): Promise<PortfoliosAreaType> {
    const database = getDatabase();
    const [snapshot] = await database
      .select({ data: portfolioSnapshots.data })
      .from(portfolioSnapshots)
      .where(
        and(
          eq(portfolioSnapshots.kind, "area"),
          portfolioId === undefined
            ? isNull(portfolioSnapshots.portfolioId)
            : eq(portfolioSnapshots.portfolioId, portfolioId),
        ),
      )
      .orderBy(desc(portfolioSnapshots.createdAt))
      .limit(1);

    return (
      (snapshot?.data as PortfoliosAreaType | undefined) ?? {
        portfolios: [],
        performance: [],
      }
    );
  }

  async fetchPortfoliosPerformance(): Promise<PortfolioPerformanceType[]> {
    const database = getDatabase();
    const [snapshot] = await database
      .select({ data: portfolioSnapshots.data })
      .from(portfolioSnapshots)
      .where(
        and(
          eq(portfolioSnapshots.kind, "performance"),
          isNull(portfolioSnapshots.portfolioId),
        ),
      )
      .orderBy(desc(portfolioSnapshots.createdAt))
      .limit(1);

    return (snapshot?.data as PortfolioPerformanceType[] | undefined) ?? [];
  }
}
