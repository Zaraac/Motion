import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Intro } from "./scenes/Intro";
import { Teorias } from "./scenes/Teorias";
import { Bronsted } from "./scenes/Bronsted";
import { EscalaPH } from "./scenes/EscalaPH";
import { Forca } from "./scenes/Forca";
import { Estrutura } from "./scenes/Estrutura";
import { Tampao } from "./scenes/Tampao";
import { Titulacao } from "./scenes/Titulacao";
import { HSAB } from "./scenes/HSAB";
import { Resumo } from "./scenes/Resumo";

export const AcidosEBases: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence name="Intro" durationInFrames={150}>
      <Intro />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: 15 })}
    />
    <TransitionSeries.Sequence name="Teorias" durationInFrames={300}>
      <Teorias />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: 15 })}
    />
    <TransitionSeries.Sequence name="Bronsted" durationInFrames={270}>
      <Bronsted />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: 15 })}
    />
    <TransitionSeries.Sequence name="EscalaPH" durationInFrames={330}>
      <EscalaPH />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: 15 })}
    />
    <TransitionSeries.Sequence name="Forca" durationInFrames={300}>
      <Forca />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: 15 })}
    />
    <TransitionSeries.Sequence name="Estrutura" durationInFrames={300}>
      <Estrutura />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: 15 })}
    />
    <TransitionSeries.Sequence name="Tampao" durationInFrames={330}>
      <Tampao />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: 15 })}
    />
    <TransitionSeries.Sequence name="Titulacao" durationInFrames={390}>
      <Titulacao />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: 15 })}
    />
    <TransitionSeries.Sequence name="HSAB" durationInFrames={300}>
      <HSAB />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: 15 })}
    />
    <TransitionSeries.Sequence name="Resumo" durationInFrames={240}>
      <Resumo />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);
