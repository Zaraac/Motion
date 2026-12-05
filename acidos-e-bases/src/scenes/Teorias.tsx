import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { appear, Chem, COLORS, SceneShell } from "../theme";

const THEORIES = [
  {
    name: "Arrhenius",
    year: "1884",
    color: COLORS.acid,
    def: "Ácido libera H^+ em água; base libera OH^-",
    ex: "HCl → H^+ + Cl^-",
    r: 120,
    start: 40,
  },
  {
    name: "Brønsted-Lowry",
    year: "1923",
    color: COLORS.accent,
    def: "Ácido doa próton; base recebe próton",
    ex: "NH_3 + H_2O ⇌ NH_4^+ + OH^-",
    r: 235,
    start: 110,
  },
  {
    name: "Lewis",
    year: "1923",
    color: COLORS.base,
    def: "Ácido recebe par de elétrons; base doa o par",
    ex: "BF_3 + :NH_3 → F_3B–NH_3",
    r: 345,
    start: 180,
  },
];

export const Teorias: React.FC = () => {
  const frame = useCurrentFrame();
  const cx = 500;
  const cy = 640;

  return (
    <SceneShell index="01" kicker="Teorias" title="Cada teoria amplia a anterior">
      {/* Concentric circles: Arrhenius ⊂ Brønsted ⊂ Lewis */}
      {[...THEORIES].reverse().map((t) => {
        const s = interpolate(frame, [t.start, t.start + 30], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.spring({ damping: 200 }),
        });
        return (
          <div
            key={t.name}
            style={{
              position: "absolute",
              left: cx - t.r,
              top: cy - t.r,
              width: t.r * 2,
              height: t.r * 2,
              borderRadius: "50%",
              border: `5px solid ${t.color}`,
              background: `${t.color}18`,
              scale: String(s),
              opacity: s,
            }}
          />
        );
      })}
      {THEORIES.map((t, i) => (
        <div
          key={t.name}
          style={{
            position: "absolute",
            left: cx - 220,
            width: 440,
            textAlign: "center",
            top: i === 0 ? cy - 28 : cy - t.r + 32,
            fontSize: 40,
            fontWeight: 800,
            color: t.color,
            ...appear(frame, t.start + 15, 20, 15),
          }}
        >
          {t.name}
        </div>
      ))}

      {/* Definitions */}
      {THEORIES.map((t, i) => (
        <div
          key={t.name}
          style={{
            position: "absolute",
            left: 960,
            right: 100,
            top: 330 + i * 225,
            paddingLeft: 32,
            borderLeft: `8px solid ${t.color}`,
            ...appear(frame, t.start + 5, 25, 40),
          }}
        >
          <div style={{ fontSize: 50, fontWeight: 800, color: t.color }}>
            {t.name}{" "}
            <span style={{ color: COLORS.muted, fontWeight: 400 }}>
              ({t.year})
            </span>
          </div>
          <div style={{ fontSize: 42, marginTop: 6, lineHeight: 1.2 }}>
            <Chem f={t.def} style={{ whiteSpace: "normal" }} />
          </div>
          <div style={{ fontSize: 40, marginTop: 8, color: COLORS.muted }}>
            <Chem f={t.ex} />
          </div>
        </div>
      ))}
    </SceneShell>
  );
};
