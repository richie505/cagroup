import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  Interactive,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// CA Prep app palette (from the app's Theme.kt)
const NAVY = "#0F2557";
const ACCENT = "#3949AB";
const ACCENT_SOFT = "#E8EAF6";
const SURFACE = "#F7F8FA";
const MUTED = "#5A6B88";
const FONT = "Inter, Helvetica, Arial, sans-serif";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

// ---------- Intro ----------

const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 40%, ${ACCENT}, ${NAVY} 70%)`,
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        fontFamily: FONT,
      }}
    >
      <Interactive.Div
        name="App badge"
        style={{
          width: 180,
          height: 180,
          borderRadius: 44,
          background: "white",
          color: NAVY,
          fontSize: 76,
          fontWeight: 800,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          boxShadow: "0 30px 80px rgba(0,0,0,0.35)",
          scale: interpolate(frame, [0, 0.8 * fps], [0.4, 1], {
            ...clamp,
            easing: Easing.spring({ damping: 12 }),
            output: "perceptual-scale",
          }),
          opacity: interpolate(frame, [0, 0.3 * fps], [0, 1], clamp),
        }}
      >
        CA
      </Interactive.Div>
      <Interactive.Div
        name="App name"
        style={{
          marginTop: 50,
          fontSize: 150,
          fontWeight: 800,
          color: "white",
          letterSpacing: -4,
          opacity: interpolate(frame, [0.4 * fps, 1 * fps], [0, 1], clamp),
          translate: interpolate(frame, [0.4 * fps, 1.2 * fps], ["0px 40px", "0px 0px"], {
            ...clamp,
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        CA Prep
      </Interactive.Div>
      <Interactive.Div
        name="Tagline"
        style={{
          marginTop: 10,
          fontSize: 54,
          fontWeight: 500,
          color: "#C5CAE9",
          opacity: interpolate(frame, [1 * fps, 1.6 * fps], [0, 1], clamp),
        }}
      >
        APPSC current affairs, in your pocket
      </Interactive.Div>
    </AbsoluteFill>
  );
};

// ---------- Feature scene (phone + copy) ----------

type FeatureProps = {
  readonly kicker: string;
  readonly title: string;
  readonly body: string;
  readonly shot: string;
  readonly phoneSide: "left" | "right";
};

const Phone: React.FC<{ readonly shot: string }> = ({ shot }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Interactive.Div
      name="Phone"
      style={{
        width: 430,
        height: 900,
        borderRadius: 60,
        background: "#0B1020",
        padding: 16,
        boxShadow: "0 40px 100px rgba(15,37,87,0.35)",
        translate: interpolate(frame, [0, 1 * fps], ["0px 160px", "0px 0px"], {
          ...clamp,
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        rotate: interpolate(frame, [0, 4 * fps], ["-3deg", "2deg"], clamp),
      }}
    >
      <Img
        src={staticFile(shot)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "top",
          borderRadius: 46,
        }}
      />
    </Interactive.Div>
  );
};

const Copy: React.FC<Omit<FeatureProps, "shot" | "phoneSide">> = ({
  kicker,
  title,
  body,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ width: 860, fontFamily: FONT }}>
      <Interactive.Div
        name="Kicker"
        style={{
          display: "inline-block",
          padding: "12px 28px",
          borderRadius: 999,
          background: ACCENT_SOFT,
          color: ACCENT,
          fontSize: 34,
          fontWeight: 700,
          letterSpacing: 1,
          textTransform: "uppercase",
          opacity: interpolate(frame, [0.2 * fps, 0.6 * fps], [0, 1], clamp),
        }}
      >
        {kicker}
      </Interactive.Div>
      <Interactive.Div
        name="Feature title"
        style={{
          marginTop: 30,
          fontSize: 96,
          lineHeight: 1.05,
          fontWeight: 800,
          color: NAVY,
          letterSpacing: -2,
          opacity: interpolate(frame, [0.35 * fps, 0.9 * fps], [0, 1], clamp),
          translate: interpolate(frame, [0.35 * fps, 1.1 * fps], ["0px 40px", "0px 0px"], {
            ...clamp,
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        {title}
      </Interactive.Div>
      <Interactive.Div
        name="Feature body"
        style={{
          marginTop: 30,
          fontSize: 46,
          lineHeight: 1.35,
          fontWeight: 500,
          color: MUTED,
          opacity: interpolate(frame, [0.8 * fps, 1.4 * fps], [0, 1], clamp),
        }}
      >
        {body}
      </Interactive.Div>
    </div>
  );
};

const FeatureScene: React.FC<FeatureProps> = ({ phoneSide, shot, ...copy }) => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(160deg, white, ${SURFACE} 60%, ${ACCENT_SOFT})`,
      flexDirection: phoneSide === "left" ? "row" : "row-reverse",
      justifyContent: "center",
      alignItems: "center",
      gap: 120,
    }}
  >
    <Phone shot={shot} />
    <Copy {...copy} />
  </AbsoluteFill>
);

// ---------- Outro ----------

const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 60%, ${ACCENT}, ${NAVY} 70%)`,
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        fontFamily: FONT,
        color: "white",
      }}
    >
      <Interactive.Div
        name="Outro headline"
        style={{
          fontSize: 120,
          fontWeight: 800,
          letterSpacing: -3,
          textAlign: "center",
          lineHeight: 1.05,
          scale: interpolate(frame, [0, 0.8 * fps], [0.85, 1], {
            ...clamp,
            easing: Easing.spring({ damping: 200 }),
            output: "perceptual-scale",
          }),
          opacity: interpolate(frame, [0, 0.5 * fps], [0, 1], clamp),
        }}
      >
        Crack APPSC Group 2
        <br />
        with CA Prep
      </Interactive.Div>
      <Interactive.Div
        name="Outro pills"
        style={{
          marginTop: 60,
          display: "flex",
          gap: 24,
          opacity: interpolate(frame, [0.6 * fps, 1.2 * fps], [0, 1], clamp),
          translate: interpolate(frame, [0.6 * fps, 1.4 * fps], ["0px 30px", "0px 0px"], {
            ...clamp,
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        {["Android", "100% offline", "Apr 2025 – Oct 2026"].map((t) => (
          <div
            key={t}
            style={{
              padding: "16px 36px",
              borderRadius: 999,
              border: "3px solid rgba(255,255,255,0.5)",
              fontSize: 44,
              fontWeight: 600,
            }}
          >
            {t}
          </div>
        ))}
      </Interactive.Div>
    </AbsoluteFill>
  );
};

// ---------- Full promo ----------

export const Promo: React.FC = () => {
  const { fps } = useVideoConfig();
  const t = linearTiming({ durationInFrames: Math.round(0.5 * fps) });
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence name="Intro" durationInFrames={3 * fps}>
        <IntroScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={t} />
      <TransitionSeries.Sequence name="Notes" durationInFrames={4 * fps}>
        <FeatureScene
          kicker="Structured notes"
          title="Every month's news, exam-ready"
          body="2,629 keyword pages with tables, ⚠ traps and the exam angle."
          shot="shots/5_reader.png"
          phoneSide="left"
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={t} />
      <TransitionSeries.Sequence name="Plan" durationInFrames={4 * fps}>
        <FeatureScene
          kicker="Revision plan"
          title="Finish it all in 63 days"
          body="About 60 pages a day, newest first, with a weekly review built in."
          shot="shots/2_plan.png"
          phoneSide="right"
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={t} />
      <TransitionSeries.Sequence name="MCQs" durationInFrames={4 * fps}>
        <FeatureScene
          kicker="Practice"
          title="11,456 exam-style MCQs"
          body="Testing 97.8% of the facts in your notes, with an explanation for every answer."
          shot="shots/10_quiz_answered.png"
          phoneSide="left"
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={t} />
      <TransitionSeries.Sequence name="Listen" durationInFrames={4 * fps}>
        <FeatureScene
          kicker="Study your way"
          title="Listen, bookmark, look it up"
          body="Read-aloud, bookmarks, key terms and word meanings, all offline."
          shot="shots/15_listen.png"
          phoneSide="right"
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={t} />
      <TransitionSeries.Sequence name="Progress" durationInFrames={4 * fps}>
        <FeatureScene
          kicker="Progress"
          title="Know exactly where you stand"
          body="Pages read, streaks and MCQ results, plus a set of what to practise next."
          shot="shots/33_mcq_results.png"
          phoneSide="left"
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={t} />
      <TransitionSeries.Sequence name="Outro" durationInFrames={4 * fps}>
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
