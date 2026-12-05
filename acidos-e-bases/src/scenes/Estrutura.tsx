import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { appear, Chem, COLORS, SceneShell } from "../theme";

type Row = { f: string; pka: number; label: string };

const ELETRO: Row[] = [
  { f: "CH_4", pka: 50, label: "≈ 50" },
  { f: "NH_3", pka: 38, label: "≈ 38" },
  { f: "H_2O", pka: 14, label: "14" },
  { f: "HF", pka: 3.17, label: "3,2" },
];

const INDUTIVO: Row[] = [
  { f: "CH_3COOH", pka: 4.76, label: "4,76" },
  { f: "ClCH_2COOH", pka: 2.87, label: "2,87" },
  { f: "Cl_2CHCOOH", pka: 1.35, label: "1,35" },
  { f: "Cl_3CCOOH", pka: 0.66, label: "0,66" },
];

const Panel: React.FC<{
  x: number;
  title: string;
  subtitle: string;
  rows: Row[];
  max: number;
  start: number;
  color: string;
}> = ({ x, title, subtitle, rows, max, start, color }) => {
  const frame = useCurrentFrame();
  const labelW = 330;
  const barMax = 340;
  return (
    <div style={{ position: "absolute", left: x, top: 300, width: 820 }}>
      <div style={{ fontSize: 52, fontWeight: 800, color, ...appear(frame, start, 20, 20) }}>
        {title}
      </div>
      <div style={{ fontSize: 36, color: COLORS.muted, ...appear(frame, start + 5, 20, 20) }}>
        {subtitle}
      </div>
      <div style={{ fontSize: 30, color: COLORS.muted, marginTop: 24, marginLeft: labelW, ...appear(frame, start + 10, 20, 10) }}>
        pKa
      </div>
      {rows.map((r, i) => {
        const s = start + 15 + i * 12;
        const w = interpolate(frame, [s, s + 30], [0, (r.pka / max) * barMax], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        });
        return (
          <div
            key={r.f}
            style={{
              display: "flex",
              alignItems: "center",
              height: 84,
              ...appear(frame, s, 20, 0),
            }}
          >
            <div style={{ width: labelW, fontSize: 44, fontWeight: 600 }}>
              <Chem f={r.f} />
            </div>
            <div
              style={{
                width: Math.max(w, 6),
                height: 46,
                borderRadius: 10,
                flexShrink: 0,
                background: color,
                opacity: 0.35 + 0.65 * (1 - r.pka / max),
              }}
            />
            <div style={{ fontSize: 40, fontWeight: 800, marginLeft: 18, whiteSpace: "nowrap" }}>
              {r.label}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const FACTORS = [
  "Eletronegatividade",
  "Tamanho do átomo",
  "Ressonância",
  "Efeito indutivo",
  "Hibridização",
];

export const Estrutura: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneShell
      index="05"
      kicker="Estrutura"
      title="O que torna um ácido forte?"
    >
      <Panel
        x={120}
        title="Eletronegatividade"
        subtitle="mesmo período: C < N < O < F"
        rows={ELETRO}
        max={50}
        start={30}
        color={COLORS.acid}
      />
      <Panel
        x={1000}
        title="Efeito indutivo"
        subtitle="cada Cl retira elétrons do carboxilato"
        rows={INDUTIVO}
        max={4.76}
        start={90}
        color={COLORS.accent}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 830,
          textAlign: "center",
          fontSize: 46,
          fontWeight: 600,
          ...appear(frame, 170, 25, 20),
        }}
      >
        Base conjugada <span style={{ color: COLORS.neutral }}>mais estável</span> ={" "}
        ácido <span style={{ color: COLORS.acid }}>mais forte</span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 120,
          right: 120,
          top: 925,
          display: "flex",
          justifyContent: "center",
          gap: 22,
        }}
      >
        {FACTORS.map((f, i) => (
          <div
            key={f}
            style={{
              fontSize: 34,
              fontWeight: 600,
              padding: "12px 26px",
              borderRadius: 999,
              border: "2px solid #2a3458",
              background: "#141b33",
              ...appear(frame, 190 + i * 8, 20, 20),
            }}
          >
            {f}
          </div>
        ))}
      </div>
    </SceneShell>
  );
};
