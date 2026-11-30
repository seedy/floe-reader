import { CheckIcon } from "@radix-ui/react-icons";
import type { Meta, StoryObj } from "@storybook/nextjs";
import IconButton from ".";

const meta = {
  component: IconButton,
  title: "Components/IconButton",
} satisfies Meta<typeof IconButton>;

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

export const Large: Story = {
  args: {
    children: <CheckIcon />,
    size: "large",
    tooltip: "Check",
  },
};
