import type { Metadata } from "next";
import { Suspense } from "react";
import LazyPortfolioDetails from "@/app/lazy-portfolios/[id]/components/lazy-portfolio-details";
import Loading from "@/shared/loading";

export const metadata: Metadata = {
  title: "Lazy Portfolio Details - Market Wizard",
  description: "...",
};

export default function LazyPortfolioPage({
  params,
}: Readonly<{
  params: Promise<{ id: string }>;
}>) {
  return (
    <Suspense fallback={<Loading />}>
      <LazyPortfolioContent params={params} />
    </Suspense>
  );
}

async function LazyPortfolioContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <LazyPortfolioDetails id={id}></LazyPortfolioDetails>;
}
