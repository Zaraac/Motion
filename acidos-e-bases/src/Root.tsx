import React from "react";
import { Composition, Folder } from "remotion";
import { AcidosEBases } from "./AcidosEBases";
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

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AcidosEBases"
        component={AcidosEBases}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={2775}
      />
      <Folder name="Cenas">
      <Composition
        id="Intro"
        component={Intro}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={150}
      />
      <Composition
        id="Teorias"
        component={Teorias}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={300}
      />
      <Composition
        id="Bronsted"
        component={Bronsted}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={270}
      />
      <Composition
        id="EscalaPH"
        component={EscalaPH}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={330}
      />
      <Composition
        id="Forca"
        component={Forca}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={300}
      />
      <Composition
        id="Estrutura"
        component={Estrutura}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={300}
      />
      <Composition
        id="Tampao"
        component={Tampao}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={330}
      />
      <Composition
        id="Titulacao"
        component={Titulacao}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={390}
      />
      <Composition
        id="HSAB"
        component={HSAB}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={300}
      />
      <Composition
        id="Resumo"
        component={Resumo}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={240}
      />
      </Folder>
    </>
  );
};
