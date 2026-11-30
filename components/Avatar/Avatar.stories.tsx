import type { Meta, StoryObj } from "@storybook/nextjs";
import image from "public/CBC_QR_CODE.png";

import Avatar from ".";

const meta = {
  args: { placeholder: "empty" },
  component: Avatar,
  title: "Components/Avatar",
} satisfies Meta<typeof Avatar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    alt: "AvatarDefault",
    src: image,
  },
};
