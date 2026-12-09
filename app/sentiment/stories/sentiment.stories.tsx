import { expect } from "storybook/test";
import Sentiment from "@/app/sentiment/page";
import preview from "../../../.storybook/preview";

const meta = preview.meta({ component: Sentiment });

export const WithData = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId("sentiment-link")).toBeInTheDocument();
  },
});
