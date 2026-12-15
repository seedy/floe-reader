import type { Meta, StoryObj } from "@storybook/nextjs";

import Link from ".";

const meta = {
  component: Link,
  title: "Components/Button/Link",
} satisfies Meta<typeof Link>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Ouvrir",
  },
};

export const Outlined: Story = {
  args: {
    children: "Ouvrir",
    href: "#",
    variant: "outlined",
  },
};

export const Contained: Story = {
  args: {
    children: "Ouvrir",
    href: "#",
    variant: "contained",
  },
};

export const Text: Story = {
  args: {
    children: "Ouvrir",
    variant: "link",
  },
};
