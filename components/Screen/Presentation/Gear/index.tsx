import BannerMagnifier from "components/Banner/Magnifier";
import BannerMagnifierPlayPauseIconButton from "components/Banner/Magnifier/PlayPause/IconButton";
import BannerMagnifierPlayPauseProvider from "components/Banner/Magnifier/PlayPause/Provider";
import SlotPlaying from "components/Banner/Magnifier/PlayPause/SlotPlaying";
import Screen from "components/Screen";
import H2 from "components/Typography/H2";
import djimini4pro from "public/dji-mini4-pro.webp";
import djirs3 from "public/dji-rs3.webp";
import fujixs10 from "public/fuji-xs10.webp";
import zoomh5 from "public/zoom-h5.webp";

const ScreenPresentationGear = () => (
  <Screen className="flex flex-col gap-32">
    <div className="flex flex-col items-center gap-8">
      <BannerMagnifierPlayPauseProvider defaultValue={true}>
        <div className="flex gap-4">
          <H2>Mon matériel</H2>
          <BannerMagnifierPlayPauseIconButton />
        </div>
        <SlotPlaying>
          <BannerMagnifier
            items={[
              {
                href: "https://fujifilm-x.com/fr-fr/products/cameras/x-s10/",
                label: "Fujifilm X-S10",
                src: fujixs10,
              },
              {
                href: "https://www.zoom-europe.com/en/handy-recorders/zoom-h5",
                label: "Zoom H5",
                src: zoomh5,
              },
              {
                href: "https://www.dji.com/fr/rs-3",
                label: "DJI RS-3",
                src: djirs3,
              },
              {
                href: "https://www.dji.com/fr/mini-4-pro",
                label: "DJI Mini 4 Pro",
                src: djimini4pro,
              },
            ]}
          />
        </SlotPlaying>
      </BannerMagnifierPlayPauseProvider>
    </div>
  </Screen>
);

export default ScreenPresentationGear;
