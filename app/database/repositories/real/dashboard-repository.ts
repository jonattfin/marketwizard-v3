import { and, desc, eq, isNull } from "drizzle-orm";
import { getDatabase } from "@/app/database/db";
import type { IDashboardRepository } from "@/app/database/interfaces/i-dashboard-repository";
import {
  type DashboardDataKind,
  type DashboardDataPayload,
  dashboardData,
} from "@/app/database/schema";
import { COUNTRY_CODES } from "@/shared/countries";
import type {
  GainersDataType,
  IndicePerformanceDataType,
  LosersDataType,
  SectorPerformanceDataType,
  TopIndustriesDataType,
  TopNewsDataType,
  TreeMapType,
  WorstIndustriesDataType,
} from "@/shared/types";

async function fetchSnapshot<T extends DashboardDataPayload>(
  kind: DashboardDataKind,
  countries: string[] = [],
  period: string | null = null,
): Promise<T | undefined> {
  const database = getDatabase();
  const [snapshot] = await database
    .select({ data: dashboardData.data })
    .from(dashboardData)
    .where(
      and(
        eq(dashboardData.kind, kind),
        eq(dashboardData.countries, countries),
        period === null
          ? isNull(dashboardData.period)
          : eq(dashboardData.period, period),
      ),
    )
    .orderBy(desc(dashboardData.createdAt))
    .limit(1);

  if (snapshot) return snapshot.data as T;
  if (countries.length === 0) return undefined;

  const [defaultSnapshot] = await database
    .select({ data: dashboardData.data })
    .from(dashboardData)
    .where(
      and(
        eq(dashboardData.kind, kind),
        eq(dashboardData.countries, COUNTRY_CODES),
        period === null
          ? isNull(dashboardData.period)
          : eq(dashboardData.period, period),
      ),
    )
    .orderBy(desc(dashboardData.createdAt))
    .limit(1);

  return defaultSnapshot?.data as T | undefined;
}

export class DashboardRepository implements IDashboardRepository {
  async fetchTopNews(countries: string[]): Promise<TopNewsDataType> {
    return (
      (await fetchSnapshot<TopNewsDataType>("top-news", countries)) ?? {
        items: [],
      }
    );
  }

  async fetchIndicesPerformance(): Promise<IndicePerformanceDataType> {
    return (
      (await fetchSnapshot<IndicePerformanceDataType>(
        "indices-performance",
      )) ?? { items: [] }
    );
  }

  async fetchSectorPerformance(
    countries: string[],
  ): Promise<SectorPerformanceDataType> {
    return (
      (await fetchSnapshot<SectorPerformanceDataType>(
        "sector-performance",
        countries,
      )) ?? { items: [] }
    );
  }

  async fetchMapPerformance(): Promise<TreeMapType[]> {
    return (await fetchSnapshot<TreeMapType[]>("map-performance")) ?? [];
  }

  async fetchWorstIndustries(
    countries: string[],
    period: string,
  ): Promise<WorstIndustriesDataType> {
    return (
      (await fetchSnapshot<WorstIndustriesDataType>(
        "worst-industries",
        countries,
        period,
      )) ?? { items: [] }
    );
  }

  async fetchTopIndustries(
    countries: string[],
    period: string,
  ): Promise<TopIndustriesDataType> {
    return (
      (await fetchSnapshot<TopIndustriesDataType>(
        "top-industries",
        countries,
        period,
      )) ?? { items: [] }
    );
  }

  async fetchGainers(
    countries: string[],
    period = "1",
  ): Promise<GainersDataType> {
    return (
      (await fetchSnapshot<GainersDataType>("gainers", countries, period)) ?? {
        items: [],
      }
    );
  }

  async fetchLosers(
    countries: string[],
    period = "1",
  ): Promise<LosersDataType> {
    return (
      (await fetchSnapshot<LosersDataType>("losers", countries, period)) ?? {
        items: [],
      }
    );
  }
}
