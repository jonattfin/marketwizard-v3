import type { IDashboardRepository } from "@/app/database/interfaces/i-dashboard-repository";
import type { IEtfRepository } from "@/app/database/interfaces/i-etf-repository";
import type { IPortfolioRepository } from "@/app/database/interfaces/i-portfolio-repository";
import type { IWatchlistRepository } from "@/app/database/interfaces/i-watchlist-repository";

export class RepositoryFacade {
  constructor(
    private readonly _dashboardRepository: IDashboardRepository,
    private readonly _etfRepository: IEtfRepository,
    private readonly _portfolioRepository: IPortfolioRepository,
    private readonly _watchlistRepository: IWatchlistRepository,
  ) {}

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
