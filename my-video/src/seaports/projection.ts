// Must match scripts/build_geo.py
const IN_LON0 = 62;
const IN_LAT1 = 38;
const IN_K = 1000 / 36;
const IN_COS = Math.cos((22 * Math.PI) / 180);

const W_LON0 = -130;
const W_LON1 = 160;
const W_LAT1 = 75;
const W_LAT0 = -45;
const W_K = 1920 / (W_LON1 - W_LON0);

export const WORLD_W = 1920;
export const WORLD_H = (W_LAT1 - W_LAT0) * W_K;
export const INDIA_W = (100 - IN_LON0) * IN_K * IN_COS;
export const INDIA_H = 1000;

export type LonLat = readonly [number, number];
export type XY = readonly [number, number];

export const projIndia = ([lon, lat]: LonLat): XY => [
  (lon - IN_LON0) * IN_K * IN_COS,
  (IN_LAT1 - lat) * IN_K,
];

export const projWorld = ([lon, lat]: LonLat): XY => [
  (lon - W_LON0) * W_K,
  (W_LAT1 - lat) * W_K,
];

/** Smooth path through points (Catmull-Rom → cubic Bézier). */
export const smoothPath = (pts: readonly XY[]): string => {
  if (pts.length < 2) return "";
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += `C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
};
