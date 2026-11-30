import type { Meta, StoryObj } from "@storybook/nextjs";
import P from "components/Typography/P";
import { LOREM } from "constants/lorem";

const meta = {
  component: P,
  title: "Components/Typography/P",
} satisfies Meta<typeof P>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: LOREM.slice(0, 60),
  },
};
