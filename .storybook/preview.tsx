import { Box, Theme } from "@chakra-ui/react";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/nextjs-vite";
import { AppProviders } from "../app/providers";
import { Provider } from "../components/ui/provider";

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  decorators: [
    (Story) => (
      <Provider>
        <AppProviders>
          <Theme appearance="light">
            <Box padding="50px">
              <Story />
            </Box>
          </Theme>
        </AppProviders>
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
