import type { Metadata } from "next";
import Watchlist from "@/app/watchlist/components/watchlist";

export const metadata: Metadata = {
  title: "Watchlist - Market Wizard",
  description: "...",
};

export default function WatchlistPage() {
  return <Watchlist />;
}
