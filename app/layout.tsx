'use client';

import type { Metadata } from "next";
import "./globals.css";

import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Provider } from "@/components/ui/provider"
import { EmotionRegistry } from "@/components/ui/emotion-registry"
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

const queryClient = new QueryClient()

export default function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props
  return (
    <html suppressHydrationWarning>
      <body>
        <EmotionRegistry>
          <Provider>
            <QueryClientProvider client={queryClient}>
              <div>
                {children}
              </div>
              <ReactQueryDevtools initialIsOpen={false} />
            </QueryClientProvider>
          </Provider>
        </EmotionRegistry>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
