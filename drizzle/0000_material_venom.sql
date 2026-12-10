CREATE TYPE "public"."dashboard_data_kind" AS ENUM('top-news', 'indices-performance', 'sector-performance', 'map-performance', 'worst-industries', 'top-industries', 'gainers', 'losers');--> statement-breakpoint
CREATE TYPE "public"."portfolio_snapshot_kind" AS ENUM('area', 'performance');--> statement-breakpoint
CREATE TABLE "dashboard_data" (
	"id" serial PRIMARY KEY NOT NULL,
	"kind" "dashboard_data_kind" NOT NULL,
	"countries" text[] DEFAULT '{}' NOT NULL,
	"period" text,
	"data" jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "etf_theme_details" (
	"theme" text PRIMARY KEY NOT NULL,
	"data" jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "etf_themes" (
	"id" integer PRIMARY KEY NOT NULL,
	"theme" text NOT NULL,
	"data" jsonb NOT NULL,
	CONSTRAINT "etf_themes_theme_unique" UNIQUE("theme")
);
--> statement-breakpoint
CREATE TABLE "lazy_portfolios" (
	"id" integer PRIMARY KEY NOT NULL,
	"data" jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "portfolio_snapshots" (
	"id" serial PRIMARY KEY NOT NULL,
	"kind" "portfolio_snapshot_kind" NOT NULL,
	"portfolio_id" text,
	"data" jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "portfolios" (
	"id" text PRIMARY KEY NOT NULL,
	"data" jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "watchlist_items" (
	"id" text PRIMARY KEY NOT NULL,
	"watchlist_id" text NOT NULL,
	"name" text NOT NULL,
	"description" text NOT NULL,
	"ticker" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "watchlists" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "etf_theme_details" ADD CONSTRAINT "etf_theme_details_theme_etf_themes_theme_fk" FOREIGN KEY ("theme") REFERENCES "public"."etf_themes"("theme") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "portfolio_snapshots" ADD CONSTRAINT "portfolio_snapshots_portfolio_id_portfolios_id_fk" FOREIGN KEY ("portfolio_id") REFERENCES "public"."portfolios"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "watchlist_items" ADD CONSTRAINT "watchlist_items_watchlist_id_watchlists_id_fk" FOREIGN KEY ("watchlist_id") REFERENCES "public"."watchlists"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "dashboard_data_lookup_idx" ON "dashboard_data" USING btree ("kind","countries","period","created_at");--> statement-breakpoint
CREATE INDEX "portfolio_snapshots_lookup_idx" ON "portfolio_snapshots" USING btree ("kind","portfolio_id","created_at");--> statement-breakpoint
CREATE INDEX "watchlist_items_watchlist_idx" ON "watchlist_items" USING btree ("watchlist_id","created_at");--> statement-breakpoint
CREATE INDEX "watchlists_created_at_idx" ON "watchlists" USING btree ("created_at");