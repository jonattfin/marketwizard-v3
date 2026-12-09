import { EtfRepository } from "@/app/database/repositories/in-memory/etf-repository";
import { MiscRepository } from "@/app/database/repositories/in-memory/misc-repository";
import { PortfolioRepository } from "@/app/database/repositories/in-memory/portfolio-repository";
import { WatchlistRepository } from "@/app/database/repositories/in-memory/watchlist-repository";

export class RepositoryFacade {
  private readonly _miscRepository = new MiscRepository();
  private readonly _etfRepository = new EtfRepository();
  private readonly _portfolioRepository = new PortfolioRepository();
  private readonly _watchlistRepository = new WatchlistRepository();

  get miscRepository() {
    return this._miscRepository;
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
