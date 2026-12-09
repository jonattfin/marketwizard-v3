import { handle } from "@hono/vercel";
import { Hono } from "hono";
import { unitOfWork } from "@/app/database/unit-of-work";

const app = new Hono().basePath("/api");

app.get("/hello", (c) => {
  return c.json({ message: "Hello Next.js!" });
});

app.get("/indices", async (c) => {
  return c.json(await unitOfWork.miscRepository.fetchIndicesPerformance());
});

app.get("/top-gainers", async (c) => {
  const countries = c.req.query("countries") ?? "[]";
  const period = c.req.query("period") ?? "1";
  return c.json(
    await unitOfWork.miscRepository.fetchGainers(
      JSON.parse(countries) as string[],
      period,
    ),
  );
});

app.get("/top-losers", async (c) => {
  const countries = c.req.query("countries") ?? "[]";
  const period = c.req.query("period") ?? "1";
  return c.json(
    await unitOfWork.miscRepository.fetchLosers(
      JSON.parse(countries) as string[],
      period,
    ),
  );
});

app.get("/top-news", async (c) => {
  const countries = c.req.query("countries") ?? "[]";
  return c.json(
    await unitOfWork.miscRepository.fetchTopNews(
      JSON.parse(countries) as string[],
    ),
  );
});

app.get("/top-industries", async (c) => {
  const countries = c.req.query("countries") ?? "[]";
  const period = c.req.query("period") ?? "1";
  return c.json(
    await unitOfWork.miscRepository.fetchTopIndustries(
      JSON.parse(countries) as string[],
      period,
    ),
  );
});

app.get("/worst-industries", async (c) => {
  const countries = c.req.query("countries") ?? "[]";
  const period = c.req.query("period") ?? "1";
  return c.json(
    await unitOfWork.miscRepository.fetchWorstIndustries(
      JSON.parse(countries) as string[],
      period,
    ),
  );
});

app.get("/sector-performance", async (c) => {
  const countries = c.req.query("countries") ?? "[]";
  return c.json(
    await unitOfWork.miscRepository.fetchSectorPerformance(
      JSON.parse(countries) as string[],
    ),
  );
});

app.get("/map-performance", async (c) => {
  return c.json(await unitOfWork.miscRepository.fetchMapPerformance());
});

app.get("/lazy-portfolios", async (c) => {
  const pageNumber = Number(c.req.query("pageNumber") ?? 1);
  const pageSize = Number(c.req.query("pageSize") ?? 5);
  return c.json(
    await unitOfWork.portfolioRepository.fetchLazyPortfolios(
      pageNumber,
      pageSize,
    ),
  );
});

app.get("/lazy-portfolios/:id", async (c) => {
  const { id } = c.req.param();
  return c.json(
    await unitOfWork.portfolioRepository.fetchLazyPortfolioById(Number(id)),
  );
});

app.get("/etf", async (c) => {
  return c.json(await unitOfWork.etfRepository.fetchEtfs());
});

app.get("/etf/:id", async (c) => {
  const { id } = c.req.param();
  return c.json(await unitOfWork.etfRepository.fetchEtfById(id));
});

app.get("/watchlist", async (c) => {
  const cursor = c.req.query("cursor") ?? "0";
  return c.json(await unitOfWork.watchlistRepository.fetchWatchlist(cursor));
});

app.post("/watchlist", async (c) => {
  const body = await c.req.json<{ name: string }>();
  return c.json(
    await unitOfWork.watchlistRepository.createWatchlist(body.name),
  );
});

app.put("/watchlist", async (c) => {
  const body = await c.req.json<{ id: string; name: string }>();
  await unitOfWork.watchlistRepository.updateWatchlist(body.id, body.name);
  return c.json({ updated: true });
});

app.delete("/watchlist", async (c) => {
  const body = await c.req.json<{ id: string }>();
  await unitOfWork.watchlistRepository.deleteWatchlist(body.id);
  return c.json({ deleted: true });
});

app.post("/watchlist-item", async (c) => {
  const body = await c.req.json<{ watchlistId: string; ticker: string }>();
  return c.json(
    await unitOfWork.watchlistRepository.createWatchlistItem(
      body.watchlistId,
      body.ticker,
    ),
  );
});

app.delete("/watchlist-item", async (c) => {
  const body = await c.req.json<{ id: string; itemId: string }>();
  await unitOfWork.watchlistRepository.deleteWatchlistItem(
    body.id,
    body.itemId,
  );
  return c.json({ deleted: true });
});

export const GET = handle(app);
export const POST = handle(app);
export const PUT = handle(app);
export const DELETE = handle(app);
