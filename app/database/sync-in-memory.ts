import { count, sql } from "drizzle-orm";
import { getDatabase } from "@/app/database/db";
import { DashboardRepository } from "@/app/database/repositories/in-memory/dashboard-repository";
import { EtfRepository } from "@/app/database/repositories/in-memory/etf-repository";
import { PortfolioRepository } from "@/app/database/repositories/in-memory/portfolio-repository";
import { WatchlistRepository } from "@/app/database/repositories/in-memory/watchlist-repository";
import {
  type DashboardDataKind,
  type DashboardDataPayload,
  dashboardData,
  etfThemeDetails,
  etfThemes,
  lazyPortfolios,
  portfolioSnapshots,
  portfolios,
  watchlistItems,
  watchlists,
} from "@/app/database/schema";
import { COUNTRY_CODES } from "@/shared/countries";

const dashboardPeriods = ["1", "2", "3", "4", "5"];

type DashboardSnapshot = {
  kind: DashboardDataKind;
  countries: string[];
  period: string | null;
  data: DashboardDataPayload;
};

export async function syncInMemoryRepositories() {
  const dashboardRepository = new DashboardRepository();
  const etfRepository = new EtfRepository();
  const portfolioRepository = new PortfolioRepository();
  const watchlistRepository = new WatchlistRepository();
  const countries = [...COUNTRY_CODES];

  const [
    etfData,
    lazyPortfolioData,
    portfolioData,
    portfolioPerformance,
    portfolioArea,
    watchlistData,
    dashboardSnapshots,
  ] = await Promise.all([
    etfRepository.fetchEtfs(),
    portfolioRepository.fetchLazyPortfolios(1, 100),
    portfolioRepository.fetchPortfolios(),
    portfolioRepository.fetchPortfoliosPerformance(),
    portfolioRepository.fetchPortfoliosArea(),
    fetchAllWatchlists(watchlistRepository),
    fetchDashboardSnapshots(dashboardRepository, countries),
  ]);

  const etfDetails = await Promise.all(
    etfData.map(async (etf) => ({
      theme: etf.theme,
      data: await etfRepository.fetchEtfById(etf.theme),
    })),
  );
  const portfolioAreas = await Promise.all(
    portfolioData.map(async (portfolio) => ({
      kind: "area" as const,
      portfolioId: portfolio.id,
      data: await portfolioRepository.fetchPortfoliosArea(portfolio.id),
    })),
  );
  const database = getDatabase();
  let watchlistsSeeded = 0;

  await database.transaction(async (transaction) => {
    if (etfData.length > 0) {
      await transaction
        .insert(etfThemes)
        .values(
          etfData.map((data) => ({ id: data.id, theme: data.theme, data })),
        )
        .onConflictDoUpdate({
          target: etfThemes.id,
          set: { theme: sql`excluded.theme`, data: sql`excluded.data` },
        });
    }

    const definedEtfDetails = etfDetails.filter(
      (
        detail,
      ): detail is { theme: string; data: NonNullable<typeof detail.data> } =>
        detail.data !== undefined,
    );
    if (definedEtfDetails.length > 0) {
      await transaction
        .insert(etfThemeDetails)
        .values(definedEtfDetails)
        .onConflictDoUpdate({
          target: etfThemeDetails.theme,
          set: { data: sql`excluded.data` },
        });
    }

    if (portfolioData.length > 0) {
      await transaction
        .insert(portfolios)
        .values(portfolioData.map((data) => ({ id: data.id, data })))
        .onConflictDoUpdate({
          target: portfolios.id,
          set: { data: sql`excluded.data` },
        });
    }

    if (lazyPortfolioData[1].length > 0) {
      await transaction
        .insert(lazyPortfolios)
        .values(lazyPortfolioData[1].map((data) => ({ id: data.id, data })))
        .onConflictDoUpdate({
          target: lazyPortfolios.id,
          set: { data: sql`excluded.data` },
        });
    }

    if (dashboardSnapshots.length > 0) {
      await transaction.insert(dashboardData).values(dashboardSnapshots);
    }

    await transaction
      .insert(portfolioSnapshots)
      .values([
        { kind: "performance", data: portfolioPerformance },
        { kind: "area", data: portfolioArea },
        ...portfolioAreas,
      ]);

    const [watchlistCount] = await transaction
      .select({ count: count() })
      .from(watchlists);

    if (watchlistCount.count === 0 && watchlistData.length > 0) {
      watchlistsSeeded = watchlistData.length;
      await transaction
        .insert(watchlists)
        .values(watchlistData.map(({ id, name }) => ({ id, name })))
        .onConflictDoNothing();

      const items = watchlistData.flatMap(({ id: watchlistId, items }) =>
        items.map((item) => ({
          id: item.id,
          watchlistId,
          name: item.name,
          description: item.description,
          ticker: item.ticker,
        })),
      );

      if (items.length > 0) {
        await transaction
          .insert(watchlistItems)
          .values(items)
          .onConflictDoNothing();
      }
    }
  });

  return {
    dashboardSnapshots: dashboardSnapshots.length,
    etfThemes: etfData.length,
    lazyPortfolios: lazyPortfolioData[1].length,
    portfolios: portfolioData.length,
    watchlistsSeeded,
  };
}

async function fetchAllWatchlists(
  repository: WatchlistRepository,
): Promise<
  Awaited<ReturnType<WatchlistRepository["fetchWatchlist"]>>["items"]
> {
  const watchlists = [];
  let cursor: string | undefined = "0";

  while (cursor !== undefined) {
    const page = await repository.fetchWatchlist(cursor);
    watchlists.push(...page.items);
    cursor = page.nextCursor ?? undefined;
  }

  return watchlists;
}

async function fetchDashboardSnapshots(
  repository: DashboardRepository,
  countries: string[],
): Promise<DashboardSnapshot[]> {
  const snapshots: DashboardSnapshot[] = [
    {
      kind: "indices-performance",
      countries: [],
      period: null,
      data: await repository.fetchIndicesPerformance(),
    },
    {
      kind: "map-performance",
      countries: [],
      period: null,
      data: await repository.fetchMapPerformance(),
    },
    {
      kind: "top-news",
      countries,
      period: null,
      data: await repository.fetchTopNews(countries),
    },
    {
      kind: "sector-performance",
      countries,
      period: null,
      data: await repository.fetchSectorPerformance(countries),
    },
  ];

  for (const period of dashboardPeriods) {
    snapshots.push(
      {
        kind: "gainers",
        countries,
        period,
        data: await repository.fetchGainers(countries, period),
      },
      {
        kind: "losers",
        countries,
        period,
        data: await repository.fetchLosers(countries, period),
      },
      {
        kind: "top-industries",
        countries,
        period,
        data: await repository.fetchTopIndustries(countries, period),
      },
      {
        kind: "worst-industries",
        countries,
        period,
        data: await repository.fetchWorstIndustries(countries, period),
      },
    );
  }

  return snapshots;
}
