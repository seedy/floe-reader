import type { Meta, StoryObj } from "@storybook/nextjs";
import H1 from "components/Typography/H1";
import landing1 from "public/landing-1.webp";
import Slide from ".";

const meta = {
  component: Slide,
  title: "Components/Slide",
} satisfies Meta<typeof Slide>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    alt: "",
    headingBottom: <H1 color="white">Une expérience visuelle soignée</H1>,
    headingTop: { mobile: "Réalisons les contenus qui feront parler de toi" },
    height: 360,
    src: landing1,
    width: 360,
  },
};
