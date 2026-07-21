import "./index.css";
import { Composition } from "remotion";
import { AecodeIAPresentation } from "./AecodeIA/AecodeIA";
import { DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH } from "./AecodeIA/data";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="AECODE-Diplomado-IA-Sesion0"
      component={AecodeIAPresentation}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
