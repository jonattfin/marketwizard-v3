import { EtfRepository } from "@/app/database/repositories/in-memory/etf-repository";
import { DashboardRepository } from "@/app/database/repositories/in-memory/dashboard-repository";
import { PortfolioRepository } from "@/app/database/repositories/in-memory/portfolio-repository";
import { WatchlistRepository } from "@/app/database/repositories/in-memory/watchlist-repository";

export class RepositoryFacade {
  private readonly _dashboardRepository = new DashboardRepository();
  private readonly _etfRepository = new EtfRepository();
  private readonly _portfolioRepository = new PortfolioRepository();
  private readonly _watchlistRepository = new WatchlistRepository();

  get dashboardRepository() {
    return this._dashboardRepository;
  }

  get etfRepository() {
    return this._etfRepository;
  }

  get portfolioRepository() {
    return this._portfolioRepository;
  }

  get watchlistRepository() {
    return this._watchlistRepository;
  }
}

export const repositoryFacade = new RepositoryFacade();
