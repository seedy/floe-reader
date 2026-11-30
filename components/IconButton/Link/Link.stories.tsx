import { CheckIcon } from "@radix-ui/react-icons";
import type { Meta, StoryObj } from "@storybook/nextjs";
import IconButtonLink from ".";

const meta = {
  component: IconButtonLink,
  title: "Components/IconButton/Link",
} satisfies Meta<typeof IconButtonLink>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: <CheckIcon />,
    tooltip: "Check",
  },
};

export const Small: Story = {
  args: {
    children: <CheckIcon />,
    size: "small",
    tooltip: "Check",
  },
};
