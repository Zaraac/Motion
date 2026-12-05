import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { appear, Beaker, Chem, COLORS, Frac, SceneShell } from "../theme";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const BW = 360;
const BH = 420;

const Molecules: React.FC<{
  strong: boolean;
  anionColor: string;
}> = ({ strong, anionColor }) => {
  const frame = useCurrentFrame();
  return (
    <>
      {new Array(9).fill(0).map((_, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const baseX = 75 + col * 105 + Math.sin(frame / 18 + i) * 6;
        const baseY = 175 + row * 85 + Math.cos(frame / 22 + i * 2) * 6;
        const angle = random(`a${i}${strong}`) * Math.PI * 2;
        let sep: number;
        if (strong) {
          sep = interpolate(frame, [70 + i * 4, 110 + i * 4], [0, 1], clamp);
        } else {
          // Only one molecule ionises, and it recombines: dynamic equilibrium
          sep =
            i === 4
              ? interpolate(frame, [120, 145, 185, 210], [0, 1, 1, 0], clamp)
              : 0;
        }
        const hx = baseX + 30 + Math.cos(angle) * 38 * sep;
        const hy = baseY - 18 + Math.sin(angle) * 30 * sep;
        return (
          <React.Fragment key={i}>
            <div
              style={{
                position: "absolute",
                left: baseX - 26,
                top: baseY - 26,
                width: 52,
                height: 52,
                borderRadius: "50%",
                background: anionColor,
                boxShadow: sep > 0.5 ? `0 0 18px ${anionColor}` : "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: hx - 15,
                top: hy - 15,
                width: 30,
                height: 30,
                borderRadius: "50%",
                background: COLORS.accent,
                boxShadow: sep > 0.5 ? "0 0 18px #ffc94d" : "none",
              }}
            />
          </React.Fragment>
        );
      })}
    </>
  );
};

export const Forca: React.FC = () => {
  const frame = useCurrentFrame();

  const beaker = (
    x: number,
    start: number,
    strong: boolean,
    formula: string,
    line1: string,
    line2: string,
    color: string,
  ) => (
    <div
      style={{
        position: "absolute",
        left: x,
        top: 320,
        width: BW,
        ...appear(frame, start, 25, 40),
      }}
    >
      <Beaker width={BW} height={BH} liquid="rgba(120,160,255,0.16)" level={0.78}>
        <Molecules strong={strong} anionColor={color} />
      </Beaker>
      <div style={{ textAlign: "center", marginTop: 26 }}>
        <div style={{ fontSize: 50, fontWeight: 800 }}>
          <Chem f={formula} />
        </div>
        <div style={{ fontSize: 38, color: COLORS.muted, marginTop: 4 }}>
          {line1}
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 800,
            color: strong ? COLORS.acid : COLORS.accent,
            marginTop: 2,
          }}
        >
          {line2}
        </div>
      </div>
    </div>
  );

  return (
    <SceneShell index="04" kicker="Força" title="Ácido forte × ácido fraco">
      {beaker(120, 20, true, "HCl 0,10 mol/L", "≈ 100% ionizado", "pH 1,00", "#35d08f")}
      {beaker(560, 40, false, "CH_3COOH 0,10 mol/L", "só 1,3% ionizado", "pH 2,88", "#4c8dff")}

      {/* Legend */}
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 285,
          display: "flex",
          gap: 30,
          fontSize: 30,
          color: COLORS.muted,
          alignItems: "center",
          opacity: interpolate(frame, [60, 80], [0, 1], clamp),
        }}
      >
        <span
          style={{
            width: 22,
            height: 22,
            borderRadius: "50%",
            background: COLORS.accent,
            display: "inline-block",
          }}
        />
        <Chem f="H^+" />
        <span
          style={{
            width: 30,
            height: 30,
            borderRadius: "50%",
            background: "linear-gradient(90deg, #35d08f 50%, #4c8dff 50%)",
            display: "inline-block",
          }}
        />
        <Chem f="A^-" />
      </div>

      {/* Ka panel */}
      <div
        style={{
          position: "absolute",
          left: 1080,
          right: 120,
          top: 360,
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 800, ...appear(frame, 140, 25, 30) }}>
          <Chem f="K_a" /> ={" "}
          <Frac top={<Chem f="[H_3O^+][A^-]" />} bottom={<Chem f="[HA]" />} />
        </div>
        <div
          style={{
            fontSize: 46,
            marginTop: 50,
            lineHeight: 1.35,
            ...appear(frame, 175, 25, 30),
          }}
        >
          <Chem f="K_a" /> maior → <Chem f="pK_a" /> menor
          <br />→ <b style={{ color: COLORS.acid }}>ácido mais forte</b>
        </div>
        <div
          style={{
            fontSize: 42,
            marginTop: 40,
            padding: "20px 28px",
            borderRadius: 18,
            background: "rgba(255,201,77,0.12)",
            border: "2px solid rgba(255,201,77,0.5)",
            ...appear(frame, 215, 25, 30),
          }}
        >
          Força ≠ concentração: força é a <b>extensão</b> da ionização.
        </div>
      </div>
    </SceneShell>
  );
};
