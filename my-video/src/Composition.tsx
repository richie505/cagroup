import {
  AbsoluteFill,
  Composition,
  Easing,
  interpolate,
  Interactive,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const MyComposition = () => {
  return (
    <Composition
      id="MyComp"
      component={MyComponent}
      durationInFrames={300}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};

const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${interpolate(
          frame,
          [0, durationInFrames],
          [120, 200],
        )}deg, #0f172a, #312e81 55%, #7c3aed)`,
      }}
    />
  );
};

const Title: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  return (
    <Interactive.Div
      name="Title"
      style={{
        fontFamily: "Inter, Helvetica, Arial, sans-serif",
        fontWeight: 800,
        fontSize: 150,
        color: "white",
        letterSpacing: -3,
        textAlign: "center",
        opacity: interpolate(
          frame,
          [0, 1 * fps, durationInFrames - 1 * fps, durationInFrames],
          [0, 1, 1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        ),
        scale: interpolate(frame, [0, 1.5 * fps], [0.8, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.spring({ damping: 200 }),
          output: "perceptual-scale",
        }),
        translate: interpolate(frame, [0, 1.5 * fps], ["0px 60px", "0px 0px"], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      My First Video
    </Interactive.Div>
  );
};

const Underline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  return (
    <Interactive.Div
      name="Underline"
      style={{
        height: 12,
        borderRadius: 6,
        marginTop: 30,
        background: "linear-gradient(90deg, #22d3ee, #f472b6)",
        width: interpolate(frame, [1 * fps, 2.5 * fps], [0, 700], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.65, 0, 0.35, 1),
        }),
        opacity: interpolate(
          frame,
          [durationInFrames - 1 * fps, durationInFrames],
          [1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        ),
      }}
    />
  );
};

const Subtitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  return (
    <Interactive.Div
      name="Subtitle"
      style={{
        fontFamily: "Inter, Helvetica, Arial, sans-serif",
        fontWeight: 500,
        fontSize: 60,
        color: "#c7d2fe",
        marginTop: 40,
        opacity: interpolate(
          frame,
          [2.5 * fps, 3.5 * fps, durationInFrames - 1 * fps, durationInFrames],
          [0, 1, 1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        ),
        translate: interpolate(frame, [2.5 * fps, 3.5 * fps], ["0px 30px", "0px 0px"], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      Made with Remotion
    </Interactive.Div>
  );
};

export const MyComponent: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <Title />
        <Underline />
        <Subtitle />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
