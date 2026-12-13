import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT } from "./theme";

export const CONTAINER_COLORS = ["#C0392B", "#1F6FB2", "#E67E22", "#16A085", "#8E44AD", "#D4AC0D", "#2C3E50", "#A93226"];

const wavePath = (t: number, baseY: number, amp: number, k: number, speed: number, phase: number) => {
  let d = `M0,1080L0,${baseY}`;
  for (let x = 0; x <= 1920; x += 24) {
    const y =
      baseY +
      amp * Math.sin(x * k + t * speed + phase) +
      amp * 0.4 * Math.sin(x * k * 2.3 - t * speed * 1.3 + phase * 2);
    d += `L${x},${y.toFixed(1)}`;
  }
  return `${d}L1920,1080Z`;
};

/** Sky + layered animated sea. `t` in seconds. */
export const Ocean: React.FC<{ readonly t: number; readonly horizon?: number; readonly dusk?: boolean }> = ({
  t,
  horizon = 620,
  dusk = true,
}) => (
  <AbsoluteFill>
    <AbsoluteFill
      style={{
        background: dusk
          ? `linear-gradient(180deg, #0A1F3D 0%, #1B3F6B 45%, #E59A5B ${(horizon / 1080) * 100 + 2}%, #F6C48B ${(horizon / 1080) * 100 + 3}%)`
          : `linear-gradient(180deg, #5FA8E0 0%, #A9D4F2 ${(horizon / 1080) * 100}%)`,
      }}
    />
    {dusk ? (
      <div
        style={{
          position: "absolute",
          left: 1260,
          top: horizon - 150,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,214,150,0.95) 0%, rgba(255,170,90,0.35) 45%, rgba(255,150,80,0) 70%)",
        }}
      />
    ) : null}
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={wavePath(t, horizon + i * i * 28 + i * 18, 4 + i * 4, 0.006 - i * 0.0007, 0.9 + i * 0.35, i * 1.7)}
          fill={["#1E4E7E", "#18426D", "#12365C", "#0D2B4B", "#08203A"][i]}
        />
      ))}
    </svg>
  </AbsoluteFill>
);

/** Side view of a container ship. Width ≈ 1000 units, origin at waterline-left. */
export const ContainerShip: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
  readonly silhouette?: boolean;
  readonly loaded?: number; // 0..1 how many containers are aboard
}> = ({ x, y, scale = 1, silhouette = false, loaded = 1 }) => {
  const cols = 15;
  const rows = 3;
  const total = cols * rows;
  const shown = Math.round(total * loaded);
  const boxes: React.ReactNode[] = [];
  let n = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (n++ >= shown) continue;
      boxes.push(
        <rect
          key={`${r}-${c}`}
          x={150 + c * 50}
          y={-150 - r * 34}
          width={47}
          height={32}
          fill={silhouette ? "#0B1626" : CONTAINER_COLORS[(r * 7 + c * 3) % CONTAINER_COLORS.length]}
          stroke={silhouette ? "none" : "rgba(0,0,0,0.25)"}
          strokeWidth={2}
        />,
      );
    }
  }
  const hull = silhouette ? "#0B1626" : "#1C2B3A";
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {boxes}
      {/* bridge */}
      <rect x={60} y={-230} width={70} height={115} fill={silhouette ? "#0B1626" : "#E8EEF3"} />
      <rect x={52} y={-238} width={86} height={14} fill={silhouette ? "#0B1626" : "#C9D3DC"} />
      {!silhouette ? (
        <>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={68} y={-210 + i * 28} width={54} height={8} fill="#2C4A63" />
          ))}
          <rect x={88} y={-268} width={14} height={30} fill="#C0392B" />
        </>
      ) : (
        <rect x={88} y={-268} width={14} height={30} fill="#0B1626" />
      )}
      {/* hull */}
      <path d="M0,-118 L960,-118 L1000,-70 L960,10 L40,10 L0,-60 Z" fill={hull} />
      {!silhouette ? <path d="M40,-20 L978,-20 L960,10 L40,10 Z" fill="#8E2B23" /> : null}
    </g>
  );
};

const Crane: React.FC<{ readonly x: number; readonly ground: number; readonly trolley: number }> = ({ x, ground, trolley }) => {
  const top = ground - 420;
  const tx = x - 260 + trolley * 330;
  return (
    <g stroke="#F2B134" strokeWidth={10} fill="none" strokeLinejoin="round">
      <path d={`M${x - 70},${ground} L${x - 70},${top} M${x + 70},${ground} L${x + 70},${top}`} />
      <path d={`M${x - 70},${ground - 150} L${x + 70},${ground - 150}`} />
      <path d={`M${x - 70},${ground} L${x + 70},${ground - 150} M${x + 70},${ground} L${x - 70},${ground - 150}`} strokeWidth={5} />
      <path d={`M${x - 330},${top + 30} L${x + 140},${top + 30}`} strokeWidth={14} />
      <path d={`M${x},${top - 70} L${x - 330},${top + 30} M${x},${top - 70} L${x + 140},${top + 30} M${x},${top - 70} L${x},${top + 30}`} strokeWidth={5} />
      <rect x={tx - 20} y={top + 34} width={40} height={18} fill="#F2B134" stroke="none" />
      <path d={`M${tx},${top + 52} L${tx},${top + 140}`} stroke="#ccc" strokeWidth={3} />
    </g>
  );
};

/** Port at dusk: quay, cranes, ship at berth, container stacks rising. */
export const PortScene: React.FC<{ readonly t: number; readonly stack: number }> = ({ t, stack }) => {
  const ground = 700;
  const layers = 4;
  const cols = 16;
  return (
    <AbsoluteFill>
      <Ocean t={t} horizon={560} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {/* quay */}
        <rect x={0} y={ground} width={1920} height={60} fill="#2A3442" />
        <rect x={0} y={ground + 60} width={1920} height={320} fill="#1A222D" />
        <ContainerShip x={760} y={ground + 10} scale={1.05} loaded={0.35 + 0.65 * stack} />
        {/* stacks on the quay (in front) */}
        {Array.from({ length: layers }).map((_, r) =>
          Array.from({ length: cols }).map((__, c) => {
            const idx = r * cols + c;
            const appear = Math.max(0, Math.min(1, stack * layers * 1.2 - r - (c % 5) * 0.08));
            if (appear <= 0) return null;
            return (
              <rect
                key={idx}
                x={20 + c * 118}
                y={ground + 290 - (r + 1) * 56 - (1 - appear) * 60}
                width={112}
                height={52}
                opacity={appear}
                fill={CONTAINER_COLORS[(r * 5 + c * 3) % CONTAINER_COLORS.length]}
                stroke="rgba(0,0,0,0.3)"
                strokeWidth={2}
              />
            );
          }),
        )}
        <Crane x={820} ground={ground} trolley={(Math.sin(t * 0.8) + 1) / 2} />
        <Crane x={1260} ground={ground} trolley={(Math.sin(t * 0.8 + 2) + 1) / 2} />
        <Crane x={1700} ground={ground} trolley={(Math.sin(t * 0.8 + 4) + 1) / 2} />
      </svg>
    </AbsoluteFill>
  );
};

/** Front view of a single container with a stencilled destination. */
export const ContainerFront: React.FC<{
  readonly label: string;
  readonly sub?: string;
  readonly color: string;
  readonly w?: number;
  readonly style?: React.CSSProperties;
}> = ({ label, sub, color, w = 360, style }) => (
  <div
    style={{
      width: w,
      height: w * 0.62,
      background: `repeating-linear-gradient(90deg, ${color} 0px, ${color} 14px, rgba(0,0,0,0.18) 14px, rgba(0,0,0,0.18) 18px)`,
      border: "6px solid rgba(0,0,0,0.35)",
      borderRadius: 6,
      boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      color: "rgba(255,255,255,0.92)",
      fontFamily: FONT,
      ...style,
    }}
  >
    <div style={{ fontSize: w * 0.075, fontWeight: 700, letterSpacing: 4, opacity: 0.8 }}>DESTINATION</div>
    <div style={{ fontSize: w * 0.15, fontWeight: 900, letterSpacing: 2 }}>{label}</div>
    {sub ? <div style={{ fontSize: w * 0.065, fontWeight: 600, letterSpacing: 3, opacity: 0.8 }}>{sub}</div> : null}
  </div>
);

export const Truck: React.FC<{ readonly x: number; readonly y: number; readonly color?: string; readonly label?: string }> = ({
  x,
  y,
  color = CONTAINER_COLORS[1],
  label,
}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={0} y={-150} width={330} height={120} fill={color} stroke="rgba(0,0,0,0.3)" strokeWidth={4} />
    {Array.from({ length: 14 }).map((_, i) => (
      <rect key={i} x={12 + i * 22} y={-140} width={6} height={100} fill="rgba(0,0,0,0.15)" />
    ))}
    {label ? (
      <text x={165} y={-80} fill="#fff" fontFamily={FONT} fontWeight={800} fontSize={30} textAnchor="middle">
        {label}
      </text>
    ) : null}
    <rect x={-10} y={-30} width={350} height={14} fill="#333" />
    <path d="M340,-30 L340,-110 L410,-110 L440,-70 L440,-30 Z" fill="#E8EEF3" />
    <path d="M352,-100 L402,-100 L424,-72 L352,-72 Z" fill="#7FB3D5" />
    {[40, 110, 380].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={-12} r={26} fill="#1B1B1B" />
        <circle cx={cx} cy={-12} r={10} fill="#888" />
      </g>
    ))}
  </g>
);

export const Factory: React.FC<{ readonly x: number; readonly y: number; readonly t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x},${y})`}>
    {[0, 1, 2].map((i) => {
      const yy = -300 - ((t * 40 + i * 50) % 150);
      return <circle key={i} cx={330} cy={yy} r={26 + ((t * 40 + i * 50) % 150) / 6} fill="#9FB3C8" opacity={0.35 - ((t * 40 + i * 50) % 150) / 600} />;
    })}
    <rect x={300} y={-300} width={60} height={160} fill="#3B4D61" />
    <path d="M0,0 V-160 L100,-220 V-160 L200,-220 V-160 L300,-220 V-140 L420,-140 V0 Z" fill="#2E4053" />
    {[40, 140, 240, 340].map((wx) => (
      <rect key={wx} x={wx} y={-100} width={50} height={40} fill={C.gold} opacity={0.75} />
    ))}
  </g>
);
