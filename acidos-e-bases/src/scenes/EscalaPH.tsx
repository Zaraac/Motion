import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { appear, Chem, COLORS, phColor, SceneShell } from "../theme";

const BAR_LEFT = 160;
const BAR_WIDTH = 1600;
const BAR_TOP = 560;
const BAR_H = 70;

const xOf = (ph: number) => BAR_LEFT + (ph / 14) * BAR_WIDTH;

const EXAMPLES = [
  { name: "Suco gástrico", ph: 1.5, above: true },
  { name: "Café", ph: 5.0, above: true },
  { name: "Água pura", ph: 7.0, above: false },
  { name: "Sangue", ph: 7.4, above: true },
  { name: "Amônia doméstica", ph: 11.5, above: false },
  { name: "Alvejante", ph: 12.5, above: true },
];

export const EscalaPH: React.FC = () => {
  const frame = useCurrentFrame();

  const reveal = interpolate(frame, [30, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.65, 0, 0.35, 1),
  });

  return (
    <SceneShell index="03" kicker="Escala de pH" title="Medindo a acidez">
      <div
        style={{
          position: "absolute",
          right: 120,
          top: 160,
          fontSize: 64,
          fontWeight: 800,
          color: COLORS.accent,
          ...appear(frame, 20, 25, 20),
        }}
      >
        <Chem f="pH = −log[H_3O^+]" />
      </div>

      {/* Gradient bar */}
      <div
        style={{
          position: "absolute",
          left: BAR_LEFT,
          top: BAR_TOP,
          width: BAR_WIDTH * reveal,
          height: BAR_H,
          borderRadius: 18,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: BAR_WIDTH,
            height: BAR_H,
            background:
              "linear-gradient(90deg, #e0262b 0%, #ff5a2c 14%, #ff9f1c 28%, #f4d03f 43%, #35d08f 50%, #1fb5a8 57%, #3a7bff 71%, #5b4bdb 86%, #7a2fb8 100%)",
          }}
        />
      </div>

      {/* Ticks */}
      {new Array(15).fill(0).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: xOf(i) - 30,
            width: 60,
            top: BAR_TOP + BAR_H + 10,
            textAlign: "center",
            fontSize: 36,
            fontWeight: 600,
            color: i === 7 ? COLORS.text : COLORS.muted,
            opacity: interpolate(
              frame,
              [30 + i * 3, 45 + i * 3],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            ),
          }}
        >
          {i}
        </div>
      ))}

      <div
        style={{
          position: "absolute",
          left: BAR_LEFT + 24,
          top: BAR_TOP + 14,
          fontSize: 36,
          fontWeight: 800,
          color: "white",
          textShadow: "0 2px 8px rgba(0,0,0,0.5)",
          letterSpacing: 2,
          ...appear(frame, 70, 20, 10),
        }}
      >
        ← ÁCIDO
      </div>
      <div
        style={{
          position: "absolute",
          left: BAR_LEFT + BAR_WIDTH - 244,
          width: 220,
          textAlign: "right",
          top: BAR_TOP + 14,
          fontSize: 36,
          fontWeight: 800,
          color: "white",
          textShadow: "0 2px 8px rgba(0,0,0,0.5)",
          letterSpacing: 2,
          ...appear(frame, 70, 20, 10),
        }}
      >
        BÁSICO →
      </div>

      {/* Examples */}
      {EXAMPLES.map((ex, i) => {
        const start = 90 + i * 18;
        const x = xOf(ex.ph);
        const color = phColor(ex.ph);
        return (
          <div key={ex.name} style={appear(frame, start, 20, ex.above ? -20 : 20)}>
            <div
              style={{
                position: "absolute",
                left: x - 3,
                width: 6,
                top: ex.above ? BAR_TOP - 150 : BAR_TOP + BAR_H + 60,
                height: ex.above ? 150 : 50,
                background: color,
                borderRadius: 3,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: x - 200,
                width: 400,
                textAlign: "center",
                top: ex.above ? BAR_TOP - 280 : BAR_TOP + BAR_H + 115,
                lineHeight: 1.15,
              }}
            >
              <div style={{ fontSize: 38, color: COLORS.text }}>{ex.name}</div>
              <div style={{ fontSize: 48, fontWeight: 800, color }}>
                {ex.ph.toFixed(1).replace(".", ",")}
              </div>
            </div>
          </div>
        );
      })}

      {/* Takeaways */}
      <div
        style={{
          position: "absolute",
          left: 120,
          right: 120,
          top: 930,
          display: "flex",
          justifyContent: "center",
          gap: 60,
          fontSize: 42,
        }}
      >
        <div style={appear(frame, 220, 25, 20)}>
          <b style={{ color: COLORS.accent }}>1 unidade</b> de pH ={" "}
          <b style={{ color: COLORS.accent }}>10×</b> em <Chem f="[H_3O^+]" />
        </div>
        <div style={appear(frame, 250, 25, 20)}>
          Neutro: <Chem f="[H_3O^+] = [OH^-]" />
        </div>
      </div>
    </SceneShell>
  );
};
