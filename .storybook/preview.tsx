import { Box, Theme } from "@chakra-ui/react";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/nextjs-vite";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "../components/ui/provider";

const queryClient = new QueryClient();

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  decorators: [
    (Story) => (
      <Provider>
        <QueryClientProvider client={queryClient}>
          <Theme appearance="light">
            <Box padding="50px">
              <Story />
            </Box>
          </Theme>
        </QueryClientProvider>
      </Provider>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});
