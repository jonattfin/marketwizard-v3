"use client";

import "./globals.css";

import { useState } from "react";
import { ThemeContext } from "@emotion/react";
import {
  Center,
  Container,
  Flex,
  Separator,
  Theme,
} from "@chakra-ui/react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Provider } from "@/components/ui/provider";
import { EmotionRegistry } from "@/components/ui/emotion-registry";
import { Toaster } from "@/components/ui/toaster";
import Header from "@/shared/header";
import Footer from "@/shared/footer";
import {
  AppThemeContext,
  type ThemeContextType,
} from "@/shared/context/theme-context";

const queryClient = new QueryClient();

export default function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props;
  const [theme, setTheme] = useState<ThemeContextType>("light");

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <EmotionRegistry>
          <Provider>
            <AppThemeContext.Provider value={theme}>
              <ThemeContext.Provider value={theme}>
                <Theme appearance={theme}>
                  <main>
                    <Container>
                      <QueryClientProvider client={queryClient}>
                        <Flex
                          gap="10"
                          direction="column"
                          justify="flex-start"
                          minHeight="100vh"
                        >
                          <div>
                            <div>&nbsp;</div>
                            <Header theme={theme} setTheme={setTheme} />
                            <div>&nbsp;</div>
                            <Separator />
                          </div>

                          <Center>
                            <Flex width="95%" direction="column">
                              {children}
                            </Flex>
                          </Center>

                          <Toaster />

                          <Separator />
                          <Footer />
                          <div>&nbsp;</div>
                        </Flex>
                        <ReactQueryDevtools initialIsOpen={false} />
                      </QueryClientProvider>
                    </Container>
                  </main>
                  <Analytics />
                  <SpeedInsights />
                </Theme>
              </ThemeContext.Provider>
            </AppThemeContext.Provider>
          </Provider>
        </EmotionRegistry>
      </body>
    </html>
  );
}
