import type { Meta, StoryObj } from "@storybook/nextjs";
import Slide from "components/Slide";
import Socials from "components/Socials";
import H1 from "components/Typography/H1";
import H2 from "components/Typography/H2";
import landing1 from "public/landing-1.webp";
import landing2 from "public/landing-2.webp";
import landing3 from "public/landing-3.webp";
import Carousel from ".";

const meta = {
  component: Carousel,
  title: "Components/Carousel",
} satisfies Meta<typeof Carousel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <Slide
          headingTop={{
            mobile:
              "Je crée une expérience unique avec du contenu percutant et chaleureux",
          }}
          headingBottom={
            <H1>Réalisons les contenus qui feront parler de toi</H1>
          }
          src={landing1}
          alt=""
        />
        <Slide
          headingTop={{
            mobile:
              "Je crée une expérience unique avec du contenu percutant et chaleureux",
          }}
          headingBottom={
            <H1>
              Je crée une expérience unique avec du contenu percutant et
              chaleureux
            </H1>
          }
          src={landing2}
          alt=""
        />
        <Slide
          headingTop={{
            mobile:
              "Je crée une expérience unique avec du contenu percutant et chaleureux",
          }}
          headingBottom={
            <H1>Des interviews qui feront résonner ton message</H1>
          }
          src={landing3}
          alt=""
        />
      </>
    ),
    headingDesktop: (
      <div className="flex grow flex-col items-center gap-8 text-center">
        <H2>Réalisons les contenus qui feront parler de toi</H2>
        <Socials />
      </div>
    ),
  },
  render: (args) => (
    <div className="flex flex-col items-center justify-center">
      <Carousel {...args} />
    </div>
  ),
};
