import type { Metadata } from "next";
import LazyPortfoliosList from "@/app/lazy-portfolios/components/portfolios-list";

export const metadata: Metadata = {
  title: "Lazy Portfolios - Market Wizard",
  description: "...",
};

export default function LazyPortfolios() {
  return <LazyPortfoliosList />;
}
