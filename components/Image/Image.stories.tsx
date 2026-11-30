import type { Meta, StoryObj } from "@storybook/nextjs";
import image from "public/CBC_QR_CODE.png";

import Image from ".";

const meta = {
  args: { placeholder: "empty" },
  component: Image,
  title: "Components/Image",
} satisfies Meta<typeof Image>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    alt: "ImageDefault",
    src: image,
  },
};
