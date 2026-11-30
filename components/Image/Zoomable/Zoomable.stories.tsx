import type { Meta, StoryObj } from "@storybook/nextjs";
import image from "public/CBC_QR_CODE.png";

import ImageZoomable from ".";

const meta = {
  args: { placeholder: "empty" },
  component: ImageZoomable,
  title: "Components/Image/Zoomable",
} satisfies Meta<typeof ImageZoomable>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    alt: "ImageZoomableDefault",
    height: 200,
    src: image,
    zoom: 2,
  },
};
