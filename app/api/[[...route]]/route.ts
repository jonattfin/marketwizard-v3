import { handle } from "@hono/vercel";
import { Hono } from "hono";
import { repositoryFacade } from "@/app/database/repository-provider";

const app = new Hono().basePath("/api");

function parseStringArray(value: string | undefined): string[] | null {
  if (!value) return [];

  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) &&
      parsed.every((item) => typeof item === "string")
      ? parsed
      : null;
  } catch {
    return null;
  }
}

function parsePositiveInteger(value: string | undefined): number | null {
  if (!value) return null;

  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
}

function parseNonNegativeInteger(value: string | undefined): number | null {
  if (!value) return null;

  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed >= 0 ? parsed : null;
}

app.onError((error, c) => {
  return c.json({ error: error.message || "Internal server error" }, 500);
});

app.get("/hello", (c) => {
  return c.json({ message: "Hello Next.js!" });
});

app.get("/indices", async (c) => {
  return c.json(
    await repositoryFacade.dashboardRepository.fetchIndicesPerformance(),
  );
});

app.get("/top-gainers", async (c) => {
  const countries = parseStringArray(c.req.query("countries"));
  if (!countries) {
    return c.json({ error: "countries must be a JSON string array" }, 400);
  }
  const period = c.req.query("period") ?? "1";
  return c.json(
    await repositoryFacade.dashboardRepository.fetchGainers(countries, period),
  );
});

app.get("/top-losers", async (c) => {
  const countries = parseStringArray(c.req.query("countries"));
  if (!countries) {
    return c.json({ error: "countries must be a JSON string array" }, 400);
  }
  const period = c.req.query("period") ?? "1";
  return c.json(
    await repositoryFacade.dashboardRepository.fetchLosers(countries, period),
  );
});

app.get("/top-news", async (c) => {
  const countries = parseStringArray(c.req.query("countries"));
  if (!countries) {
    return c.json({ error: "countries must be a JSON string array" }, 400);
  }
  return c.json(
    await repositoryFacade.dashboardRepository.fetchTopNews(countries),
  );
});

app.get("/top-industries", async (c) => {
  const countries = parseStringArray(c.req.query("countries"));
  if (!countries) {
    return c.json({ error: "countries must be a JSON string array" }, 400);
  }
  const period = c.req.query("period") ?? "1";
  return c.json(
    await repositoryFacade.dashboardRepository.fetchTopIndustries(
      countries,
      period,
    ),
  );
});

app.get("/worst-industries", async (c) => {
  const countries = parseStringArray(c.req.query("countries"));
  if (!countries) {
    return c.json({ error: "countries must be a JSON string array" }, 400);
  }
  const period = c.req.query("period") ?? "1";
  return c.json(
    await repositoryFacade.dashboardRepository.fetchWorstIndustries(
      countries,
      period,
    ),
  );
});

app.get("/sector-performance", async (c) => {
  const countries = parseStringArray(c.req.query("countries"));
  if (!countries) {
    return c.json({ error: "countries must be a JSON string array" }, 400);
  }
  return c.json(
    await repositoryFacade.dashboardRepository.fetchSectorPerformance(
      countries,
    ),
  );
});

app.get("/map-performance", async (c) => {
  return c.json(
    await repositoryFacade.dashboardRepository.fetchMapPerformance(),
  );
});

app.get("/lazy-portfolios", async (c) => {
  const pageNumber = parsePositiveInteger(c.req.query("pageNumber")) ?? 1;
  const pageSize = parsePositiveInteger(c.req.query("pageSize")) ?? 5;
  if (pageSize > 100) {
    return c.json({ error: "pageSize must not exceed 100" }, 400);
  }
  return c.json(
    await repositoryFacade.portfolioRepository.fetchLazyPortfolios(
      pageNumber,
      pageSize,
    ),
  );
});

app.get("/lazy-portfolios/:id", async (c) => {
  const { id } = c.req.param();
  const numericId = parsePositiveInteger(id);
  if (!numericId) {
    return c.json({ error: "id must be a positive integer" }, 400);
  }
  return c.json(
    await repositoryFacade.portfolioRepository.fetchLazyPortfolioById(
      numericId,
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
  if (parseNonNegativeInteger(cursor) === null) {
    return c.json({ error: "cursor must be a non-negative integer" }, 400);
  }
  return c.json(
    await repositoryFacade.watchlistRepository.fetchWatchlist(cursor),
  );
});

app.post("/watchlist", async (c) => {
  const body = await c.req.json<{ name: string }>();
  if (!body.name?.trim()) {
    return c.json({ error: "name is required" }, 400);
  }
  return c.json(
    await repositoryFacade.watchlistRepository.createWatchlist(
      body.name.trim(),
    ),
  );
});

app.put("/watchlist", async (c) => {
  const body = await c.req.json<{ id: string; name: string }>();
  if (!body.id?.trim() || !body.name?.trim()) {
    return c.json({ error: "id and name are required" }, 400);
  }
  await repositoryFacade.watchlistRepository.updateWatchlist(
    body.id.trim(),
    body.name.trim(),
  );
  return c.json({ updated: true });
});

app.delete("/watchlist", async (c) => {
  const body = await c.req.json<{ id: string }>();
  if (!body.id?.trim()) {
    return c.json({ error: "id is required" }, 400);
  }
  await repositoryFacade.watchlistRepository.deleteWatchlist(body.id.trim());
  return c.json({ deleted: true });
});

app.post("/watchlist-item", async (c) => {
  const body = await c.req.json<{ watchlistId: string; ticker: string }>();
  if (!body.watchlistId?.trim() || !body.ticker?.trim()) {
    return c.json({ error: "watchlistId and ticker are required" }, 400);
  }
  return c.json(
    await repositoryFacade.watchlistRepository.createWatchlistItem(
      body.watchlistId.trim(),
      body.ticker.trim(),
    ),
  );
});

app.delete("/watchlist-item", async (c) => {
  const body = await c.req.json<{ id: string; itemId: string }>();
  if (!body.id?.trim() || !body.itemId?.trim()) {
    return c.json({ error: "id and itemId are required" }, 400);
  }
  await repositoryFacade.watchlistRepository.deleteWatchlistItem(
    body.id.trim(),
    body.itemId.trim(),
  );
  return c.json({ deleted: true });
});

export const GET = handle(app);
export const POST = handle(app);
export const PUT = handle(app);
export const DELETE = handle(app);
