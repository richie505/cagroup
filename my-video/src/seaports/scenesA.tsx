import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { PORTS, ROUTES } from "./data";
import { Icon, IconName } from "./icons";
import { ContainerFront, ContainerShip, Ocean, PortScene } from "./illustrations";
import { cameraAt, IndiaMap, INDIA_IN_WORLD, Marker, Route, toScreen, WorldMap, WORLD_HOME } from "./maps";
import { INDIA_W, LonLat, projIndia } from "./projection";
import { C, clamp, easeInOut, fade, FONT, prog, useT } from "./theme";
import { ChapterTag, Headline, PinLabel, SeaLabel, StatCard } from "./ui";

// ============ Scene 1 — Introduction (0:00–0:30) ============

const PRODUCTS: { icon: IconName; label: string; at: number }[] = [
  { icon: "oil", label: "Petroleum", at: 9.3 },
  { icon: "car", label: "Automobiles", at: 10.06 },
  { icon: "pill", label: "Medicines", at: 11.26 },
  { icon: "chip", label: "Electronics", at: 12.42 },
  { icon: "wheat", label: "Rice", at: 13.22 },
  { icon: "shirt", label: "Textiles", at: 13.82 },
];

export const S1Intro: React.FC = () => {
  const t = useT();
  const shipX = interpolate(t, [0, 7], [1900, 700], clamp);
  const pushA = interpolate(t, [0, 6], [1, 1.08], clamp);
  const pushB = interpolate(t, [5.5, 16], [1, 1.22], { ...clamp, easing: easeInOut });
  const fly = prog(t, 15.9, 1.1, easeInOut);
  const worldCam = cameraAt(t, [
    [0, { cx: INDIA_IN_WORLD[0], cy: INDIA_IN_WORLD[1], z: 3.2 }],
    [19.2, WORLD_HOME, 4],
  ]);
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {/* A — ocean + ship silhouette */}
      {t < 6.6 ? (
        <AbsoluteFill style={{ opacity: fade(t, 0, 5.8, 1.2), scale: pushA }}>
          <Ocean t={t} horizon={640} />
          <svg width={1920} height={1080} style={{ position: "absolute" }}>
            <ContainerShip x={shipX} y={662} scale={0.62} silhouette />
          </svg>
        </AbsoluteFill>
      ) : null}

      {/* B/C — port, camera push, products */}
      {t > 5.4 && t < 19.6 ? (
        <AbsoluteFill style={{ opacity: fade(t, 5.4, 18.9, 0.7) }}>
          <AbsoluteFill style={{ scale: pushB }}>
            <PortScene t={t} stack={prog(t, 5.6, 4, easeInOut)} />
          </AbsoluteFill>
          <AbsoluteFill style={{ backgroundColor: C.night, opacity: 0.62 * fade(t, 8.8, undefined, 0.8) }} />
          {PRODUCTS.map((p, i) => {
            const a = prog(t, p.at, 0.6);
            if (a <= 0) return null;
            const x0 = 960 + (i - 2.5) * 270;
            const x = x0 + (960 - x0) * fly;
            const y = 420 + (760 - 420) * fly;
            return (
              <div
                key={p.label}
                style={{
                  position: "absolute",
                  left: x,
                  top: y,
                  translate: "-50% -50%",
                  opacity: a * (1 - fly * 0.9),
                  scale: (0.7 + 0.3 * a) * (1 - fly * 0.75),
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <div
                  style={{
                    width: 180,
                    height: 180,
                    borderRadius: 40,
                    background: "rgba(11,42,74,0.9)",
                    border: `3px solid ${C.cyan}`,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                  }}
                >
                  <Icon name={p.icon} size={110} color={C.white} strokeWidth={3.2} />
                </div>
                <div style={{ fontFamily: FONT, fontSize: 40, fontWeight: 700, color: C.white }}>{p.label}</div>
              </div>
            );
          })}
          <div
            style={{
              position: "absolute",
              left: 960,
              top: 790,
              translate: `-50% ${(1 - prog(t, 15.2, 0.8)) * 200}px`,
              opacity: prog(t, 15.2, 0.6) * (1 - prog(t, 18.2, 0.6)),
            }}
          >
            <ContainerFront label="THE WORLD" sub="MADE IN INDIA" color="#1F6FB2" w={420} />
          </div>
        </AbsoluteFill>
      ) : null}

      {/* D — world map + title */}
      {t > 18.6 ? (
        <AbsoluteFill style={{ opacity: fade(t, 18.6, undefined, 0.9) }}>
          <WorldMap camera={worldCam} indiaGlow={prog(t, 21, 1.5)}>
            {(["rotterdam", "newyork", "dubai", "mombasa", "shanghai", "singapore", "sydney"] as const).map((r, i) => (
              <Route key={r} points={ROUTES[r]} progress={prog(t, 22.2 + i * 0.35, 3.2)} width={2.4} ship />
            ))}
          </WorldMap>
          <AbsoluteFill
            style={{
              background: "linear-gradient(180deg, rgba(4,16,31,0) 30%, rgba(4,16,31,0.85) 100%)",
              opacity: prog(t, 24.8, 1),
            }}
          />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 140, textAlign: "center" }}>
            <Headline t={t} at={25.3} size={120} style={{ letterSpacing: 2 }}>
              INDIA&apos;S SEAPORTS
            </Headline>
            <Headline t={t} at={26.1} size={54} style={{ fontWeight: 600, color: C.saffron, marginTop: 14, letterSpacing: 4 }}>
              The Gateways of Global Trade
            </Headline>
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// ============ Scene 2 — India's maritime trade (0:30–1:09) ============

const S2_CAM = { cx: INDIA_W / 2 + 380, cy: 500, z: 0.98 };

const EXIT_ROUTES: { from: string; to: LonLat }[] = [
  { from: "deendayal", to: [62, 22.5] },
  { from: "jnpa", to: [62, 16.5] },
  { from: "cochin", to: [66, 4] },
  { from: "voc", to: [84, 2] },
  { from: "chennai", to: [100, 7] },
  { from: "vizag", to: [100, 13] },
  { from: "paradip", to: [100, 17.5] },
];

export const S2Maritime: React.FC = () => {
  const t = useT();
  const cam = S2_CAM;
  const sc = (p: LonLat) => toScreen(projIndia(p), cam);
  const glow = interpolate(t, [1.2, 2.2, 4.5, 6], [0, 1, 1, 0.35], clamp);
  const islands = fade(t, 5, 9.5, 0.6);
  const seas = fade(t, 8.3, undefined, 0.8);
  const andaman = sc([92.8, 11.6]);
  const lakshadweep = sc([72.6, 10.6]);
  return (
    <AbsoluteFill>
      <IndiaMap camera={cam} draw={prog(t, 0.4, 4.2, easeInOut)} fill={prog(t, 3.6, 1.4)} coastGlow={glow}>
        {PORTS.map((p, i) => (
          <Marker key={p.id} at={projIndia(p.at)} show={prog(t, 23.8 + i * 0.13, 0.4)} r={7} />
        ))}
        {EXIT_ROUTES.map((r, i) => (
          <Route
            key={r.from}
            proj={projIndia}
            points={[PORTS.find((p) => p.id === r.from)!.at, r.to]}
            progress={prog(t, 30.8 + i * 0.25, 2.4)}
            width={3}
            color={C.cyan}
            ship
          />
        ))}
      </IndiaMap>
      {/* island highlights */}
      {[andaman, lakshadweep].map(([x, y], i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: x,
            top: y,
            width: i === 0 ? 150 : 90,
            height: i === 0 ? 260 : 120,
            translate: "-50% -50%",
            borderRadius: "50%",
            border: `3px dashed ${C.saffron}`,
            opacity: islands,
            scale: 0.8 + 0.2 * islands,
          }}
        />
      ))}
      <PinLabel x={andaman[0] - 80} y={andaman[1]} show={islands} title="Andaman & Nicobar" sub="Islands" side="left" />
      <PinLabel x={lakshadweep[0] - 40} y={lakshadweep[1]} show={islands} title="Lakshadweep" sub="Islands" side="left" />
      <SeaLabel x={sc([65.5, 15])[0]} y={sc([65.5, 15])[1]} show={seas}>Arabian Sea</SeaLabel>
      <SeaLabel x={sc([90.2, 14.8])[0]} y={sc([90.2, 14.8])[1]} show={seas}>Bay of Bengal</SeaLabel>
      <SeaLabel x={sc([80, 4.5])[0]} y={sc([80, 4.5])[1]} show={seas}>Indian Ocean</SeaLabel>

      <ChapterTag t={t} n="01" title="India's maritime trade" />

      <div style={{ position: "absolute", left: 1090, top: 300, width: 770 }}>
        <StatCard t={t} at={2.6} out={16.8} value={11000} decimals={0} suffix="+ km" label="Coastline" sub="Mainland and island territories" accent={C.cyan} />
      </div>
      <div style={{ position: "absolute", left: 1090, top: 300, width: 770 }}>
        <StatCard t={t} at={17.8} out={25.6} value={437.4} prefix="$" suffix="B" label="Merchandise exports" sub="India · FY 2024–25" />
      </div>
      <div style={{ position: "absolute", left: 1090, top: 260, width: 770 }}>
        <StatCard
          t={t}
          at={26.4}
          value={854.86}
          decimals={2}
          suffix=" MT"
          label="Cargo handled"
          sub="12 major ports · FY 2024–25"
          note="Million tonnes, including imports and all other cargo movements — not export volume alone."
          accent={C.cyan}
        />
      </div>
    </AbsoluteFill>
  );
};

