import type { Metadata } from "next";
import { EtfList } from "@/app/etfs/components/etf-list";

export const metadata: Metadata = {
  title: "ETFs - Market Wizard",
  description: "...",
};

export default function DiscoverPage() {
  return <EtfList />;
}
