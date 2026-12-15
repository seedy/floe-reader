import FooterTherapy from "components/Footer/Therapy";
import ScreenHeroTherapy from "components/Screen/Hero/Therapy";
import ScreenLandingTherapy from "components/Screen/Landing/Therapy";
import ScreenPresentationMe from "components/Screen/Presentation/Me";
import ScreenPresentationTherapy from "components/Screen/Presentation/Therapy";

const Therapy = () => {
  return (
    <div className="flex flex-col gap-32">
      <ScreenLandingTherapy />
      <ScreenPresentationTherapy />
      <ScreenHeroTherapy />
      <ScreenPresentationMe />
      <FooterTherapy />
    </div>
  );
};

export default Therapy;
