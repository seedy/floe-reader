import type { Meta, StoryObj } from "@storybook/nextjs";
import H1 from "components/Typography/H1";
import H2 from "components/Typography/H2";
import H3 from "components/Typography/H3";
import LogoType from "components/Typography/LogoType";
import { LOREM } from "constants/lorem";

const meta = {
  component: H1,
  title: "Components/Typography",
} satisfies Meta<typeof H1>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Headings: Story = {
  args: {
    children: LOREM.slice(0, 60),
  },
  render: (args) => (
    <div className="flex flex-col">
      <LogoType {...args} />
      <H1 {...args} />
      <H2 {...args} />
      <H3 {...args} />
    </div>
  ),
};
