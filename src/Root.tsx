import React from "react";
import {Composition} from "remotion";
import {PerfumeOne} from "./projects/perfume-01/PerfumeOne";

export const Root: React.FC = () => (
  <Composition
    id="PerfumeOne"
    component={PerfumeOne}
    width={1920}
    height={1080}
    fps={30}
    durationInFrames={900}
  />
);
