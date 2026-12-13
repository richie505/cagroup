import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { ROUTES } from "./data";
import { Icon, IconName } from "./icons";
import { ContainerShip, CONTAINER_COLORS, Factory, Ocean, Truck } from "./illustrations";
import { cameraAt, IndiaMap, INDIA_HOME, INDIA_IN_WORLD, Route, WorldMap, WORLD_HOME } from "./maps";
import { projWorld } from "./projection";
import { C, clamp, easeInOut, fade, FONT, prog, useT } from "./theme";
import { ChapterTag, Headline } from "./ui";

// ============ Scene 5 — How an export works (2:36–3:07) ============

const STEPS: { label: string; icon: IconName; at: number }[] = [
  { label: "Make & transport", icon: "factory", at: 3.8 },
  { label: "Customs clearance", icon: "doc", at: 7.8 },
  { label: "Loading", icon: "crane", at: 12.0 },
  { label: "Ocean voyage", icon: "ship", at: 16.9 },
  { label: "Import & delivery", icon: "warehouse", at: 21.5 },
];

const stageOpacity = (t: number, i: number) => {
  const start = STEPS[i].at;
  const end = i < STEPS.length - 1 ? STEPS[i + 1].at : 99;
  return fade(t, start - 0.2, end - 0.4, 0.45);
};

const Stepper: React.FC<{ readonly t: number }> = ({ t }) => {
  const active = STEPS.reduce((acc, s, i) => (t >= s.at ? i : acc), -1);
  const lineP = interpolate(t, STEPS.map((s) => s.at), STEPS.map((_, i) => i / (STEPS.length - 1)), clamp);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 290,
        background: "linear-gradient(180deg, rgba(4,16,31,0) 0%, rgba(4,16,31,0.92) 35%)",
        opacity: prog(t, 2.6, 0.8),
      }}
    >
      <div style={{ position: "absolute", left: 200, right: 200, top: 128, height: 6, background: "rgba(143,169,199,0.3)", borderRadius: 3 }}>
        <div style={{ width: `${lineP * 100}%`, height: "100%", background: C.saffron, borderRadius: 3 }} />
      </div>
      {STEPS.map((s, i) => {
        const x = 200 + (i * (1920 - 400)) / (STEPS.length - 1);
        const state = i < active ? "done" : i === active ? "active" : "todo";
        const pop = state === "active" ? 1 + 0.12 * (1 - prog(t, s.at, 0.5)) : 1;
        return (
          <div key={s.label} style={{ position: "absolute", left: x, top: 130, translate: "-50% -50%", textAlign: "center", fontFamily: FONT }}>
            <div
              style={{
                width: 112,
                height: 112,
                margin: "0 auto",
                borderRadius: "50%",
                background: state === "active" ? C.saffron : state === "done" ? C.sea : C.navy,
                border: `4px solid ${state === "todo" ? "rgba(143,169,199,0.4)" : state === "active" ? "#fff" : C.cyan}`,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                scale: pop,
                boxShadow: state === "active" ? `0 0 40px ${C.saffron}99` : "none",
              }}
            >
              <Icon name={s.icon} size={62} color={state === "active" ? C.night : C.white} strokeWidth={3.5} />
            </div>
            <div
              style={{
                position: "absolute",
                top: 130,
                left: "50%",
                translate: "-50% 0",
                whiteSpace: "nowrap",
                fontSize: 32,
                fontWeight: state === "active" ? 800 : 600,
                color: state === "todo" ? C.muted : C.white,
              }}
            >
              {i + 1}. {s.label}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const CHECKS = ["Exporter & buyer details", "Commercial invoice", "Packing list", "Customs inspection"];

export const S5Process: React.FC = () => {
  const t = useT();
  const truckX = interpolate(t, [4.4, 7.6], [430, 1500], { ...clamp, easing: easeInOut });
  const boxY = interpolate(t, [12.4, 15.2], [-200, 50], { ...clamp, easing: easeInOut });
  const voyageCam = { cx: projWorld([40, 30])[0], cy: projWorld([40, 30])[1] + 40, z: 2.1 };
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.deep} 0%, ${C.navy} 100%)` }}>
      {/* intro title */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: fade(t, 0, 3.4, 0.5) }}>
        <Headline t={t} at={0.4} size={110}>
          How does an export work?
        </Headline>
      </AbsoluteFill>

      {/* 1 — factory → truck → port */}
      <AbsoluteFill style={{ opacity: stageOpacity(t, 0) }}>
        <Ocean t={t} horizon={560} dusk={false} />
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          <rect x={0} y={640} width={1920} height={440} fill="#5D6D7E" />
          <rect x={0} y={700} width={1920} height={70} fill="#34495E" />
          {Array.from({ length: 20 }).map((_, i) => (
            <rect key={i} x={i * 110 - ((t * 200) % 110)} y={731} width={60} height={8} fill="#F4D03F" />
          ))}
          <Factory x={60} y={700} t={t} />
          <g transform="translate(1660,700)">
            <path d="M0,0 V-330 h20 V0 Z M-120,-300 H160 M10,-380 L-120,-300 M10,-380 L160,-300" stroke="#F2B134" strokeWidth={12} fill="none" />
          </g>
          <Truck x={truckX} y={765} label="EXPORT" color={CONTAINER_COLORS[0]} />
        </svg>
      </AbsoluteFill>

      {/* 2 — customs */}
      <AbsoluteFill style={{ opacity: stageOpacity(t, 1), justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            position: "absolute",
            top: 110,
            left: 580,
            width: 760,
            height: 600,
            background: "#F5F8FC",
            borderRadius: 20,
            boxShadow: "0 40px 100px rgba(0,0,0,0.5)",
            padding: "44px 56px",
            fontFamily: FONT,
            color: C.navy,
            rotate: "-2deg",
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: 5, color: "#5A6B88" }}>CUSTOMS · EXPORT</div>
          <div style={{ fontSize: 54, fontWeight: 900, marginTop: 6 }}>Shipping Bill</div>
          <div style={{ height: 3, background: "#D5DEE8", margin: "24px 0" }} />
          {CHECKS.map((c, i) => {
            const a = prog(t, 8.4 + i * 0.55, 0.35);
            return (
              <div key={c} style={{ display: "flex", alignItems: "center", gap: 22, margin: "20px 0", fontSize: 38, fontWeight: 600 }}>
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 10,
                    border: "3px solid #9AA9BC",
                    background: a > 0 ? `rgba(19,136,8,${a})` : "transparent",
                    color: "#fff",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: 32,
                    fontWeight: 900,
                  }}
                >
                  {a > 0.5 ? "✓" : ""}
                </div>
                {c}
              </div>
            );
          })}
          <div
            style={{
              position: "absolute",
              right: 40,
              bottom: 50,
              padding: "10px 30px",
              border: `8px solid ${C.green}`,
              color: C.green,
              fontSize: 66,
              fontWeight: 900,
              letterSpacing: 6,
              borderRadius: 12,
              rotate: "-14deg",
              opacity: prog(t, 10.7, 0.15),
              scale: interpolate(t, [10.7, 10.95], [2.2, 1], clamp),
            }}
          >
            CLEARED
          </div>
        </div>
      </AbsoluteFill>

      {/* 3 — loading */}
      <AbsoluteFill style={{ opacity: stageOpacity(t, 2) }}>
        <Ocean t={t} horizon={520} />
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          <ContainerShip x={420} y={690} scale={1.1} loaded={t < 15.2 ? 0.72 : 0.74} />
          <g stroke="#F2B134" strokeWidth={14} fill="none">
            <path d="M1500,820 V170 M1380,820 V170 M300,180 H1600" />
          </g>
          <rect x={870} y={160} width={70} height={30} fill="#F2B134" />
          <path d={`M905,190 V${boxY + 400}`} stroke="#ddd" strokeWidth={4} />
          <rect x={850} y={boxY + 400} width={110} height={70} fill={CONTAINER_COLORS[2]} stroke="rgba(0,0,0,0.3)" strokeWidth={3} />
        </svg>
      </AbsoluteFill>

      {/* 4 — voyage */}
      <AbsoluteFill style={{ opacity: stageOpacity(t, 3) }}>
        <WorldMap camera={voyageCam} indiaGlow={0.6}>
          <Route points={ROUTES.rotterdam} progress={prog(t, 17.2, 4, easeInOut)} width={2} ship color={C.gold} />
        </WorldMap>
      </AbsoluteFill>

      {/* 5 — import & delivery */}
      <AbsoluteFill style={{ opacity: stageOpacity(t, 4) }}>
        <div
          style={{
            position: "absolute",
            top: 230,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 40,
            fontFamily: FONT,
          }}
        >
          {(
            [
              { icon: "ship", label: "Destination port", at: 21.6 },
              { icon: "doc", label: "Import procedures", at: 23.0 },
              { icon: "warehouse", label: "Distributors", at: 26.0 },
              { icon: "store", label: "Businesses", at: 27.2 },
              { icon: "home", label: "Consumers", at: 28.0 },
            ] as { icon: IconName; label: string; at: number }[]
          ).map((s, i) => {
            const a = prog(t, s.at, 0.5);
            return (
              <React.Fragment key={s.label}>
                {i > 0 ? <div style={{ fontSize: 60, color: C.saffron, opacity: a }}>→</div> : null}
                <div style={{ textAlign: "center", opacity: a, scale: 0.85 + 0.15 * a }}>
                  <div
                    style={{
                      width: 200,
                      height: 200,
                      borderRadius: 40,
                      background: "rgba(14,59,102,0.7)",
                      border: `3px solid ${C.cyan}`,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <Icon name={s.icon} size={120} color={C.white} strokeWidth={3} />
                  </div>
                  <div style={{ marginTop: 20, fontSize: 34, fontWeight: 700, color: C.white }}>{s.label}</div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </AbsoluteFill>

      <Stepper t={t} />
      <ChapterTag t={t - 2.6} n="04" title="How an export works" />
    </AbsoluteFill>
  );
};

// ============ Scene 6 — Conclusion (3:07–3:43) ============

const ALL_ROUTES = ["dubai", "rotterdam", "singapore", "mombasa", "newyork", "jeddah", "shanghai", "durban", "tokyo", "sydney", "santos"] as const;

export const S6Conclusion: React.FC = () => {
  const t = useT();
  const shipX = interpolate(t, [0, 6], [300, 640], clamp);
  const cam = cameraAt(t, [
    [0, WORLD_HOME],
    [18, { cx: INDIA_IN_WORLD[0] - 60, cy: INDIA_IN_WORLD[1] + 10, z: 1.45 }, 11],
  ]);
  const words = [
    { w: "Farmers", at: 6.2 },
    { w: "Manufacturers", at: 7.2 },
    { w: "Industries", at: 8.3 },
    { w: "→ The global economy", at: 9.4 },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {/* A — ship to open ocean */}
      {t < 6.2 ? (
        <AbsoluteFill style={{ opacity: fade(t, 0, 5.4, 0.7), scale: interpolate(t, [0, 6], [1.04, 1], clamp) }}>
          <Ocean t={t} horizon={600} />
          <svg width={1920} height={1080} style={{ position: "absolute" }}>
            <ContainerShip x={shipX} y={690} scale={0.9} />
          </svg>
        </AbsoluteFill>
      ) : null}

      {/* B — global network */}
      {t > 5.2 && t < 30 ? (
        <AbsoluteFill style={{ opacity: fade(t, 5.2, 29.2, 0.8) }}>
          <WorldMap camera={cam} indiaGlow={prog(t, 6, 2)} tricolour={prog(t, 17.6, 2)}>
            {ALL_ROUTES.map((r, i) => (
              <Route key={r} points={ROUTES[r]} progress={prog(t, 5.8 + i * 0.85, 3.4, easeInOut)} width={2.2 / cam.z} ship />
            ))}
          </WorldMap>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 110, display: "flex", justifyContent: "center", gap: 26 }}>
            {words.map((w) => (
              <div
                key={w.w}
                style={{
                  fontFamily: FONT,
                  fontSize: 44,
                  fontWeight: 700,
                  color: w.w.startsWith("→") ? C.saffron : C.white,
                  background: "rgba(4,16,31,0.75)",
                  borderRadius: 999,
                  padding: "12px 30px",
                  opacity: fade(t, w.at, 15.8, 0.5),
                  translate: `0px ${(1 - prog(t, w.at, 0.5)) * 30}px`,
                }}
              >
                {w.w}
              </div>
            ))}
          </div>
        </AbsoluteFill>
      ) : null}

      {/* C — final title */}
      {t > 29.2 ? (
        <AbsoluteFill style={{ opacity: fade(t, 29.2, 34.9, 0.8) }}>
          <AbsoluteFill style={{ opacity: 0.55 }}>
            <IndiaMap camera={{ ...INDIA_HOME, z: 1.02 }} draw={prog(t, 29.2, 3, easeInOut)} fill={0.25} coastGlow={0.7} />
          </AbsoluteFill>
          <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(4,16,31,0.2) 0%, rgba(4,16,31,0.85) 75%)" }} />
          <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center" }}>
            <Headline t={t} at={29.8} size={190} style={{ letterSpacing: 24, fontWeight: 900 }}>
              INDIA
            </Headline>
            <div style={{ width: interpolate(t, [30.4, 31.4], [0, 700], { ...clamp, easing: easeInOut }), height: 6, margin: "26px 0", background: `linear-gradient(90deg, ${C.saffron}, #fff, ${C.green})` }} />
            <Headline t={t} at={30.8} size={64} style={{ letterSpacing: 10, fontWeight: 700 }}>
              A GATEWAY TO GLOBAL TRADE
            </Headline>
          </AbsoluteFill>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 60,
              textAlign: "center",
              fontFamily: FONT,
              fontSize: 24,
              color: C.muted,
              opacity: prog(t, 31.8, 1),
            }}
          >
            Sources: Ministry of Commerce and Industry; Ministry of Ports, Shipping and Waterways, Government of India · Figures for FY 2024–25
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
