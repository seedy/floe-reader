import type { Meta, StoryObj } from "@storybook/nextjs";
import H1 from "components/Typography/H1";
import Subtitle from "components/Typography/Subtitle";

const meta = {
  component: Subtitle,
  title: "Components/Typography/Subtitle",
} satisfies Meta<typeof Subtitle>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "La promesse de contenus pertinents, originaux et optimisés SEO",
  },
};

export const WithTitle: Story = {
  render: (args) => (
    <div className="flex flex-col">
      <H1>
        Je raconte vos projets avec intensité et authenticité
        <Subtitle {...args}>
          La promesse de contenus pertinents, originaux et optimisés SEO
        </Subtitle>
      </H1>
    </div>
  ),
};
