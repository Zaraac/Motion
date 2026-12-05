import React from "react";
import { Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { appear, Chem, COLORS, Frac, SceneShell } from "../theme";

const Card: React.FC<{
  start: number;
  caption: string;
  color: string;
  children: React.ReactNode;
}> = ({ start, caption, color, children }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        height: 270,
        borderRadius: 28,
        background: "#141b33",
        border: "2px solid #2a3458",
        borderTop: `8px solid ${color}`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        ...appear(frame, start, 25, 40),
      }}
    >
      <div style={{ fontSize: 64, fontWeight: 800 }}>{children}</div>
      <div style={{ fontSize: 36, color: COLORS.muted, marginTop: 14 }}>{caption}</div>
    </div>
  );
};

export const Resumo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneShell index="09" kicker="Resumo" title="O essencial em 4 fórmulas">
      <div
        style={{
          position: "absolute",
          left: 120,
          right: 120,
          top: 310,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 40,
        }}
      >
        <Card start={20} caption="a 25 °C" color={COLORS.accent}>
          pH + pOH = 14
        </Card>
        <Card start={35} caption="par ácido / base conjugada" color={COLORS.neutral}>
          <Chem f="K_a · K_b = K_w" />
        </Card>
        <Card start={50} caption="ácido fraco (verifique x/C < 5%)" color={COLORS.acid}>
          <Chem f="[H^+] ≈ " />
          <span style={{ fontSize: "1.1em" }}>√</span>
          <span style={{ borderTop: "0.06em solid currentColor", paddingTop: 4 }}>
            <Chem f="K_a·C" />
          </span>
        </Card>
        <Card start={65} caption="tampão (Henderson-Hasselbalch)" color={COLORS.base}>
          pH = <Chem f="pK_a" /> + log{" "}
          <Frac top={<Chem f="[A^-]" />} bottom={<Chem f="[HA]" />} />
        </Card>
      </div>
      <Interactive.Div
        name="Closing"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 950,
          textAlign: "center",
          fontSize: 44,
          fontWeight: 600,
          color: "#ffc94d",
          opacity: interpolate(frame, [120, 145], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Pergunte sempre: qual espécie domina a solução?
      </Interactive.Div>
    </SceneShell>
  );
};
