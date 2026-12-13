import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { Promo } from "./Promo";
import { Documentary, SEAPORTS_SECONDS } from "./seaports/Documentary";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Composition
        id="CAPrepPromo"
        component={Promo}
        durationInFrames={720}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="IndiaSeaports"
        component={Documentary}
        durationInFrames={SEAPORTS_SECONDS * 30}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
