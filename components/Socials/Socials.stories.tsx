import type { Meta, StoryObj } from "@storybook/nextjs";

import Socials from ".";

const meta = {
  component: Socials,
  title: "Components/Socials",
} satisfies Meta<typeof Socials>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
