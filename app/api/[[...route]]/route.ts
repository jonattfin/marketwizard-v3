import { handle } from "@hono/vercel";
import { Hono } from "hono";
import { repositoryFacade } from "@/app/database/repository-provider";

const app = new Hono().basePath("/api");

app.get("/hello", (c) => {
  return c.json({ message: "Hello Next.js!" });
});

app.get("/indices", async (c) => {
  return c.json(
    await repositoryFacade.dashboardRepository.fetchIndicesPerformance(),
  );
});

app.get("/top-gainers", async (c) => {
  const countries = c.req.query("countries") ?? "[]";
  const period = c.req.query("period") ?? "1";
  return c.json(
    await repositoryFacade.dashboardRepository.fetchGainers(
      JSON.parse(countries) as string[],
      period,
    ),
  );
});

app.get("/top-losers", async (c) => {
  const countries = c.req.query("countries") ?? "[]";
  const period = c.req.query("period") ?? "1";
  return c.json(
    await repositoryFacade.dashboardRepository.fetchLosers(
      JSON.parse(countries) as string[],
      period,
    ),
  );
});

app.get("/top-news", async (c) => {
  const countries = c.req.query("countries") ?? "[]";
  return c.json(
    await repositoryFacade.dashboardRepository.fetchTopNews(
      JSON.parse(countries) as string[],
    ),
  );
});

app.get("/top-industries", async (c) => {
  const countries = c.req.query("countries") ?? "[]";
  const period = c.req.query("period") ?? "1";
  return c.json(
    await repositoryFacade.dashboardRepository.fetchTopIndustries(
      JSON.parse(countries) as string[],
      period,
    ),
  );
});

app.get("/worst-industries", async (c) => {
  const countries = c.req.query("countries") ?? "[]";
  const period = c.req.query("period") ?? "1";
  return c.json(
    await repositoryFacade.dashboardRepository.fetchWorstIndustries(
      JSON.parse(countries) as string[],
      period,
    ),
  );
});

app.get("/sector-performance", async (c) => {
  const countries = c.req.query("countries") ?? "[]";
  return c.json(
    await repositoryFacade.dashboardRepository.fetchSectorPerformance(
      JSON.parse(countries) as string[],
    ),
  );
});

app.get("/map-performance", async (c) => {
  return c.json(await repositoryFacade.dashboardRepository.fetchMapPerformance());
});

app.get("/lazy-portfolios", async (c) => {
  const pageNumber = Number(c.req.query("pageNumber") ?? 1);
  const pageSize = Number(c.req.query("pageSize") ?? 5);
  return c.json(
    await repositoryFacade.portfolioRepository.fetchLazyPortfolios(
      pageNumber,
      pageSize,
    ),
  );
});

app.get("/lazy-portfolios/:id", async (c) => {
  const { id } = c.req.param();
  return c.json(
    await repositoryFacade.portfolioRepository.fetchLazyPortfolioById(
      Number(id),
    ),
  );
});

app.get("/etf", async (c) => {
  return c.json(await repositoryFacade.etfRepository.fetchEtfs());
});

app.get("/etf/:id", async (c) => {
  const { id } = c.req.param();
  return c.json(await repositoryFacade.etfRepository.fetchEtfById(id));
});

app.get("/watchlist", async (c) => {
  const cursor = c.req.query("cursor") ?? "0";
  return c.json(
    await repositoryFacade.watchlistRepository.fetchWatchlist(cursor),
  );
});

app.post("/watchlist", async (c) => {
  const body = await c.req.json<{ name: string }>();
  return c.json(
    await repositoryFacade.watchlistRepository.createWatchlist(body.name),
  );
});

app.put("/watchlist", async (c) => {
  const body = await c.req.json<{ id: string; name: string }>();
  await repositoryFacade.watchlistRepository.updateWatchlist(
    body.id,
    body.name,
  );
  return c.json({ updated: true });
});

app.delete("/watchlist", async (c) => {
  const body = await c.req.json<{ id: string }>();
  await repositoryFacade.watchlistRepository.deleteWatchlist(body.id);
  return c.json({ deleted: true });
});

app.post("/watchlist-item", async (c) => {
  const body = await c.req.json<{ watchlistId: string; ticker: string }>();
  return c.json(
    await repositoryFacade.watchlistRepository.createWatchlistItem(
      body.watchlistId,
      body.ticker,
    ),
  );
});

app.delete("/watchlist-item", async (c) => {
  const body = await c.req.json<{ id: string; itemId: string }>();
  await repositoryFacade.watchlistRepository.deleteWatchlistItem(
    body.id,
    body.itemId,
  );
  return c.json({ deleted: true });
});

export const GET = handle(app);
export const POST = handle(app);
export const PUT = handle(app);
export const DELETE = handle(app);
