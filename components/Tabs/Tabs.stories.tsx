import type { Meta, StoryObj } from "@storybook/nextjs";
import Content from "components/Tabs/Content";
import List from "components/Tabs/List";
import Tab from "components/Tabs/Tab";
import { useState } from "react";
import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";
import Tabs from ".";

const meta = {
  args: {
    children: (
      <>
        <List>
          <Tab value="Podcasts">Podcasts</Tab>
          <Tab value="Interviews">Interviews</Tab>
        </List>
        <Content value="Podcasts">Podcasts</Content>
        <Content value="Interviews">Interviews</Content>
      </>
    ),
    onChange: fn(),
    value: "Podcasts",
  },
  component: Tabs,
  title: "Components/Tabs",
} satisfies Meta<typeof Tabs>;

export default meta;

type Story = StoryObj<typeof meta>;

// Wired to Storybook's args: clicking a tab updates the `value` control
export const Default: Story = {
  render: function Default(args) {
    const [, updateArgs] = useArgs();

    return (
      <Tabs
        {...args}
        onChange={(value) => {
          args.onChange(value);
          updateArgs({ value });
        }}
      />
    );
  },
};

export const Controlled: Story = {
  render: function Controlled() {
    const [value, setValue] = useState("Interviews");

    return (
      <Tabs value={value} onChange={setValue}>
        <List>
          <Tab value="Podcasts">Podcasts</Tab>
          <Tab value="Interviews">Interviews</Tab>
        </List>
        <Content value="Podcasts">Podcasts</Content>
        <Content value="Interviews">Interviews</Content>
      </Tabs>
    );
  },
};
