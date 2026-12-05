import React from "react";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";
import { Background, Chem, COLORS, fontFamily } from "../theme";

const IONS = new Array(22).fill(0).map((_, i) => ({
  acid: i % 2 === 0,
  x: random(`x${i}`) * 1920,
  y: random(`y${i}`) * 1080,
  r: 46 + random(`r${i}`) * 30,
  speed: 0.4 + random(`s${i}`) * 0.6,
  phase: random(`p${i}`) * Math.PI * 2,
}));

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ fontFamily, color: COLORS.text }}>
      <Background />
      {IONS.map((ion, i) => {
        const x = ion.x + Math.sin(frame / 40 + ion.phase) * 40;
        const y = ion.y - frame * ion.speed;
        const opacity = interpolate(frame, [i * 2, i * 2 + 20], [0, 0.55], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const color = ion.acid ? COLORS.acid : COLORS.base;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - ion.r,
              top: y - ion.r,
              width: ion.r * 2,
              height: ion.r * 2,
              borderRadius: "50%",
              border: `3px solid ${color}`,
              background: `${color}22`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: ion.r * 0.55,
              fontWeight: 600,
              color,
              opacity,
            }}
          >
            <Chem f={ion.acid ? "H_3O^+" : "OH^-"} />
          </div>
        );
      })}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          background:
            "radial-gradient(ellipse at center, rgba(11,16,32,0.92) 0%, rgba(11,16,32,0.6) 45%, transparent 75%)",
        }}
      >
        <Interactive.Div
          name="Kicker"
          style={{
            fontSize: 40,
            fontWeight: 600,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#ffc94d",
            opacity: interpolate(frame, [10, 30], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Química Geral · Analítica · Inorgânica
        </Interactive.Div>
        <Interactive.Div
          name="Title"
          style={{
            fontSize: 190,
            fontWeight: 800,
            letterSpacing: -6,
            lineHeight: 1.1,
            marginTop: 10,
            scale: interpolate(frame, [15, 45], [0.85, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 200 }),
              output: "perceptual-scale",
            }),
            opacity: interpolate(frame, [15, 35], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          <span style={{ color: "#ff5d52" }}>Ácidos</span> e{" "}
          <span style={{ color: "#4c8dff" }}>Bases</span>
        </Interactive.Div>
        <Interactive.Div
          name="Subtitle"
          style={{
            fontSize: 56,
            color: "#98a2c3",
            marginTop: 24,
            opacity: interpolate(frame, [45, 65], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [45, 65], ["0px 30px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Teorias, pH, tampões, titulações e HSAB
        </Interactive.Div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
