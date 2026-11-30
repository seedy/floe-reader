import type { Meta, StoryObj } from "@storybook/nextjs";
import SpanUnderline from "components/Typography/SpanUnderline";

const meta = {
  component: SpanUnderline,
  title: "Components/Typography/SpanUnderline",
} satisfies Meta<typeof SpanUnderline>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "en ton nom",
  },
};
