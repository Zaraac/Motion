import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { appear, Chem, COLORS, SceneShell } from "../theme";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const Ion: React.FC<{
  x: number;
  y: number;
  r: number;
  color: string;
  soft: boolean;
  label: string;
}> = ({ x, y, r, color, soft, label }) => (
  <div
    style={{
      position: "absolute",
      left: x - r,
      top: y - r,
      width: r * 2,
      height: r * 2,
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: Math.max(36, r * 0.5),
      fontWeight: 800,
      color: "white",
      background: soft
        ? `radial-gradient(circle, ${color} 0%, ${color}aa 45%, ${color}00 72%)`
        : `radial-gradient(circle at 35% 30%, ${color}, ${color}cc 70%)`,
      border: soft ? "none" : `4px solid ${color}`,
      boxShadow: soft ? "none" : `0 10px 30px ${color}55`,
    }}
  >
    <Chem f={label} />
  </div>
);

export const HSAB: React.FC = () => {
  const frame = useCurrentFrame();

  const meetHard = interpolate(frame, [70, 110], [0, 1], {
    ...clamp,
    easing: Easing.spring({ damping: 14 }),
  });
  const meetSoft = interpolate(frame, [150, 190], [0, 1], {
    ...clamp,
    easing: Easing.spring({ damping: 14 }),
  });

  const hardY = 460;
  const softY = 760;
  const center = 1340;

  return (
    <SceneShell index="08" kicker="Lewis · HSAB" title="Duro com duro, mole com mole">
      {/* Hard row */}
      <div style={{ position: "absolute", left: 120, top: hardY - 90, width: 840, ...appear(frame, 20, 25, 30) }}>
        <div style={{ fontSize: 56, fontWeight: 800, color: COLORS.base }}>Duros</div>
        <div style={{ fontSize: 38, color: COLORS.muted, marginTop: 4 }}>
          pequenos, carga alta, pouco polarizáveis
        </div>
        <div style={{ fontSize: 40, marginTop: 8 }}>
          <Chem f="Li^+, Al^3+, Fe^3+ · F^-, OH^-, O^2-" />
        </div>
      </div>
      <div style={appear(frame, 40, 20, 0)}>
        <Ion x={center - 260 + 200 * meetHard} y={hardY} r={62} color="#4c8dff" soft={false} label="Li^+" />
        <Ion x={center + 260 - 190 * meetHard} y={hardY} r={70} color="#35d08f" soft={false} label="F^-" />
      </div>
      <div
        style={{
          position: "absolute",
          left: center + 160,
          top: hardY - 36,
          fontSize: 56,
          fontWeight: 800,
          ...appear(frame, 110, 20, 0),
          translate: `${interpolate(frame, [110, 130], [-20, 0], clamp)}px 0px`,
        }}
      >
        LiF
      </div>

      {/* Soft row */}
      <div style={{ position: "absolute", left: 120, top: softY - 90, width: 840, ...appear(frame, 120, 25, 30) }}>
        <div style={{ fontSize: 56, fontWeight: 800, color: COLORS.pink }}>Moles</div>
        <div style={{ fontSize: 38, color: COLORS.muted, marginTop: 4 }}>
          grandes, carga baixa, polarizáveis
        </div>
        <div style={{ fontSize: 40, marginTop: 8 }}>
          <Chem f="Ag^+, Hg^2+, Cu^+ · I^-, S^2-, CN^-" />
        </div>
      </div>
      <div style={appear(frame, 135, 20, 0)}>
        <Ion x={center - 300 + 210 * meetSoft} y={softY} r={115} color="#ff4fa8" soft label="Hg^2+" />
        <Ion x={center + 300 - 200 * meetSoft} y={softY} r={125} color="#ffc94d" soft label="S^2-" />
      </div>
      <div
        style={{
          position: "absolute",
          left: center + 240,
          top: softY - 60,
          lineHeight: 1.1,
          ...appear(frame, 190, 20, 0),
        }}
      >
        <div style={{ fontSize: 56, fontWeight: 800 }}>HgS</div>
        <div style={{ fontSize: 34, color: COLORS.muted }}>cinábrio</div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 945,
          textAlign: "center",
          fontSize: 40,
          color: COLORS.muted,
          ...appear(frame, 225, 25, 20),
        }}
      >
        Explica solubilidade, minérios e a toxicidade de{" "}
        <Chem f="Hg^2+" style={{ color: COLORS.text }} /> e{" "}
        <Chem f="Pb^2+" style={{ color: COLORS.text }} /> (ligam-se a –SH)
      </div>
    </SceneShell>
  );
};
