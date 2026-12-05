import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import {
  appear,
  Beaker,
  Chem,
  COLORS,
  Frac,
  phColor,
  SceneShell,
} from "../theme";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

export const Tampao: React.FC = () => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame, [135, 185], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.65, 0, 0.35, 1),
  });

  const column = (
    x: number,
    name: string,
    detail: string,
    ph0: number,
    ph1: number,
    delta: string,
    good: boolean,
  ) => {
    const ph = interpolate(progress, [0, 1], [ph0, ph1]);
    const dropY = interpolate(frame, [100, 135], [-140, 120], {
      ...clamp,
      easing: Easing.in(Easing.quad),
    });
    return (
      <div
        style={{
          position: "absolute",
          left: x,
          top: 420,
          width: 420,
          ...appear(frame, 50, 25, 40),
        }}
      >
        {/* HCl drop */}
        <div
          style={{
            position: "absolute",
            left: 210 - 22,
            top: dropY,
            width: 44,
            height: 56,
            borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
            background: COLORS.acid,
            opacity: interpolate(frame, [90, 100, 130, 137], [0, 1, 1, 0], clamp),
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 270,
            top: -130,
            fontSize: 34,
            color: COLORS.acid,
            fontWeight: 600,
            opacity: interpolate(frame, [90, 100, 140, 155], [0, 1, 1, 0], clamp),
          }}
        >
          + 0,010 mol HCl
        </div>
        <div style={{ marginLeft: 60 }}>
          <Beaker width={300} height={300} liquid={phColor(ph)} level={0.72} />
        </div>
        <div style={{ textAlign: "center", marginTop: 20 }}>
          <div style={{ fontSize: 46, fontWeight: 800 }}>{name}</div>
          <div style={{ fontSize: 32, color: COLORS.muted }}>
            <Chem f={detail} />
          </div>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              color: phColor(ph),
              marginTop: 6,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            pH {ph.toFixed(2).replace(".", ",")}
          </div>
          <div
            style={{
              fontSize: 40,
              fontWeight: 800,
              color: good ? COLORS.neutral : COLORS.acid,
              ...appear(frame, 190, 20, 15),
            }}
          >
            ΔpH = {delta}
          </div>
        </div>
      </div>
    );
  };

  return (
    <SceneShell index="06" kicker="Tampão" title="Soluções-tampão resistem ao pH">
      <div
        style={{
          position: "absolute",
          left: 1170,
          right: 110,
          top: 330,
          fontSize: 56,
          fontWeight: 800,
          color: COLORS.accent,
          ...appear(frame, 20, 25, 20),
        }}
      >
        pH = <Chem f="pK_a" /> + log{" "}
        <Frac top={<Chem f="[A^-]" />} bottom={<Chem f="[HA]" />} />
      </div>

      {column(140, "Água pura", "1,00 L", 7.0, 2.0, "−5,00", false)}
      {column(620, "Tampão acetato", "0,100 mol HA + 0,100 mol A^-", 4.76, 4.67, "−0,09", true)}

      {/* Explanation */}
      <div
        style={{
          position: "absolute",
          left: 1170,
          right: 110,
          top: 540,
          fontSize: 42,
          lineHeight: 1.35,
        }}
      >
        <div style={appear(frame, 210, 25, 30)}>
          O <Chem f="A^-" style={{ color: COLORS.base, fontWeight: 800 }} /> do
          tampão consome o <Chem f="H^+" /> adicionado:
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 800,
            marginTop: 18,
            ...appear(frame, 225, 25, 30),
          }}
        >
          <Chem f="CH_3COO^- + H^+ → CH_3COOH" />
        </div>
        <div
          style={{
            marginTop: 40,
            padding: "20px 26px",
            borderRadius: 18,
            background: "rgba(53,208,143,0.12)",
            border: "2px solid rgba(53,208,143,0.5)",
            ...appear(frame, 250, 25, 30),
          }}
        >
          Faixa útil: <b>pH = <Chem f="pK_a" /> ± 1</b>
        </div>
      </div>
    </SceneShell>
  );
};
