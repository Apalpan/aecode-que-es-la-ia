import "./index.css";
import { Composition } from "remotion";
import {
  AecodeIABridgeCollection,
  AecodeIAEditableMasterclass,
  AecodeIAMasterclass,
  AecodeIAMasterclassWithBridges,
  MasterclassBlock,
  MasterclassClip,
  MASTERCLASS_BRIDGES_DURATION,
  MASTERCLASS_WITH_BRIDGES_DURATION,
  masterclassPresentationSchema,
} from "./Masterclass/MasterclassVideo";
import { getMasterclassBlockDuration, MASTERCLASS_BLOCKS, MASTERCLASS_DURATION, MASTERCLASS_FPS, MASTERCLASS_HEIGHT, MASTERCLASS_SLIDES, MASTERCLASS_WIDTH } from "../masterclass/data";
import {
  FLASHCARDS_FPS,
  FLASHCARDS_HEIGHT,
  FLASHCARDS_INTRO_DURATION,
  FLASHCARDS_RECAP_DURATION,
  FLASHCARDS_WIDTH,
  FlashcardsCinematic,
  cinematicSchema,
} from "./Flashcards/FlashcardsCinematic";
import {
  ESSENTIAL20_HEIGHT,
  ESSENTIAL20_INTRO_DURATION,
  ESSENTIAL20_INTRO_FPS,
  ESSENTIAL20_WIDTH,
  Essential20Intro,
} from "./Essential20/Essential20Intro";

export const RemotionRoot: React.FC = () => {
  return (
    <>
    <Composition
      id="AECODE-Diplomado-IA-Sesion0"
      component={AecodeIAMasterclass}
      durationInFrames={MASTERCLASS_DURATION}
      fps={MASTERCLASS_FPS}
      width={MASTERCLASS_WIDTH}
      height={MASTERCLASS_HEIGHT}
      schema={masterclassPresentationSchema}
      defaultProps={{
        showLayerRail: true,
        showSource: true,
        motionScale: 1,
      }}
    />
    <Composition
      id="AECODE-Diplomado-IA-Editable"
      component={AecodeIAEditableMasterclass}
      durationInFrames={MASTERCLASS_DURATION}
      fps={MASTERCLASS_FPS}
      width={MASTERCLASS_WIDTH}
      height={MASTERCLASS_HEIGHT}
      schema={masterclassPresentationSchema}
      defaultProps={{
        showLayerRail: true,
        showSource: true,
        motionScale: 1,
      }}
    />
    <Composition
      id="AECODE-Diplomado-IA-Con-Puentes"
      component={AecodeIAMasterclassWithBridges}
      durationInFrames={MASTERCLASS_WITH_BRIDGES_DURATION}
      fps={MASTERCLASS_FPS}
      width={MASTERCLASS_WIDTH}
      height={MASTERCLASS_HEIGHT}
    />
    <Composition
      id="AECODE-IA-Puentes-Interactivos"
      component={AecodeIABridgeCollection}
      durationInFrames={MASTERCLASS_BRIDGES_DURATION}
      fps={MASTERCLASS_FPS}
      width={MASTERCLASS_WIDTH}
      height={MASTERCLASS_HEIGHT}
      defaultProps={{ studioInteractive: false }}
    />
    <Composition
      id="AECODE-IA-Puentes-Editable"
      component={AecodeIABridgeCollection}
      durationInFrames={MASTERCLASS_BRIDGES_DURATION}
      fps={MASTERCLASS_FPS}
      width={MASTERCLASS_WIDTH}
      height={MASTERCLASS_HEIGHT}
      defaultProps={{ studioInteractive: true }}
    />
    <Composition
      id="AECODE-IA-Tokens"
      component={MasterclassClip}
      durationInFrames={MASTERCLASS_SLIDES.find((slide) => slide.id === "tokens")!.duration}
      fps={MASTERCLASS_FPS}
      width={MASTERCLASS_WIDTH}
      height={MASTERCLASS_HEIGHT}
      defaultProps={{ slideId: "tokens" }}
    />
    <Composition
      id="AECODE-IA-Self-Attention"
      component={MasterclassClip}
      durationInFrames={MASTERCLASS_SLIDES.find((slide) => slide.id === "attention")!.duration}
      fps={MASTERCLASS_FPS}
      width={MASTERCLASS_WIDTH}
      height={MASTERCLASS_HEIGHT}
      defaultProps={{ slideId: "attention" }}
    />
    <Composition
      id="AECODE-IA-RAG"
      component={MasterclassClip}
      durationInFrames={MASTERCLASS_SLIDES.find((slide) => slide.id === "rag")!.duration}
      fps={MASTERCLASS_FPS}
      width={MASTERCLASS_WIDTH}
      height={MASTERCLASS_HEIGHT}
      defaultProps={{ slideId: "rag" }}
    />
    <Composition
      id="AECODE-IA-Caso-AEC"
      component={MasterclassClip}
      durationInFrames={MASTERCLASS_SLIDES.find((slide) => slide.id === "aec-rag")!.duration}
      fps={MASTERCLASS_FPS}
      width={MASTERCLASS_WIDTH}
      height={MASTERCLASS_HEIGHT}
      defaultProps={{ slideId: "aec-rag" }}
    />
    <Composition
      id="AECODE-IA-Clasificacion"
      component={MasterclassClip}
      durationInFrames={MASTERCLASS_SLIDES.find((slide) => slide.id === "classification")!.duration}
      fps={MASTERCLASS_FPS}
      width={MASTERCLASS_WIDTH}
      height={MASTERCLASS_HEIGHT}
      defaultProps={{ slideId: "classification" }}
    />
    <Composition
      id="AECODE-IA-Loss"
      component={MasterclassClip}
      durationInFrames={MASTERCLASS_SLIDES.find((slide) => slide.id === "loss")!.duration}
      fps={MASTERCLASS_FPS}
      width={MASTERCLASS_WIDTH}
      height={MASTERCLASS_HEIGHT}
      defaultProps={{ slideId: "loss" }}
    />
    <Composition
      id="AECODE-IA-Model-Routing"
      component={MasterclassClip}
      durationInFrames={MASTERCLASS_SLIDES.find((slide) => slide.id === "model-routing")!.duration}
      fps={MASTERCLASS_FPS}
      width={MASTERCLASS_WIDTH}
      height={MASTERCLASS_HEIGHT}
      defaultProps={{ slideId: "model-routing" }}
    />
    {MASTERCLASS_BLOCKS.map((block, index) => <Composition
      key={block.id}
      id={`AECODE-IA-Bloque-${String(index + 1).padStart(2, "0")}`}
      component={MasterclassBlock}
      durationInFrames={getMasterclassBlockDuration(block.id)}
      fps={MASTERCLASS_FPS}
      width={MASTERCLASS_WIDTH}
      height={MASTERCLASS_HEIGHT}
      defaultProps={{ blockId: block.id }}
    />)}
    <Composition
      id="AECODE-IA-Flashcards-Intro"
      component={FlashcardsCinematic}
      durationInFrames={FLASHCARDS_INTRO_DURATION}
      fps={FLASHCARDS_FPS}
      width={FLASHCARDS_WIDTH}
      height={FLASHCARDS_HEIGHT}
      schema={cinematicSchema}
      defaultProps={{
        variant: "intro",
        score: 0,
        levelScores: { basico: 0, intermedio: 0, avanzado: 0, experto: 0 },
        levelCoverage: { basico: true, intermedio: true, avanzado: true, experto: true },
      }}
    />
    <Composition
      id="AECODE-IA-Flashcards-Recap"
      component={FlashcardsCinematic}
      durationInFrames={FLASHCARDS_RECAP_DURATION}
      fps={FLASHCARDS_FPS}
      width={FLASHCARDS_WIDTH}
      height={FLASHCARDS_HEIGHT}
      schema={cinematicSchema}
      defaultProps={{
        variant: "recap",
        score: 75,
        levelScores: { basico: 100, intermedio: 80, avanzado: 60, experto: 40 },
        levelCoverage: { basico: true, intermedio: true, avanzado: true, experto: true },
      }}
    />
    <Composition
      id="AECODE-IA-Esenciales-20-Intro"
      component={Essential20Intro}
      durationInFrames={ESSENTIAL20_INTRO_DURATION}
      fps={ESSENTIAL20_INTRO_FPS}
      width={ESSENTIAL20_WIDTH}
      height={ESSENTIAL20_HEIGHT}
    />
    </>
  );
};
