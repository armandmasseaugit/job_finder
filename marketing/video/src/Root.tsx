import { Composition } from "remotion";
import { BeforeAfter, DURATION, type BeforeAfterProps } from "./BeforeAfter";
import resultsNotDuties from "../videos/results-not-duties.json";

export function Root() {
  return (
    <Composition
      id="results-not-duties"
      component={BeforeAfter}
      durationInFrames={DURATION}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={resultsNotDuties satisfies BeforeAfterProps}
    />
  );
}
