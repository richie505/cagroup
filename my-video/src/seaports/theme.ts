import { loadFont } from "@remotion/fonts";
import { Easing, interpolate, staticFile } from "remotion";

// Inter (SIL Open Font License), bundled in public/seaports/fonts.
const INTER: [string, string, "normal" | "italic"][] = [
  ["Regular", "400", "normal"],
  ["Medium", "500", "normal"],
  ["SemiBold", "600", "normal"],
  ["Bold", "700", "normal"],
  ["ExtraBold", "800", "normal"],
  ["Black", "900", "normal"],
  ["Italic", "400", "italic"],
  ["SemiBoldItalic", "600", "italic"],
];
for (const [file, weight, style] of INTER) {
  loadFont({ family: "InterDoc", url: staticFile(`seaports/fonts/Inter-${file}.otf`), weight, style });
}
export const FONT = "InterDoc, Inter, Helvetica, Arial, sans-serif";

export const C = {
  night: "#04101F",
  navy: "#071A33",
  deep: "#0B2A4A",
  sea: "#0E3B66",
  ocean: "#1565C0",
  cyan: "#4FC3F7",
  ice: "#B3E5FC",
  white: "#F5F8FC",
  muted: "#8FA9C7",
  land: "#16324F",
  landEdge: "#2A4E75",
  india: "#2B5C8C",
  saffron: "#FF9933",
  green: "#138808",
  gold: "#FFC857",
};

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);

/** 0→1 between t0 and t0+dur (seconds), eased. */
export const prog = (t: number, t0: number, dur: number, ease = easeOut) =>
  interpolate(t, [t0, t0 + dur], [0, 1], { ...clamp, easing: ease });

/** Fade in at `inAt` and (optionally) out at `outAt`. Times in seconds. */
export const fade = (t: number, inAt: number, outAt?: number, d = 0.5) => {
  const a = interpolate(t, [inAt, inAt + d], [0, 1], clamp);
  if (outAt === undefined) return a;
  return a * interpolate(t, [outAt, outAt + d], [1, 0], clamp);
};

import { useCurrentFrame, useVideoConfig } from "remotion";
/** Local time in seconds inside the current Sequence. */
export const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};
