import { evolvePath, getLength, getPointAtLength } from "@remotion/paths";
import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { INDIA_LOCAL, INDIA_WORLD, NEIGHBOURS_LOCAL, WORLD } from "./geo";
import {
  INDIA_H,
  INDIA_W,
  LonLat,

  projWorld,
  smoothPath,
  WORLD_H,
  WORLD_W,
  XY,
} from "./projection";
import { C, clamp } from "./theme";

export type Camera = { cx: number; cy: number; z: number };

/** Interpolate camera keyframes [timeSec, camera] with easing. */
export const cameraAt = (
  t: number,
  keys: readonly (readonly [number, Camera, number?])[],
): Camera => {
  let cam = keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, c1, dur = 1.6] = keys[i];
    const prev = cam;
    const p = interpolate(t, [t1, t1 + dur], [0, 1], {
      ...clamp,
      easing: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
    });
    cam = {
      cx: prev.cx + (c1.cx - prev.cx) * p,
      cy: prev.cy + (c1.cy - prev.cy) * p,
      z: prev.z * Math.pow(c1.z / prev.z, p),
    };
  }
  return cam;
};

/** Screen position (1920x1080) of a map point under a camera. */
export const toScreen = ([x, y]: XY, cam: Camera): XY => [
  960 + (x - cam.cx) * cam.z,
  540 + (y - cam.cy) * cam.z,
];

const OceanBg: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at 50% 45%, ${C.sea} 0%, ${C.navy} 55%, ${C.night} 100%)`,
    }}
  />
);

const Graticule: React.FC<{ w: number; h: number; step: number }> = ({ w, h, step }) => {
  const lines: string[] = [];
  for (let x = 0; x <= w; x += step) lines.push(`M${x},0V${h}`);
  for (let y = 0; y <= h; y += step) lines.push(`M0,${y}H${w}`);
  return <path d={lines.join("")} stroke={C.cyan} strokeOpacity={0.06} strokeWidth={1} fill="none" />;
};

// ---------------- World map ----------------

export const WORLD_HOME: Camera = { cx: WORLD_W / 2, cy: WORLD_H / 2 + 20, z: 1 };
export const INDIA_IN_WORLD = projWorld([79, 21]);

export const WorldMap: React.FC<{
  readonly camera?: Camera;
  readonly indiaGlow?: number;
  readonly tricolour?: number;
  readonly opacity?: number;
  readonly children?: React.ReactNode;
}> = ({ camera = WORLD_HOME, indiaGlow = 0, tricolour = 0, opacity = 1, children }) => {
  return (
    <AbsoluteFill style={{ opacity }}>
      <OceanBg />
      <svg
        width={WORLD_W}
        height={WORLD_H}
        viewBox={`0 0 ${WORLD_W} ${WORLD_H}`}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          overflow: "visible",
          transformOrigin: "0 0",
          transform: `translate(960px,540px) scale(${camera.z}) translate(${-camera.cx}px,${-camera.cy}px)`,
        }}
      >
        <defs>
          <linearGradient id="tricolourW" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.2" stopColor={C.saffron} />
            <stop offset="0.5" stopColor="#FFFFFF" />
            <stop offset="0.8" stopColor={C.green} />
          </linearGradient>
          <filter id="glowW" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>
        <Graticule w={WORLD_W} h={WORLD_H} step={WORLD_W / 29} />
        <path d={WORLD} fill={C.land} stroke={C.landEdge} strokeWidth={0.8 / camera.z} />
        <path
          d={INDIA_WORLD}
          fill={C.india}
          stroke={C.saffron}
          strokeOpacity={indiaGlow}
          strokeWidth={6 / camera.z}
          filter="url(#glowW)"
        />
        <path d={INDIA_WORLD} fill={C.india} stroke={C.ice} strokeWidth={1 / camera.z} strokeOpacity={0.4 + 0.6 * indiaGlow} />
        <path d={INDIA_WORLD} fill="url(#tricolourW)" opacity={tricolour * 0.85} />
        {children}
      </svg>
    </AbsoluteFill>
  );
};

// ---------------- India map ----------------

export const INDIA_HOME: Camera = { cx: INDIA_W / 2, cy: INDIA_H / 2, z: 1 };

export const IndiaMap: React.FC<{
  readonly camera?: Camera;
  readonly draw?: number; // 0..1 outline drawing
  readonly fill?: number; // 0..1 land fill
  readonly coastGlow?: number;
  readonly tricolour?: number;
  readonly children?: React.ReactNode;
  readonly left?: number;
  readonly top?: number;
}> = ({ camera = INDIA_HOME, draw = 1, fill = 1, coastGlow = 0, tricolour = 0, children }) => {
  const z = camera.z;
  return (
    <AbsoluteFill>
      <OceanBg />
      <svg
        width={INDIA_W}
        height={INDIA_H}
        viewBox={`0 0 ${INDIA_W} ${INDIA_H}`}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          overflow: "visible",
          transformOrigin: "0 0",
          transform: `translate(960px,540px) scale(${z}) translate(${-camera.cx}px,${-camera.cy}px)`,
        }}
      >
        <defs>
          <filter id="glowI" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <linearGradient id="tricolourI" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.25" stopColor={C.saffron} />
            <stop offset="0.5" stopColor="#FFFFFF" />
            <stop offset="0.75" stopColor={C.green} />
          </linearGradient>
        </defs>
        <Graticule w={INDIA_W * 3} h={INDIA_H * 3} step={INDIA_W / 8} />
        <path d={NEIGHBOURS_LOCAL} fill={C.land} stroke={C.landEdge} strokeWidth={1 / z} opacity={0.35 + 0.65 * fill} />
        <path d={INDIA_LOCAL} fill={C.india} opacity={fill} />
        <path d={INDIA_LOCAL} fill="url(#tricolourI)" opacity={tricolour * 0.8} />
        <path
          d={INDIA_LOCAL}
          fill="none"
          stroke={C.saffron}
          strokeWidth={10 / z}
          strokeOpacity={coastGlow}
          filter="url(#glowI)"
        />
        <path
          d={INDIA_LOCAL}
          fill="none"
          stroke={C.ice}
          strokeWidth={2.2 / z}
          pathLength={1}
          strokeDasharray="1 1"
          strokeDashoffset={1 - draw}
        />
        {children}
      </svg>
    </AbsoluteFill>
  );
};

// ---------------- Routes & markers (inside either svg) ----------------

export const Route: React.FC<{
  readonly points: readonly LonLat[];
  readonly progress: number;
  readonly proj?: (p: LonLat) => XY;
  readonly color?: string;
  readonly width?: number;
  readonly ship?: boolean;
  readonly opacity?: number;
}> = ({ points, progress, proj = projWorld, color = C.cyan, width = 3, ship = false, opacity = 1 }) => {
  const d = useMemo(() => smoothPath(points.map(proj)), [points, proj]);
  const len = useMemo(() => getLength(d), [d]);
  if (progress <= 0) return null;
  const evo = evolvePath(progress, d);
  const head = getPointAtLength(d, Math.min(len, len * progress));
  return (
    <g opacity={opacity}>
      <path d={d} fill="none" stroke={color} strokeWidth={width * 4} strokeOpacity={0.18} strokeLinecap="round" {...evo} />
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" {...evo} />
      {ship && head && progress < 1 ? (
        <circle cx={head.x} cy={head.y} r={width * 2.4} fill="#fff" stroke={color} strokeWidth={width} />
      ) : null}
    </g>
  );
};

export const Marker: React.FC<{
  readonly at: XY;
  readonly show: number;
  readonly r?: number;
  readonly color?: string;
  readonly pulse?: boolean;
}> = ({ at, show, r = 7, color = C.saffron, pulse = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (show <= 0) return null;
  const ph = ((frame / fps) % 1.6) / 1.6;
  return (
    <g opacity={show}>
      {pulse ? (
        <circle cx={at[0]} cy={at[1]} r={r * (1 + ph * 2.6)} fill="none" stroke={color} strokeWidth={r * 0.35} opacity={1 - ph} />
      ) : null}
      <circle cx={at[0]} cy={at[1]} r={r * show} fill={color} stroke="#fff" strokeWidth={r * 0.35} />
    </g>
  );
};
