import type { IPortfolioRepository } from "@/app/database/interfaces/i-portfolio-repository";
import type {
  LazyPortfolioType,
  PortfolioPerformanceType,
  PortfoliosAreaType,
  PortfolioType,
} from "@/shared/types";

export class PortfolioRepository implements IPortfolioRepository {
  async fetchLazyPortfolios(
    _pageNumber: number,
    _pageSize: number,
  ): Promise<[number, LazyPortfolioType[]]> {
    return [0, []];
  }

  async fetchLazyPortfolioById(
    _id: number,
  ): Promise<LazyPortfolioType | undefined> {
    return undefined;
  }

  async fetchPortfolios(): Promise<PortfolioType[]> {
    return [];
  }

  async fetchPortfolioById(_id: string): Promise<PortfolioType | undefined> {
    return undefined;
  }

  async fetchPortfoliosArea(
    _portfolioId?: string,
  ): Promise<PortfoliosAreaType> {
    return { portfolios: [], performance: [] };
  }

  async fetchPortfoliosPerformance(): Promise<PortfolioPerformanceType[]> {
    return [];
  }
}
