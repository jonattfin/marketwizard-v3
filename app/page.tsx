import type { Metadata } from "next";
import Dashboard from "@/app/dashboard/components/dashboard";

export const metadata: Metadata = {
  title: "Home - Market Wizard",
  description: "Market performance dashboard",
};

export default function HomePage() {
  return <Dashboard />;
}
