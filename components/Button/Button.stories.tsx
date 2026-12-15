import type { Meta, StoryObj } from "@storybook/nextjs";

import Button from ".";

const meta = {
  component: Button,
  title: "Components/Button",
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Ouvrir",
    color: "primary",
    variant: "outlined",
  },
};

export const Contained: Story = {
  args: {
    children: "Ouvrir",
    color: "primary",
    variant: "contained",
  },
};

export const Outlined: Story = {
  args: {
    children: "Ouvrir",
    color: "primary",
    variant: "outlined",
  },
};

export const Text: Story = {
  args: {
    children: "Ouvrir",
    color: "primary",
    variant: "link",
  },
};
