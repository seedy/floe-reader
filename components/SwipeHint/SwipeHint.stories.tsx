import type { Meta, StoryObj } from "@storybook/nextjs";

import SwipeHint from ".";

const meta = {
  component: SwipeHint,
  title: "Components/SwipeHint",
} satisfies Meta<typeof SwipeHint>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
