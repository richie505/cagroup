import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { MARKETS, Port, PORTS, portById, ROUTES } from "./data";
import { Icon, IconName } from "./icons";
import { Camera, cameraAt, IndiaMap, INDIA_HOME, Marker, Route, toScreen, WorldMap, WORLD_HOME } from "./maps";
import { LonLat, projIndia, projWorld } from "./projection";
import { C, clamp, easeOut, fade, FONT, prog, useT } from "./theme";
import { ChapterTag, Headline, PinLabel } from "./ui";

// ============ Scene 3 — What does India export? (1:09–1:53) ============

const BASKET: { icon: IconName; label: string; at: number }[] = [
  { icon: "gear", label: "Engineering goods", at: 3.7 },
  { icon: "oil", label: "Petroleum products", at: 5.0 },
  { icon: "chip", label: "Electronics", at: 6.3 },
  { icon: "pill", label: "Pharmaceuticals", at: 7.8 },
  { icon: "flask", label: "Chemicals", at: 9.3 },
  { icon: "shirt", label: "Textiles", at: 10.0 },
  { icon: "car", label: "Automobiles", at: 11.0 },
  { icon: "wheat", label: "Agricultural products", at: 12.0 },
];

const TOTAL = 437.4;
const BARS: { icon: IconName; label: string; value: number; at: number; color: string }[] = [
  { icon: "gear", label: "Engineering goods", value: 116.8, at: 19.2, color: C.saffron },
  { icon: "chip", label: "Electronic goods", value: 38.6, at: 25.4, color: C.cyan },
  { icon: "pill", label: "Drugs & pharmaceuticals", value: 30.5, at: 30.0, color: "#7BD389" },
];

const MARKET_AT = [37.9, 39.1, 39.9, 40.8, 41.9];

export const S3Exports: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 30%, ${C.deep} 0%, ${C.navy} 60%, ${C.night} 100%)` }}>
      {/* A — export basket */}
      {t < 16.6 ? (
        <AbsoluteFill style={{ opacity: fade(t, 0, 15.8, 0.6) }}>
          <div style={{ position: "absolute", top: 150, left: 0, right: 0, textAlign: "center" }}>
            <Headline t={t} at={0.5} size={92}>
              What does India send to the world?
            </Headline>
          </div>
          <div
            style={{
              position: "absolute",
              top: 360,
              left: 160,
              right: 160,
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 36,
            }}
          >
            {BASKET.map((b) => {
              const a = prog(t, b.at, 0.6);
              return (
                <div
                  key={b.label}
                  style={{
                    height: 260,
                    borderRadius: 28,
                    background: "rgba(14,59,102,0.55)",
                    border: `2px solid rgba(79,195,247,${0.15 + 0.4 * a})`,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 18,
                    opacity: a,
                    scale: 0.85 + 0.15 * a,
                  }}
                >
                  <Icon name={b.icon} size={110} color={C.white} strokeWidth={3} />
                  <div style={{ fontFamily: FONT, fontSize: 38, fontWeight: 700, color: C.white, textAlign: "center" }}>{b.label}</div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      ) : null}

      {/* B — bar chart */}
      {t > 16 && t < 36 ? (
        <AbsoluteFill style={{ opacity: fade(t, 16, 35.2, 0.6) }}>
          <div style={{ position: "absolute", left: 160, top: 150 }}>
            <Headline t={t} at={16.4} size={72}>
              India&apos;s export leaders
            </Headline>
            <Headline t={t} at={16.8} size={38} style={{ fontWeight: 500, color: C.muted, marginTop: 12 }}>
              Export value in FY 2024–25 · US$ billion
            </Headline>
          </div>
          {BARS.map((b, i) => {
            const a = prog(t, b.at, 0.6);
            const g = prog(t, b.at + 0.2, 1.8, easeOut);
            const v = b.value * g;
            const pct = (b.value / TOTAL) * 100;
            return (
              <div
                key={b.label}
                style={{
                  position: "absolute",
                  left: 160,
                  top: 390 + i * 190,
                  width: 1600,
                  opacity: a,
                  translate: `${(1 - a) * -40}px 0px`,
                  fontFamily: FONT,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 14 }}>
                  <Icon name={b.icon} size={56} color={b.color} strokeWidth={3.5} />
                  <div style={{ fontSize: 44, fontWeight: 700, color: C.white }}>{b.label}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
                  <div
                    style={{
                      height: 64,
                      width: (b.value / 116.8) * 1000 * g,
                      borderRadius: 12,
                      background: `linear-gradient(90deg, ${b.color}AA, ${b.color})`,
                      boxShadow: `0 0 30px ${b.color}55`,
                    }}
                  />
                  <div style={{ fontSize: 64, fontWeight: 900, color: C.white, fontVariantNumeric: "tabular-nums" }}>${v.toFixed(1)}B</div>
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 700,
                      color: C.night,
                      background: b.color,
                      borderRadius: 999,
                      padding: "6px 18px",
                      opacity: prog(t, b.at + 1.6, 0.5),
                    }}
                  >
                    {pct.toFixed(1)}% of total
                  </div>
                </div>
              </div>
            );
          })}
          <div
            style={{
              position: "absolute",
              left: 160,
              bottom: 80,
              fontFamily: FONT,
              fontSize: 28,
              color: C.muted,
              opacity: prog(t, 20, 1),
            }}
          >
            Share of India&apos;s total merchandise exports of $437.4 billion · Source: Ministry of Commerce and Industry
          </div>
        </AbsoluteFill>
      ) : null}

      {/* C — markets */}
      {t > 35.2 ? (
        <AbsoluteFill style={{ opacity: fade(t, 35.2, undefined, 0.8) }}>
          <WorldMap camera={WORLD_HOME} indiaGlow={0.8}>
            {MARKETS.map((m, i) => (
              <Route key={m.label} points={ROUTES[m.route]} progress={prog(t, MARKET_AT[i] - 1.2, 1.8)} width={3} ship />
            ))}
            {MARKETS.map((m, i) => (
              <Marker key={m.label} at={projWorld(m.at)} show={prog(t, MARKET_AT[i], 0.4)} r={8} color={C.cyan} />
            ))}
          </WorldMap>
          {MARKETS.map((m, i) => {
            const [x, y] = toScreen(projWorld(m.at), WORLD_HOME);
            return (
              <PinLabel
                key={m.label}
                x={x}
                y={y - 40}
                show={prog(t, MARKET_AT[i], 0.5)}
                title={m.label}
                big
                side={m.label === "Middle East" ? "left" : "right"}
              />
            );
          })}
          <ChapterTag t={t - 35.2} n="02" title="Export markets" />
        </AbsoluteFill>
      ) : null}
      {t < 35.2 ? <ChapterTag t={t} n="02" title="What India exports" out={34.6} /> : null}
    </AbsoluteFill>
  );
};

// ============ Scene 4 — Important seaports (1:53–2:36) ============

const at = (ll: LonLat, z: number): Camera => {
  const [cx, cy] = projIndia(ll);
  return { cx, cy, z };
};

const CAM_KEYS = [
  [0, INDIA_HOME],
  [5.2, at([73.5, 19.8], 2.3), 1.8],
  [18.7, at([84.6, 18.8], 2.3), 1.8],
  [28.6, at([79.6, 11.6], 2.2), 1.6],
  [36.8, INDIA_HOME, 2.2],
] as const;

type Named = { id: string; at: number; until: number; side: "left" | "right"; dy?: number };
const NAMED: Named[] = [
  { id: "jnpa", at: 6.7, until: 18.5, side: "right", dy: 26 },
  { id: "deendayal", at: 12.8, until: 18.5, side: "left" },
  { id: "mumbai", at: 14.8, until: 18.5, side: "left", dy: 10 },
  { id: "paradip", at: 20.3, until: 28.4, side: "right" },
  { id: "vizag", at: 24.5, until: 28.4, side: "right" },
  { id: "chennai", at: 29.4, until: 36.6, side: "right", dy: 45 },
  { id: "kamarajar", at: 30.1, until: 36.6, side: "right", dy: -45 },
  { id: "voc", at: 31.1, until: 36.6, side: "right" },
];

const PortCard: React.FC<{ readonly port: Port; readonly show: number }> = ({ port, show }) => (
  <div
    style={{
      position: "absolute",
      left: 90,
      bottom: 90,
      opacity: show,
      translate: `${(1 - show) * -40}px 0px`,
      fontFamily: FONT,
      background: "rgba(4,16,31,0.85)",
      borderLeft: `10px solid ${C.saffron}`,
      borderRadius: 16,
      padding: "24px 36px",
      minWidth: 620,
    }}
  >
    <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: 4, color: C.saffron }}>
      {port.coast === "west" ? "WESTERN COAST" : "EASTERN COAST"}
    </div>
    <div style={{ fontSize: 58, fontWeight: 800, color: C.white, marginTop: 6 }}>{port.name}</div>
    <div style={{ fontSize: 32, fontWeight: 500, color: C.ice, marginTop: 4 }}>{port.place}</div>
    {port.note ? <div style={{ fontSize: 30, fontWeight: 500, color: C.muted, marginTop: 10 }}>{port.note}</div> : null}
  </div>
);

export const S4Ports: React.FC = () => {
  const t = useT();
  const cam = cameraAt(t, CAM_KEYS);
  const current = [...NAMED].reverse().find((n) => t >= n.at && t < n.until + 0.3);
  const lit = (id: string) => {
    const n = NAMED.find((x) => x.id === id);
    if (!n) return 0;
    return prog(t, n.at, 0.4);
  };
  return (
    <AbsoluteFill>
      <IndiaMap camera={cam} coastGlow={0.25}>
        {PORTS.map((p) => (
          <Marker
            key={p.id}
            at={projIndia(p.at)}
            show={Math.max(0.45, lit(p.id), prog(t, 37.2, 0.6))}
            r={(lit(p.id) > 0 || t > 37 ? 8 : 5) / cam.z}
            pulse={lit(p.id) > 0 || t > 37}
          />
        ))}
        {(["dubai", "rotterdam", "mombasa", "singapore", "shanghai", "sydney"] as const).map((r, i) => (
          <Route
            key={r}
            proj={projIndia}
            points={ROUTES[r].slice(0, 3)}
            progress={prog(t, 37.6 + i * 0.3, 2.6)}
            width={3 / cam.z}
            ship
          />
        ))}
      </IndiaMap>
      {NAMED.map((n) => {
        const p = portById(n.id);
        const [x, y] = toScreen(projIndia(p.at), cam);
        const show = prog(t, n.at, 0.5) * interpolate(t, [n.until, n.until + 0.4], [1, 0], clamp);
        return <PinLabel key={n.id} x={x} y={y + (n.dy ?? 0)} show={show} title={p.name} side={n.side} />;
      })}
      {NAMED.map((n) => {
        const show = current?.id === n.id ? prog(t, n.at, 0.4) : 0;
        return show > 0 ? <PortCard key={n.id} port={portById(n.id)} show={show} /> : null;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 110, textAlign: "center" }}>
        <Headline t={t} at={37.4} size={64}>
          12 major ports · two coastlines · one global network
        </Headline>
      </div>
      <ChapterTag t={t} n="03" title="India's major seaports" />
    </AbsoluteFill>
  );
};

