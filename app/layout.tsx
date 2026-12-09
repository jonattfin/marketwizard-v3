"use client";

import "./globals.css";

import { Center, Container, Flex, Separator, Theme } from "@chakra-ui/react";
import { ThemeContext } from "@emotion/react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { useState } from "react";
import { AppProviders } from "@/app/providers";
import { EmotionRegistry } from "@/components/ui/emotion-registry";
import { Provider } from "@/components/ui/provider";
import { Toaster } from "@/components/ui/toaster";
import {
  AppThemeContext,
  type ThemeContextType,
} from "@/shared/context/theme-context";
import Footer from "@/shared/footer";
import Header from "@/shared/header";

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
                      <AppProviders>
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
                      </AppProviders>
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
