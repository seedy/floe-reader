import type { Meta, StoryObj } from "@storybook/nextjs";
import djirs3 from "public/dji-rs3.webp";
import fujixs10 from "public/fuji-xs10.webp";
import zoomh5 from "public/zoom-h5.webp";
import BannerMagnifier from ".";

const meta = {
  component: BannerMagnifier,
  title: "Components/Banner/Magnifier",
} satisfies Meta<typeof BannerMagnifier>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: [
      {
        href: "https://fujifilm-x.com/fr-fr/products/cameras/x-s10/",
        label: "Fujifilm XS-10",
        src: fujixs10,
      },
      {
        href: "https://www.zoom-europe.com/en/handy-recorders/zoom-h5",
        label: "Zoom H5",
        src: zoomh5,
      },
      { href: "https://www.dji.com/fr/rs-3", label: "DJI RS-3", src: djirs3 },
    ],
  },
};
