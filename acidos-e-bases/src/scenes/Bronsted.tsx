import React from "react";
import {
  Easing,
  interpolate,
  interpolateColors,
  useCurrentFrame,
} from "remotion";
import { appear, Chem, COLORS, SceneShell } from "../theme";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

export const Bronsted: React.FC = () => {
  const frame = useCurrentFrame();

  const leftX = 600;
  const rightX = 1320;
  const cy = 600;
  const R = 185;

  // Proton hop: frames 70 -> 120
  const t = interpolate(frame, [70, 120], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.65, 0, 0.35, 1),
  });
  const px = interpolate(t, [0, 1], [leftX + R - 10, rightX - R + 10]);
  const py = cy - R * 0.55 - Math.sin(Math.PI * t) * 90;

  // Relabel after the hop
  const swap = interpolate(frame, [120, 145], [0, 1], clamp);
  const leftColor = interpolateColors(swap, [0, 1], [COLORS.acid, COLORS.base]);
  const rightColor = interpolateColors(swap, [0, 1], [COLORS.base, COLORS.acid]);

  const ball = (
    x: number,
    color: string,
    before: string,
    after: string,
    role: string,
    roleAfter: string,
  ) => (
    <>
      <div
        style={{
          position: "absolute",
          left: x - R,
          top: cy - R,
          width: R * 2,
          height: R * 2,
          borderRadius: "50%",
          border: `6px solid ${color}`,
          background: `radial-gradient(circle at 35% 30%, ${color}55, ${color}18 70%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 60,
          fontWeight: 800,
          ...appear(frame, 20, 25, 30),
        }}
      >
        <div style={{ position: "absolute", opacity: 1 - swap }}>
          <Chem f={before} />
        </div>
        <div style={{ position: "absolute", opacity: swap }}>
          <Chem f={after} />
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: x - 320,
          width: 640,
          top: cy + R + 30,
          textAlign: "center",
          fontSize: 44,
          ...appear(frame, 150, 25, 20),
        }}
      >
        <span style={{ color: COLORS.muted }}>{role}</span>
        <span style={{ color: COLORS.muted }}> → </span>
        <span style={{ color, fontWeight: 800 }}>{roleAfter}</span>
      </div>
    </>
  );

  return (
    <SceneShell
      index="02"
      kicker="Brønsted-Lowry"
      title="Transferência de próton"
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 300,
          textAlign: "center",
          fontSize: 54,
          color: COLORS.muted,
          ...appear(frame, 10, 25, 20),
        }}
      >
        <Chem f="CH_3COOH + H_2O ⇌ CH_3COO^- + H_3O^+" />
      </div>

      {ball(leftX, leftColor, "CH_3COOH", "CH_3COO^-", "ácido", "base conjugada")}
      {ball(rightX, rightColor, "H_2O", "H_3O^+", "base", "ácido conjugado")}

      {/* Proton */}
      <div
        style={{
          position: "absolute",
          left: px - 48,
          top: py - 48,
          width: 96,
          height: 96,
          borderRadius: "50%",
          background: COLORS.accent,
          color: COLORS.bg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 44,
          fontWeight: 800,
          boxShadow: "0 0 40px rgba(255,201,77,0.7)",
          opacity: interpolate(frame, [40, 55, 125, 140], [0, 1, 1, 0], clamp),
        }}
      >
        <Chem f="H^+" />
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 930,
          textAlign: "center",
          fontSize: 48,
          fontWeight: 600,
          ...appear(frame, 200, 25, 20),
        }}
      >
        Quanto mais <span style={{ color: COLORS.acid }}>forte o ácido</span>,
        mais <span style={{ color: COLORS.base }}>fraca a base conjugada</span>
      </div>
    </SceneShell>
  );
};
