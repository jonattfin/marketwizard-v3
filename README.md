This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## PostgreSQL and Drizzle

The real repositories use Drizzle ORM with PostgreSQL. Copy `.env.example` to
`.env.local` and set `DATABASE_URL` to your PostgreSQL connection string. In
development, the in-memory repositories remain active unless `DATABASE_URL` is
set.

Apply the initial schema with:

```bash
pnpm db:migrate
```

When changing `app/database/schema.ts`, generate a migration and then apply it:

```bash
pnpm db:generate
pnpm db:migrate
```

On Vercel, the `/api/cron/sync` endpoint is configured as the `daily-sync`
Schedule and runs daily at midnight UTC. This frequency works with Vercel Hobby
plans. Set `CRON_SECRET` in the deployment environment so Vercel can authorize
the request. The schedule refreshes
dashboard, ETF, and portfolio data from the in-memory repositories. It seeds
the example watchlists only when the watchlist table is empty, and does not
overwrite existing watchlists.

Dashboard responses are stored as JSONB in `dashboard_data.data`; each row is a
response payload for its `kind`, exact `countries` array, and optional `period`.
Kinds are `top-news`, `indices-performance`, `sector-performance`,
`map-performance`, `worst-industries`, `top-industries`, `gainers`, and
`losers`. ETF and portfolio rows also store their response objects as JSONB.
Watchlists and their items are stored relationally. An empty database returns
the same empty response shapes as the previous real repositories.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
