import { CheckIcon } from "@radix-ui/react-icons";
import type { Meta, StoryObj } from "@storybook/nextjs";
import { useRef } from "react";
import IconButtonFloating from ".";

const meta = {
  args: {
    children: <CheckIcon />,
    tooltip: "Floating",
  },
  component: IconButtonFloating,
  title: "Components/IconButton/Floating",
} satisfies Meta<typeof IconButtonFloating>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithContainer: Story = {
  args: {
    tooltip: "FAB",
  },
  render: function WithContainer(args) {
    const container = useRef<HTMLDivElement | null>(null);

    return (
      <div className="flex flex-col">
        <IconButtonFloating {...args} container={container} />
        <div className="h-svh flex items-center justify-center">
          First screen
        </div>
        <div ref={container} className="h-svh flex items-center justify-center">
          Second screen
        </div>
        <div className="h-svh flex items-center justify-center">
          Third screen
        </div>
      </div>
    );
  },
};
