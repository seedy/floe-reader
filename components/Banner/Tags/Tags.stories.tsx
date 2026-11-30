import type { Meta, StoryObj } from "@storybook/nextjs";
import BannerTags from ".";

const meta = {
  component: BannerTags,
  title: "Components/Banner/Tags",
} satisfies Meta<typeof BannerTags>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    tags: ["Interview", "Montage", "Podcast", "Photo", "Vidéo"],
  },
  render: (args) => (
    <>
      <div style={{ height: "1000px" }} />
      <BannerTags {...args} />
      <div style={{ height: "1000px" }} />
    </>
  ),
};
