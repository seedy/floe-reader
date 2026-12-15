import type { Meta, StoryObj } from "@storybook/nextjs";

import Footer from ".";

const meta = {
  component: Footer,
  title: "Components/Footer",
} satisfies Meta<typeof Footer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
