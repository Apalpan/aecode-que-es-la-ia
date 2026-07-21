import "./index.css";
import { Composition } from "remotion";
import { AecodeIAPresentation } from "./AecodeIA/AecodeIA";
import { DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH } from "./AecodeIA/data";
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
      component={AecodeIAPresentation}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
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
