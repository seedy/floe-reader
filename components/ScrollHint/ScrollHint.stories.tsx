import type { Meta, StoryObj } from "@storybook/nextjs";

import ScrollHint from ".";

const meta = {
  component: ScrollHint,
  title: "Components/ScrollHint",
} satisfies Meta<typeof ScrollHint>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
