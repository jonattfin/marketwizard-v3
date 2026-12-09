import { DashboardRepository as InMemoryDashboardRepository } from "@/app/database/repositories/in-memory/dashboard-repository";
import { EtfRepository as InMemoryEtfRepository } from "@/app/database/repositories/in-memory/etf-repository";
import { PortfolioRepository as InMemoryPortfolioRepository } from "@/app/database/repositories/in-memory/portfolio-repository";
import { WatchlistRepository as InMemoryWatchlistRepository } from "@/app/database/repositories/in-memory/watchlist-repository";
import { DashboardRepository as RealDashboardRepository } from "@/app/database/repositories/real/dashboard-repository";
import { EtfRepository as RealEtfRepository } from "@/app/database/repositories/real/etf-repository";
import { PortfolioRepository as RealPortfolioRepository } from "@/app/database/repositories/real/portfolio-repository";
import { WatchlistRepository as RealWatchlistRepository } from "@/app/database/repositories/real/watchlist-repository";
import { RepositoryFacade } from "@/app/database/repository-facade";

const isDevelopment = process.env.NODE_ENV === "development";

export const repositoryFacade = new RepositoryFacade(
  isDevelopment
    ? new InMemoryDashboardRepository()
    : new RealDashboardRepository(),
  isDevelopment ? new InMemoryEtfRepository() : new RealEtfRepository(),
  isDevelopment
    ? new InMemoryPortfolioRepository()
    : new RealPortfolioRepository(),
  isDevelopment
    ? new InMemoryWatchlistRepository()
    : new RealWatchlistRepository(),
);
