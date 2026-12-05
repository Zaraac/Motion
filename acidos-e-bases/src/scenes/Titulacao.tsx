import React from "react";
import { Easing, interpolate, interpolateColors, useCurrentFrame } from "remotion";
import { appear, Beaker, Chem, COLORS, SceneShell } from "../theme";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const KA = 1.74e-5;
const KW = 1e-14;

/** Exact pH of 25.00 mL 0.1000 M acetic acid + V mL 0.1000 M NaOH (charge balance). */
export const titrationPH = (v: number) => {
  const vt = 25 + v;
  const ca = 2.5 / vt;
  const na = (0.1 * v) / vt;
  const f = (h: number) => na + h - (ca * KA) / (KA + h) - KW / h;
  let lo = -14;
  let hi = 0;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (f(10 ** mid) > 0) hi = mid;
    else lo = mid;
  }
  return -(lo + hi) / 2;
};

const PLOT = { left: 260, top: 300, width: 980, height: 560 };
const V_MAX = 40;
const xOf = (v: number) => PLOT.left + (v / V_MAX) * PLOT.width;
const yOf = (ph: number) => PLOT.top + PLOT.height - (ph / 14) * PLOT.height;

const SAMPLES = new Array(801).fill(0).map((_, i) => {
  const v = (i / 800) * V_MAX;
  return { v, ph: titrationPH(v) };
});

const fmt = (n: number, d: number) => n.toFixed(d).replace(".", ",");

const Marker: React.FC<{
  v: number;
  ph: number;
  start: number;
  text: React.ReactNode;
  dx: number;
  dy: number;
  color: string;
}> = ({ v, ph, start, text, dx, dy, color }) => {
  const frame = useCurrentFrame();
  const x = xOf(v);
  const y = yOf(ph);
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: x - 12,
          top: y - 12,
          width: 24,
          height: 24,
          borderRadius: "50%",
          background: color,
          border: "4px solid #0b1020",
          scale: String(
            interpolate(frame, [start, start + 12], [0, 1], {
              ...clamp,
              easing: Easing.spring({ damping: 12 }),
            }),
          ),
        }}
      />
      <div
        style={{
          position: "absolute",
          left: x + dx,
          top: y + dy,
          fontSize: 34,
          fontWeight: 600,
          whiteSpace: "nowrap",
          padding: "8px 16px",
          borderRadius: 12,
          background: "rgba(20,27,51,0.92)",
          border: `2px solid ${color}`,
          ...appear(frame, start + 4, 18, 12),
        }}
      >
        {text}
      </div>
    </>
  );
};

export const Titulacao: React.FC = () => {
  const frame = useCurrentFrame();

  const v = interpolate(
    frame,
    [50, 110, 150, 210, 255, 300],
    [0, 12.5, 12.5, 25, 25, 40],
    {
      ...clamp,
      easing: [
        Easing.inOut(Easing.quad),
        Easing.linear,
        Easing.inOut(Easing.quad),
        Easing.linear,
        Easing.inOut(Easing.quad),
      ],
    },
  );
  const ph = titrationPH(v);

  const visible = SAMPLES.filter((s) => s.v <= v);
  const path =
    visible
      .map((s, i) => `${i === 0 ? "M" : "L"} ${xOf(s.v).toFixed(1)} ${yOf(s.ph).toFixed(1)}`)
      .join(" ") + ` L ${xOf(v).toFixed(1)} ${yOf(ph).toFixed(1)}`;

  const axesOpacity = interpolate(frame, [15, 40], [0, 1], clamp);
  const bandOpacity = interpolate(frame, [310, 335], [0, 1], clamp);

  return (
    <SceneShell index="07" kicker="Titulação" title="Curva de titulação">
      <div
        style={{
          position: "absolute",
          right: 120,
          top: 165,
          fontSize: 34,
          color: COLORS.muted,
          textAlign: "right",
          lineHeight: 1.3,
          ...appear(frame, 15, 25, 15),
        }}
      >
        25,00 mL <Chem f="CH_3COOH" /> 0,1000 mol/L
        <br />
        titulado com NaOH 0,1000 mol/L
      </div>

      <svg
        width={1920}
        height={1080}
        style={{ position: "absolute", left: 0, top: 0, opacity: axesOpacity }}
      >
        {/* Phenolphthalein band */}
        <rect
          x={PLOT.left}
          y={yOf(9.6)}
          width={PLOT.width}
          height={yOf(8.0) - yOf(9.6)}
          fill="rgba(255,79,168,0.22)"
          opacity={bandOpacity}
        />
        {/* Grid */}
        {[0, 2, 4, 6, 8, 10, 12, 14].map((p) => (
          <g key={p}>
            <line
              x1={PLOT.left}
              x2={PLOT.left + PLOT.width}
              y1={yOf(p)}
              y2={yOf(p)}
              stroke="rgba(255,255,255,0.08)"
              strokeWidth={2}
            />
            <text
              x={PLOT.left - 20}
              y={yOf(p) + 12}
              fill={COLORS.muted}
              fontSize={32}
              textAnchor="end"
              fontFamily="inherit"
            >
              {p}
            </text>
          </g>
        ))}
        {[0, 10, 20, 30, 40].map((x) => (
          <text
            key={x}
            x={xOf(x)}
            y={PLOT.top + PLOT.height + 46}
            fill={COLORS.muted}
            fontSize={32}
            textAnchor="middle"
          >
            {x}
          </text>
        ))}
        {/* Equivalence line */}
        <line
          x1={xOf(25)}
          x2={xOf(25)}
          y1={PLOT.top}
          y2={PLOT.top + PLOT.height}
          stroke="rgba(255,201,77,0.5)"
          strokeWidth={3}
          strokeDasharray="10 10"
          opacity={interpolate(frame, [210, 230], [0, 1], clamp)}
        />
        <line
          x1={PLOT.left}
          x2={PLOT.left}
          y1={PLOT.top}
          y2={PLOT.top + PLOT.height}
          stroke={COLORS.muted}
          strokeWidth={3}
        />
        <line
          x1={PLOT.left}
          x2={PLOT.left + PLOT.width}
          y1={PLOT.top + PLOT.height}
          y2={PLOT.top + PLOT.height}
          stroke={COLORS.muted}
          strokeWidth={3}
        />
        <text
          x={PLOT.left + PLOT.width / 2}
          y={PLOT.top + PLOT.height + 96}
          fill={COLORS.text}
          fontSize={36}
          textAnchor="middle"
        >
          V(NaOH) / mL
        </text>
        <text
          x={PLOT.left - 90}
          y={PLOT.top + PLOT.height / 2}
          fill={COLORS.text}
          fontSize={36}
          textAnchor="middle"
          transform={`rotate(-90 ${PLOT.left - 90} ${PLOT.top + PLOT.height / 2})`}
        >
          pH
        </text>
        {/* Curve */}
        {v > 0 ? (
          <path
            d={path}
            fill="none"
            stroke="url(#curveGrad)"
            strokeWidth={8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : null}
        <defs>
          <linearGradient
            id="curveGrad"
            gradientUnits="userSpaceOnUse"
            x1={0}
            y1={yOf(0)}
            x2={0}
            y2={yOf(14)}
          >
            <stop offset="0%" stopColor="#ff5a2c" />
            <stop offset="50%" stopColor="#35d08f" />
            <stop offset="100%" stopColor="#5b4bdb" />
          </linearGradient>
        </defs>
      </svg>

      <div
        style={{
          position: "absolute",
          left: PLOT.left + PLOT.width - 340,
          top: yOf(8.0) + 8,
          fontSize: 30,
          fontWeight: 600,
          color: COLORS.pink,
          opacity: bandOpacity,
        }}
      >
        viragem da fenolftaleína
      </div>

      <Marker v={0} ph={titrationPH(0)} start={45} dx={30} dy={-70} color={COLORS.acid}
        text={<>Início: pH 2,88</>} />
      <Marker v={12.5} ph={titrationPH(12.5)} start={110} dx={30} dy={30} color={COLORS.accent}
        text={<>Meia-equivalência: pH = <Chem f="pK_a" /> = 4,76</>} />
      <Marker v={25} ph={titrationPH(25)} start={210} dx={-490} dy={-10} color={COLORS.neutral}
        text={<>Equivalência: pH 8,73</>} />
      <Marker v={30} ph={titrationPH(30)} start={275} dx={-330} dy={-75} color={COLORS.base}
        text={<>Excesso de <Chem f="OH^-" /></>} />

      {/* Readout */}
      <div
        style={{
          position: "absolute",
          left: 1400,
          top: 330,
          width: 400,
          textAlign: "center",
          ...appear(frame, 30, 25, 30),
        }}
      >
        <div style={{ fontSize: 36, color: COLORS.muted }}>V(NaOH)</div>
        <div style={{ fontSize: 64, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>
          {fmt(v, 2)} mL
        </div>
        <div style={{ fontSize: 36, color: COLORS.muted, marginTop: 12 }}>pH</div>
        <div
          style={{
            fontSize: 88,
            fontWeight: 800,
            fontVariantNumeric: "tabular-nums",
            color: interpolateColors(ph, [2, 7, 12], ["#ff9f1c", "#35d08f", "#5b4bdb"]),
          }}
        >
          {fmt(ph, 2)}
        </div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 16 }}>
          <Beaker
            width={220}
            height={220}
            level={0.65}
            liquid={interpolateColors(ph, [8.0, 9.6], ["rgba(238,242,255,0.14)", "rgba(255,79,168,0.85)"])}
          />
        </div>
      </div>
    </SceneShell>
  );
};
