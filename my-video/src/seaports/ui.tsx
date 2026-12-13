import React from "react";
import { interpolate } from "remotion";
import { C, clamp, easeOut, FONT, prog } from "./theme";

/** Small chapter label in the top-left corner. */
export const ChapterTag: React.FC<{ readonly t: number; readonly n: string; readonly title: string; readonly out?: number }> = ({
  t,
  n,
  title,
  out,
}) => {
  const a = prog(t, 0.2, 0.8) * (out === undefined ? 1 : interpolate(t, [out, out + 0.5], [1, 0], clamp));
  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        top: 70,
        display: "flex",
        alignItems: "center",
        gap: 18,
        fontFamily: FONT,
        opacity: a,
        translate: `${(1 - a) * -30}px 0px`,
      }}
    >
      <div
        style={{
          fontSize: 26,
          fontWeight: 800,
          color: C.night,
          background: C.saffron,
          borderRadius: 6,
          padding: "4px 12px",
        }}
      >
        {n}
      </div>
      <div style={{ fontSize: 30, fontWeight: 700, color: C.white, letterSpacing: 3, textTransform: "uppercase" }}>{title}</div>
    </div>
  );
};

export const Headline: React.FC<{
  readonly t: number;
  readonly at: number;
  readonly out?: number;
  readonly children: React.ReactNode;
  readonly size?: number;
  readonly style?: React.CSSProperties;
}> = ({ t, at, out, children, size = 84, style }) => {
  const a = prog(t, at, 0.9);
  const o = out === undefined ? 1 : interpolate(t, [out, out + 0.5], [1, 0], clamp);
  return (
    <div
      style={{
        fontFamily: FONT,
        fontSize: size,
        fontWeight: 800,
        color: C.white,
        letterSpacing: -1,
        lineHeight: 1.08,
        textShadow: "0 6px 30px rgba(0,0,0,0.55)",
        opacity: a * o,
        translate: `0px ${(1 - a) * 40}px`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const fmt = (v: number, decimals: number) =>
  v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/** Large animated statistic with count-up. */
export const StatCard: React.FC<{
  readonly t: number;
  readonly at: number;
  readonly out?: number;
  readonly value: number;
  readonly decimals?: number;
  readonly prefix?: string;
  readonly suffix?: string;
  readonly label: string;
  readonly sub: string;
  readonly note?: string;
  readonly accent?: string;
  readonly style?: React.CSSProperties;
}> = ({ t, at, out, value, decimals = 1, prefix = "", suffix = "", label, sub, note, accent = C.saffron, style }) => {
  const a = prog(t, at, 0.7);
  if (a <= 0) return null;
  const o = out === undefined ? 1 : interpolate(t, [out, out + 0.5], [1, 0], clamp);
  const count = interpolate(t, [at, at + 1.8], [0, value], { ...clamp, easing: easeOut });
  return (
    <div
      style={{
        fontFamily: FONT,
        padding: "34px 44px",
        borderRadius: 24,
        background: "rgba(7,26,51,0.78)",
        border: `2px solid rgba(79,195,247,0.25)`,
        borderLeft: `10px solid ${accent}`,
        boxShadow: "0 30px 80px rgba(0,0,0,0.45)",
        opacity: a * o,
        scale: interpolate(a, [0, 1], [0.92, 1]),
        ...style,
      }}
    >
      <div style={{ fontSize: 132, fontWeight: 900, color: C.white, lineHeight: 1, letterSpacing: -3, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
        {prefix}
        {fmt(count, decimals)}
        <span style={{ fontSize: 76, color: accent, marginLeft: 8 }}>{suffix}</span>
      </div>
      <div style={{ fontSize: 46, fontWeight: 700, color: C.white, marginTop: 18 }}>{label}</div>
      <div style={{ fontSize: 32, fontWeight: 500, color: C.muted, marginTop: 6 }}>{sub}</div>
      {note ? (
        <div
          style={{
            fontSize: 26,
            fontWeight: 500,
            color: C.ice,
            marginTop: 20,
            paddingTop: 16,
            borderTop: "1px solid rgba(179,229,252,0.25)",
            maxWidth: 640,
            lineHeight: 1.35,
          }}
        >
          {note}
        </div>
      ) : null}
    </div>
  );
};

/** Label that sits next to a point on screen. */
export const PinLabel: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly show: number;
  readonly title: string;
  readonly sub?: string;
  readonly side?: "left" | "right";
  readonly big?: boolean;
}> = ({ x, y, show, title, sub, side = "right", big = false }) => {
  if (show <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: side === "right" ? x + 26 : undefined,
        right: side === "left" ? 1920 - x + 26 : undefined,
        top: y,
        translate: `${(1 - show) * (side === "right" ? -20 : 20)}px -50%`,
        opacity: show,
        fontFamily: FONT,
        textAlign: side === "right" ? "left" : "right",
        background: big ? "rgba(4,16,31,0.82)" : "rgba(4,16,31,0.6)",
        borderRadius: 12,
        padding: big ? "14px 22px" : "6px 14px",
        border: big ? `2px solid ${C.saffron}` : "none",
        whiteSpace: "nowrap",
      }}
    >
      <div style={{ fontSize: big ? 44 : 28, fontWeight: 800, color: C.white }}>{title}</div>
      {sub ? <div style={{ fontSize: big ? 28 : 22, fontWeight: 500, color: C.ice, marginTop: 2 }}>{sub}</div> : null}
    </div>
  );
};

export const SeaLabel: React.FC<{ readonly x: number; readonly y: number; readonly show: number; readonly children: React.ReactNode }> = ({
  x,
  y,
  show,
  children,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      translate: "-50% -50%",
      opacity: show * 0.85,
      fontFamily: FONT,
      fontSize: 34,
      fontWeight: 600,
      fontStyle: "italic",
      letterSpacing: 8,
      color: C.ice,
      textTransform: "uppercase",
      whiteSpace: "nowrap",
    }}
  >
    {children}
  </div>
);
