import type { Metadata } from "next";
import { Suspense } from "react";
import EtfThemeList from "@/app/etfs/theme/[theme]/components/etf-theme-list";
import Loading from "@/shared/loading";

export const metadata: Metadata = {
  title: "Etf Theme - Market Wizard",
  description: "...",
};

export default function EtfPage({
  params,
}: Readonly<{
  params: Promise<{ theme: string }>;
}>) {
  return (
    <Suspense fallback={<Loading />}>
      <EtfThemeContent params={params} />
    </Suspense>
  );
}

async function EtfThemeContent({
  params,
}: {
  params: Promise<{ theme: string }>;
}) {
  const { theme } = await params;

  return <EtfThemeList theme={theme}></EtfThemeList>;
}
