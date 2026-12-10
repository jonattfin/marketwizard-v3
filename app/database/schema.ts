import {
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";
import type {
  EtfThemeByIdType,
  EtfThemeType,
  GainersDataType,
  IndicePerformanceDataType,
  LazyPortfolioType,
  LosersDataType,
  PortfolioPerformanceType,
  PortfoliosAreaType,
  PortfolioType,
  SectorPerformanceDataType,
  TopIndustriesDataType,
  TopNewsDataType,
  TreeMapType,
  WorstIndustriesDataType,
} from "@/shared/types";

export const dashboardDataKinds = [
  "top-news",
  "indices-performance",
  "sector-performance",
  "map-performance",
  "worst-industries",
  "top-industries",
  "gainers",
  "losers",
] as const;

export const dashboardDataKind = pgEnum(
  "dashboard_data_kind",
  dashboardDataKinds,
);

export type DashboardDataKind = (typeof dashboardDataKinds)[number];
export type DashboardDataPayload =
  | TopNewsDataType
  | IndicePerformanceDataType
  | SectorPerformanceDataType
  | TreeMapType[]
  | WorstIndustriesDataType
  | TopIndustriesDataType
  | GainersDataType
  | LosersDataType;

export const dashboardData = pgTable(
  "dashboard_data",
  {
    id: serial("id").primaryKey(),
    kind: dashboardDataKind("kind").notNull(),
    countries: text("countries").array().notNull().default([]),
    period: text("period"),
    data: jsonb("data").$type<DashboardDataPayload>().notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("dashboard_data_lookup_idx").on(
      table.kind,
      table.countries,
      table.period,
      table.createdAt,
    ),
  ],
);

export const etfThemes = pgTable("etf_themes", {
  id: integer("id").primaryKey(),
  theme: text("theme").notNull().unique(),
  data: jsonb("data").$type<EtfThemeType>().notNull(),
});

export const etfThemeDetails = pgTable("etf_theme_details", {
  theme: text("theme")
    .primaryKey()
    .references(() => etfThemes.theme, { onDelete: "cascade" }),
  data: jsonb("data").$type<EtfThemeByIdType>().notNull(),
});

export const portfolios = pgTable("portfolios", {
  id: text("id").primaryKey(),
  data: jsonb("data").$type<PortfolioType>().notNull(),
});

export const lazyPortfolios = pgTable("lazy_portfolios", {
  id: integer("id").primaryKey(),
  data: jsonb("data").$type<LazyPortfolioType>().notNull(),
});

export const portfolioSnapshotKind = pgEnum("portfolio_snapshot_kind", [
  "area",
  "performance",
]);

export const portfolioSnapshots = pgTable(
  "portfolio_snapshots",
  {
    id: serial("id").primaryKey(),
    kind: portfolioSnapshotKind("kind").notNull(),
    portfolioId: text("portfolio_id").references(() => portfolios.id, {
      onDelete: "cascade",
    }),
    data: jsonb("data")
      .$type<PortfoliosAreaType | PortfolioPerformanceType[]>()
      .notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("portfolio_snapshots_lookup_idx").on(
      table.kind,
      table.portfolioId,
      table.createdAt,
    ),
  ],
);

export const watchlists = pgTable(
  "watchlists",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    name: text("name").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [index("watchlists_created_at_idx").on(table.createdAt)],
);

export const watchlistItems = pgTable(
  "watchlist_items",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    watchlistId: text("watchlist_id")
      .notNull()
      .references(() => watchlists.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    description: text("description").notNull(),
    ticker: text("ticker").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("watchlist_items_watchlist_idx").on(
      table.watchlistId,
      table.createdAt,
    ),
  ],
);
