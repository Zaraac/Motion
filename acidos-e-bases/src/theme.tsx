import React from "react";
import { loadFont } from "@remotion/fonts";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  interpolateColors,
  staticFile,
  useCurrentFrame,
} from "remotion";

// Inter (variable font, weights 100–900), bundled locally in public/fonts
// so rendering works without network access.
const INTER_SUBSETS = [
  {
    file: "fonts/Inter-latin.woff2",
    range:
      "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
  },
  {
    file: "fonts/Inter-latin-ext.woff2",
    range:
      "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
  },
  {
    file: "fonts/Inter-greek.woff2",
    range: "U+0370-0377, U+037A-037F, U+0384-038A, U+038C, U+038E-03A1, U+03A3-03FF",
  },
];

for (const s of INTER_SUBSETS) {
  loadFont({
    family: "Inter",
    url: staticFile(s.file),
    weight: "100 900",
    unicodeRange: s.range,
  });
}

export const fontFamily = "Inter, 'DejaVu Sans', sans-serif";

export const COLORS = {
  bg: "#0b1020",
  panel: "#141b33",
  line: "#2a3458",
  text: "#eef2ff",
  muted: "#98a2c3",
  acid: "#ff5d52",
  base: "#4c8dff",
  neutral: "#35d08f",
  accent: "#ffc94d",
  pink: "#ff4fa8",
};

export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);

/** Fade + rise from `start` over `dur` frames. Returns style props. */
export const appear = (frame: number, start: number, dur = 20, dist = 30) => ({
  opacity: interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  }),
  translate: `0px ${interpolate(frame, [start, start + dur], [dist, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  })}px`,
});

/** Universal-indicator style colour for a given pH. */
export const phColor = (ph: number) =>
  interpolateColors(
    ph,
    [0, 2, 4, 6, 7, 8, 10, 12, 14],
    [
      "#e0262b",
      "#ff5a2c",
      "#ff9f1c",
      "#f4d03f",
      "#35d08f",
      "#1fb5a8",
      "#3a7bff",
      "#5b4bdb",
      "#7a2fb8",
    ],
  );

/**
 * Chemical / math formula with subscripts and superscripts.
 * `_3` or `_a` -> subscript, `^+`, `^2-`, `^3+` -> superscript charge.
 */
export const Chem: React.FC<{ f: string; style?: React.CSSProperties }> = ({
  f,
  style,
}) => {
  const regex = /_([0-9]+|[a-z]+)|\^([0-9]*[+-])/g;
  const out: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = regex.exec(f)) !== null) {
    if (m.index > last) out.push(f.slice(last, m.index));
    if (m[1] !== undefined) {
      out.push(
        <sub
          key={i++}
          style={{ fontSize: "0.62em", verticalAlign: "-0.28em", lineHeight: 0 }}
        >
          {m[1]}
        </sub>,
      );
    } else {
      out.push(
        <sup
          key={i++}
          style={{ fontSize: "0.62em", verticalAlign: "0.62em", lineHeight: 0 }}
        >
          {m[2].replace("-", "−")}
        </sup>,
      );
    }
    last = m.index + m[0].length;
  }
  if (last < f.length) out.push(f.slice(last));
  return <span style={{ whiteSpace: "nowrap", ...style }}>{out}</span>;
};

export const Frac: React.FC<{
  top: React.ReactNode;
  bottom: React.ReactNode;
}> = ({ top, bottom }) => (
  <span
    style={{
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      verticalAlign: "middle",
      margin: "0 0.15em",
      lineHeight: 1.15,
    }}
  >
    <span style={{ padding: "0 0.15em" }}>{top}</span>
    <span
      style={{
        borderTop: "0.06em solid currentColor",
        padding: "0.05em 0.15em 0",
      }}
    >
      {bottom}
    </span>
  </span>
);

/** Background used by every scene. */
export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          translate: `0px ${(frame * 0.3) % 80}px`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 12% 8%, rgba(255,93,82,0.16), transparent 45%), radial-gradient(circle at 92% 95%, rgba(76,141,255,0.18), transparent 50%)",
        }}
      />
    </AbsoluteFill>
  );
};

/** Shared frame: background, section chip and headline. */
export const SceneShell: React.FC<{
  index: string;
  kicker: string;
  title: React.ReactNode;
  children: React.ReactNode;
}> = ({ index, kicker, title, children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily, color: COLORS.text }}>
      <Background />
      <Interactive.Div
        name="Kicker"
        style={{
          position: "absolute",
          left: 120,
          top: 90,
          fontSize: 34,
          fontWeight: 600,
          letterSpacing: 3,
          textTransform: "uppercase",
          color: "#ffc94d",
          opacity: interpolate(frame, [0, 15], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        {index} · {kicker}
      </Interactive.Div>
      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          left: 120,
          top: 140,
          right: 120,
          fontSize: 92,
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: -2,
          opacity: interpolate(frame, [4, 24], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [4, 24], ["0px 40px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        {title}
      </Interactive.Div>
      {children}
    </AbsoluteFill>
  );
};

/** Simple SVG beaker with a liquid level and colour. */
export const Beaker: React.FC<{
  width: number;
  height: number;
  liquid: string;
  level?: number;
  children?: React.ReactNode;
}> = ({ width, height, liquid, level = 0.7, children }) => {
  const lip = 18;
  const liquidTop = height - (height - lip) * level;
  return (
    <div style={{ position: "relative", width, height }}>
      <svg width={width} height={height} style={{ position: "absolute" }}>
        <defs>
          <clipPath id={`beaker-${width}-${height}`}>
            <path
              d={`M 8 ${lip} L 8 ${height - 40} Q 8 ${height - 6} 42 ${height - 6} L ${width - 42} ${height - 6} Q ${width - 8} ${height - 6} ${width - 8} ${height - 40} L ${width - 8} ${lip} Z`}
            />
          </clipPath>
        </defs>
        <rect
          x={0}
          y={liquidTop}
          width={width}
          height={height}
          fill={liquid}
          clipPath={`url(#beaker-${width}-${height})`}
        />
        <path
          d={`M 0 ${lip - 10} L 8 ${lip} L 8 ${height - 40} Q 8 ${height - 6} 42 ${height - 6} L ${width - 42} ${height - 6} Q ${width - 8} ${height - 6} ${width - 8} ${height - 40} L ${width - 8} ${lip} L ${width} ${lip - 10}`}
          fill="none"
          stroke="rgba(238,242,255,0.85)"
          strokeWidth={6}
          strokeLinejoin="round"
        />
      </svg>
      <div style={{ position: "absolute", inset: 0 }}>{children}</div>
    </div>
  );
};
