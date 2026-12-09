import { expect } from "storybook/test";
import EtfDetailsPage from "@/app/etfs/isin/[isin]/page";
import preview from "../../../.storybook/preview";

const meta = preview.meta({ component: EtfDetailsPage });

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText("VanEck Defense UCITS Etf"),
    ).toBeInTheDocument();
  },
});
