import "./index.css";
import { Composition } from "remotion";
import { AecodeIAMasterclass, MasterclassClip } from "./Masterclass/MasterclassVideo";
import { MASTERCLASS_DURATION, MASTERCLASS_FPS, MASTERCLASS_HEIGHT, MASTERCLASS_SLIDES, MASTERCLASS_WIDTH } from "../masterclass/data";
import {
  FLASHCARDS_FPS,
  FLASHCARDS_HEIGHT,
  FLASHCARDS_INTRO_DURATION,
  FLASHCARDS_RECAP_DURATION,
  FLASHCARDS_WIDTH,
  FlashcardsCinematic,
  cinematicSchema,
} from "./Flashcards/FlashcardsCinematic";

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
      }}
    />
    </>
  );
};
