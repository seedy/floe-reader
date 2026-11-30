import type { Meta, StoryObj } from "@storybook/nextjs";
import cbcLogo from "public/CBC_LOGO.svg";

import Logo from ".";

const meta = {
  args: { placeholder: "empty" },
  component: Logo,
  title: "Components/Logo",
} satisfies Meta<typeof Logo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    alt: "LogoImage",
    height: 640,
    src: cbcLogo,
    width: 658,
  },
};
