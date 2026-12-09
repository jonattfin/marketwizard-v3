import type { IDashboardRepository } from "@/app/database/interfaces/i-dashboard-repository";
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

export class DashboardRepository implements IDashboardRepository {
  async fetchTopNews(_countries: string[]): Promise<TopNewsDataType> {
    return { items: [] };
  }

  async fetchIndicesPerformance(): Promise<IndicePerformanceDataType> {
    return { items: [] };
  }

  async fetchSectorPerformance(
    _countries: string[],
  ): Promise<SectorPerformanceDataType> {
    return { items: [] };
  }

  async fetchMapPerformance(): Promise<TreeMapType[]> {
    return [];
  }

  async fetchWorstIndustries(
    _countries: string[],
    _period: string,
  ): Promise<WorstIndustriesDataType> {
    return { items: [] };
  }

  async fetchTopIndustries(
    _countries: string[],
    _period: string,
  ): Promise<TopIndustriesDataType> {
    return { items: [] };
  }

  async fetchGainers(
    _countries: string[],
    _period?: string,
  ): Promise<GainersDataType> {
    return { items: [] };
  }

  async fetchLosers(
    _countries: string[],
    _period?: string,
  ): Promise<LosersDataType> {
    return { items: [] };
  }
}
