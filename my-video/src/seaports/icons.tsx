import React from "react";

export type IconName =
  | "gear"
  | "oil"
  | "chip"
  | "pill"
  | "flask"
  | "shirt"
  | "car"
  | "wheat"
  | "factory"
  | "truck"
  | "doc"
  | "crane"
  | "ship"
  | "store"
  | "warehouse"
  | "home";

const gearPath = (() => {
  const teeth = 8;
  const pts: string[] = [];
  for (let i = 0; i < teeth * 4; i++) {
    const a = (i / (teeth * 4)) * Math.PI * 2;
    const r = i % 4 < 2 ? 24 : 18;
    pts.push(`${(32 + r * Math.cos(a)).toFixed(1)},${(32 + r * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join("L")}Z`;
})();

const shapes: Record<IconName, React.ReactNode> = {
  gear: (
    <>
      <path d={gearPath} />
      <circle cx={32} cy={32} r={7} />
    </>
  ),
  oil: (
    <>
      <path d="M32 6C32 6 14 28 14 40a18 18 0 0 0 36 0C50 28 32 6 32 6Z" />
      <path d="M24 42a8 8 0 0 0 8 8" />
    </>
  ),
  chip: (
    <>
      <rect x={18} y={18} width={28} height={28} rx={3} />
      <rect x={26} y={26} width={12} height={12} />
      <path d="M24 18V10M32 18V10M40 18V10M24 54V46M32 54V46M40 54V46M18 24H10M18 32H10M18 40H10M54 24H46M54 32H46M54 40H46" />
    </>
  ),
  pill: (
    <>
      <rect x={8} y={22} width={48} height={20} rx={10} transform="rotate(-35 32 32)" />
      <path d="M26.3 23.8L37.7 40.2" />
    </>
  ),
  flask: (
    <>
      <path d="M24 8h16M28 8v16L14 52a4 4 0 0 0 4 6h28a4 4 0 0 0 4-6L36 24V8" />
      <path d="M19 44h26" />
    </>
  ),
  shirt: <path d="M22 10 10 18l6 10 6-4v30h20V24l6 4 6-10-12-8c-2 6-18 6-20 0Z" />,
  car: (
    <>
      <path d="M6 42V33l9-3 7-10h20l9 10 7 3v9Z" />
      <circle cx={19} cy={43} r={6} />
      <circle cx={45} cy={43} r={6} />
      <path d="M24 22v8M40 22l5 8" />
    </>
  ),
  wheat: (
    <>
      <path d="M32 58V14" />
      {[18, 27, 36].map((y) => (
        <g key={y}>
          <ellipse cx={25} cy={y} rx={7} ry={3.5} transform={`rotate(-35 25 ${y})`} />
          <ellipse cx={39} cy={y} rx={7} ry={3.5} transform={`rotate(35 39 ${y})`} />
        </g>
      ))}
      <ellipse cx={32} cy={10} rx={3.5} ry={6} />
    </>
  ),
  factory: (
    <>
      <path d="M6 56V30l14 8v-8l14 8v-8l14 8V12h10v44Z" />
      <path d="M14 48h6M26 48h6M38 48h6" />
    </>
  ),
  truck: (
    <>
      <rect x={4} y={18} width={36} height={24} rx={2} />
      <path d="M40 26h10l8 9v7H40Z" />
      <circle cx={16} cy={46} r={5} />
      <circle cx={48} cy={46} r={5} />
    </>
  ),
  doc: (
    <>
      <path d="M14 6h26l12 12v40H14Z" />
      <path d="M40 6v12h12M22 30h20M22 38h20M22 46h12" />
    </>
  ),
  crane: (
    <>
      <path d="M14 58V10h6v48M8 58h20M20 14h36M20 22l10-8M44 14v14" />
      <rect x={38} y={28} width={12} height={8} />
    </>
  ),
  ship: (
    <>
      <path d="M4 40h56l-8 14H12Z" />
      <path d="M12 40V30h12v10M26 40V26h12v14M40 40V30h12v10M44 30v-8h6v8" />
    </>
  ),
  store: (
    <>
      <path d="M8 26 12 10h40l4 16Z" />
      <path d="M12 26v28h40V26M26 54V38h12v16" />
    </>
  ),
  home: <path d="M8 30 32 10l24 20M14 25v29h36V25M26 54V40h12v14" />,
  warehouse: (
    <>
      <path d="M6 24 32 10l26 14v32H6Z" />
      <path d="M18 56V34h28v22M18 42h28M18 49h28" />
    </>
  ),
};

export const Icon: React.FC<{
  readonly name: IconName;
  readonly size?: number;
  readonly color?: string;
  readonly strokeWidth?: number;
  readonly style?: React.CSSProperties;
}> = ({ name, size = 64, color = "#fff", strokeWidth = 3, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={style}
  >
    {shapes[name]}
  </svg>
);
